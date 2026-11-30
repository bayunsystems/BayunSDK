// JNI FrameEncryptor / FrameDecryptor for Meet SFrame (web Insertable Streams parity).
// Attach encryptor to audio + video RtpSenders. Inbound video decrypt stays on the
// Java decoder factory (mosaic fallback); FrameDecryptor is audio-oriented.

#include "webrtc_frame_crypto_abi.h"

#include <android/log.h>
#include <atomic>
#include <cstring>
#include <jni.h>

#define LOG_TAG "MeetSFrameNative"
#define ALOGI(...) __android_log_print(ANDROID_LOG_INFO, LOG_TAG, __VA_ARGS__)
#define ALOGE(...) __android_log_print(ANDROID_LOG_ERROR, LOG_TAG, __VA_ARGS__)

namespace {

JavaVM* g_jvm = nullptr;

JNIEnv* GetEnv() {
  if (g_jvm == nullptr) {
    return nullptr;
  }
  JNIEnv* env = nullptr;
  jint rc = g_jvm->GetEnv(reinterpret_cast<void**>(&env), JNI_VERSION_1_6);
  if (rc == JNI_OK) {
    return env;
  }
  if (rc == JNI_EDETACHED) {
    if (g_jvm->AttachCurrentThread(&env, nullptr) == 0) {
      return env;
    }
  }
  return nullptr;
}

class MeetFrameEncryptor : public webrtc::FrameEncryptorInterface {
 public:
  MeetFrameEncryptor(JNIEnv* env, jobject crypto)
      : crypto_(env->NewGlobalRef(crypto)) {
    jclass cls = env->GetObjectClass(crypto);
    encrypt_mid_ = env->GetMethodID(cls, "encrypt", "([BZ)[B");
    env->DeleteLocalRef(cls);
  }

  ~MeetFrameEncryptor() override {
    JNIEnv* env = GetEnv();
    if (env != nullptr && crypto_ != nullptr) {
      env->DeleteGlobalRef(crypto_);
      crypto_ = nullptr;
    }
  }

  void AddRef() const override { ref_count_.fetch_add(1, std::memory_order_relaxed); }

  rtc::RefCountReleaseStatus Release() const override {
    int prev = ref_count_.fetch_sub(1, std::memory_order_acq_rel);
    if (prev == 1) {
      delete this;
      return rtc::RefCountReleaseStatus::kDroppedLastRef;
    }
    return rtc::RefCountReleaseStatus::kOtherRefsRemained;
  }

  int Encrypt(cricket::MediaType media_type,
              uint32_t /*ssrc*/,
              rtc::ArrayView<const uint8_t> /*additional_data*/,
              rtc::ArrayView<const uint8_t> frame,
              rtc::ArrayView<uint8_t> encrypted_frame,
              size_t* bytes_written) override {
    if (bytes_written == nullptr) {
      return -1;
    }
    *bytes_written = 0;
    // Audio + video via MeetSFrameCrypto.encrypt(frame, video).
    // Other media types: clear pass-through.
    if (media_type != cricket::MEDIA_TYPE_AUDIO &&
        media_type != cricket::MEDIA_TYPE_VIDEO) {
      if (frame.size() > encrypted_frame.size()) {
        return -1;
      }
      if (frame.size() > 0) {
        std::memcpy(encrypted_frame.data(), frame.data(), frame.size());
      }
      *bytes_written = frame.size();
      return 0;
    }

    JNIEnv* env = GetEnv();
    if (env == nullptr || crypto_ == nullptr || encrypt_mid_ == nullptr) {
      return -1;
    }

    jbyteArray in = env->NewByteArray(static_cast<jsize>(frame.size()));
    if (in == nullptr) {
      return -1;
    }
    if (frame.size() > 0) {
      env->SetByteArrayRegion(in, 0, static_cast<jsize>(frame.size()),
                              reinterpret_cast<const jbyte*>(frame.data()));
    }
    const jboolean is_video =
        (media_type == cricket::MEDIA_TYPE_VIDEO) ? JNI_TRUE : JNI_FALSE;
    jbyteArray out = reinterpret_cast<jbyteArray>(
        env->CallObjectMethod(crypto_, encrypt_mid_, in, is_video));
    env->DeleteLocalRef(in);
    if (env->ExceptionCheck()) {
      env->ExceptionClear();
      return -1;
    }
    if (out == nullptr) {
      // Drop frame while encrypt is supposed to be on.
      return -1;
    }
    jsize out_len = env->GetArrayLength(out);
    if (static_cast<size_t>(out_len) > encrypted_frame.size()) {
      env->DeleteLocalRef(out);
      return -1;
    }
    if (out_len > 0) {
      env->GetByteArrayRegion(out, 0, out_len,
                              reinterpret_cast<jbyte*>(encrypted_frame.data()));
    }
    env->DeleteLocalRef(out);
    *bytes_written = static_cast<size_t>(out_len);
    return 0;
  }

  size_t GetMaxCiphertextByteSize(cricket::MediaType /*media_type*/,
                                  size_t frame_size) override {
    // SFrame header (~17) + auth tag (4 audio / 10 video) + margin.
    return frame_size + 64;
  }

 private:
  mutable std::atomic<int> ref_count_{0};
  jobject crypto_ = nullptr;
  jmethodID encrypt_mid_ = nullptr;
};

class MeetFrameDecryptor : public webrtc::FrameDecryptorInterface {
 public:
  MeetFrameDecryptor(JNIEnv* env, jobject crypto)
      : crypto_(env->NewGlobalRef(crypto)) {
    jclass cls = env->GetObjectClass(crypto);
    decrypt_mid_ = env->GetMethodID(cls, "decrypt", "([BZZ)[B");
    allow_pt_mid_ = env->GetMethodID(cls, "allowCiphertextPassThrough", "()Z");
    force_mosaic_mid_ = env->GetMethodID(cls, "isForceMosaicOnly", "()Z");
    env->DeleteLocalRef(cls);
  }

  ~MeetFrameDecryptor() override {
    JNIEnv* env = GetEnv();
    if (env != nullptr && crypto_ != nullptr) {
      env->DeleteGlobalRef(crypto_);
      crypto_ = nullptr;
    }
  }

  void AddRef() const override { ref_count_.fetch_add(1, std::memory_order_relaxed); }

  rtc::RefCountReleaseStatus Release() const override {
    int prev = ref_count_.fetch_sub(1, std::memory_order_acq_rel);
    if (prev == 1) {
      delete this;
      return rtc::RefCountReleaseStatus::kDroppedLastRef;
    }
    return rtc::RefCountReleaseStatus::kOtherRefsRemained;
  }

  Result Decrypt(cricket::MediaType media_type,
                 const std::vector<uint32_t>& /*csrcs*/,
                 rtc::ArrayView<const uint8_t> /*additional_data*/,
                 rtc::ArrayView<const uint8_t> encrypted_frame,
                 rtc::ArrayView<uint8_t> frame) override {
    if (media_type != cricket::MEDIA_TYPE_AUDIO) {
      if (encrypted_frame.size() > frame.size()) {
        return Result(Status::kFailedToDecrypt, 0);
      }
      if (encrypted_frame.size() > 0) {
        std::memcpy(frame.data(), encrypted_frame.data(), encrypted_frame.size());
      }
      return Result(Status::kOk, encrypted_frame.size());
    }

    JNIEnv* env = GetEnv();
    if (env == nullptr || crypto_ == nullptr || decrypt_mid_ == nullptr) {
      return Result(Status::kFailedToDecrypt, 0);
    }

    jbyteArray in = env->NewByteArray(static_cast<jsize>(encrypted_frame.size()));
    if (in == nullptr) {
      return Result(Status::kFailedToDecrypt, 0);
    }
    if (encrypted_frame.size() > 0) {
      env->SetByteArrayRegion(in, 0, static_cast<jsize>(encrypted_frame.size()),
                              reinterpret_cast<const jbyte*>(encrypted_frame.data()));
    }
    // video=false, preferVp8Skip=false → skip candidates {0}, auth tag 4.
    jbyteArray out = reinterpret_cast<jbyteArray>(
        env->CallObjectMethod(crypto_, decrypt_mid_, in, JNI_FALSE, JNI_FALSE));
    env->DeleteLocalRef(in);
    if (env->ExceptionCheck()) {
      env->ExceptionClear();
      return Result(Status::kFailedToDecrypt, 0);
    }

    if (out != nullptr) {
      jsize out_len = env->GetArrayLength(out);
      if (static_cast<size_t>(out_len) > frame.size()) {
        env->DeleteLocalRef(out);
        return Result(Status::kFailedToDecrypt, 0);
      }
      if (out_len > 0) {
        env->GetByteArrayRegion(out, 0, out_len, reinterpret_cast<jbyte*>(frame.data()));
      }
      env->DeleteLocalRef(out);
      return Result(Status::kOk, static_cast<size_t>(out_len));
    }

    // Decrypt failed — pass through clear Opus when keys settled; drop when mosaic-only.
    jboolean force = env->CallBooleanMethod(crypto_, force_mosaic_mid_);
    if (env->ExceptionCheck()) {
      env->ExceptionClear();
      return Result(Status::kFailedToDecrypt, 0);
    }
    if (force) {
      return Result(Status::kFailedToDecrypt, 0);
    }
    jboolean allow = env->CallBooleanMethod(crypto_, allow_pt_mid_);
    if (env->ExceptionCheck()) {
      env->ExceptionClear();
      return Result(Status::kFailedToDecrypt, 0);
    }
    if (allow) {
      if (encrypted_frame.size() > frame.size()) {
        return Result(Status::kFailedToDecrypt, 0);
      }
      if (encrypted_frame.size() > 0) {
        std::memcpy(frame.data(), encrypted_frame.data(), encrypted_frame.size());
      }
      return Result(Status::kOk, encrypted_frame.size());
    }
    return Result(Status::kFailedToDecrypt, 0);
  }

  size_t GetMaxPlaintextByteSize(cricket::MediaType /*media_type*/,
                                 size_t encrypted_frame_size) override {
    return encrypted_frame_size;
  }

 private:
  mutable std::atomic<int> ref_count_{0};
  jobject crypto_ = nullptr;
  jmethodID decrypt_mid_ = nullptr;
  jmethodID allow_pt_mid_ = nullptr;
  jmethodID force_mosaic_mid_ = nullptr;
};

}  // namespace

extern "C" JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void* /*reserved*/) {
  g_jvm = vm;
  return JNI_VERSION_1_6;
}

extern "C" JNIEXPORT jlong JNICALL
Java_com_bayun_screens_meet_MeetSFrameAudioCryptor_nativeCreateEncryptor(
    JNIEnv* env, jclass /*clazz*/, jobject crypto) {
  if (crypto == nullptr) {
    return 0;
  }
  auto* enc = new MeetFrameEncryptor(env, crypto);
  enc->AddRef();  // ownership for Java until setFrameEncryptor / release
  ALOGI("created FrameEncryptor %p", enc);
  return reinterpret_cast<jlong>(enc);
}

extern "C" JNIEXPORT jlong JNICALL
Java_com_bayun_screens_meet_MeetSFrameAudioCryptor_nativeCreateDecryptor(
    JNIEnv* env, jclass /*clazz*/, jobject crypto) {
  if (crypto == nullptr) {
    return 0;
  }
  auto* dec = new MeetFrameDecryptor(env, crypto);
  dec->AddRef();
  ALOGI("created FrameDecryptor %p", dec);
  return reinterpret_cast<jlong>(dec);
}

extern "C" JNIEXPORT void JNICALL
Java_com_bayun_screens_meet_MeetSFrameAudioCryptor_nativeRelease(
    JNIEnv* /*env*/, jclass /*clazz*/, jlong ptr) {
  if (ptr == 0) {
    return;
  }
  auto* base = reinterpret_cast<rtc::RefCountInterface*>(ptr);
  base->Release();
}
