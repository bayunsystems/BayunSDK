#import "MeetSFrameAudioFrameCrypto.h"

#import <atomic>
#import <cstring>
#import <objc/message.h>
#import <vector>

namespace rtc {

enum class RefCountReleaseStatus { kDroppedLastRef, kOtherRefsRemained };

class RefCountInterface {
 public:
  virtual void AddRef() const = 0;
  virtual RefCountReleaseStatus Release() const = 0;

 protected:
  virtual ~RefCountInterface() {}
};

template <typename T>
class ArrayView {
 public:
  ArrayView() : data_(nullptr), size_(0) {}
  ArrayView(T* data, size_t size)
      : data_(size == 0 ? nullptr : data), size_(size) {}
  T* data() const { return data_; }
  size_t size() const { return size_; }

 private:
  T* data_;
  size_t size_;
};

}  // namespace rtc

namespace cricket {

enum MediaType {
  MEDIA_TYPE_AUDIO,
  MEDIA_TYPE_VIDEO,
  MEDIA_TYPE_DATA,
  MEDIA_TYPE_UNSUPPORTED
};

}  // namespace cricket

namespace webrtc {

class FrameEncryptorInterface : public rtc::RefCountInterface {
 public:
  ~FrameEncryptorInterface() override {}
  virtual int Encrypt(cricket::MediaType media_type,
                      uint32_t ssrc,
                      rtc::ArrayView<const uint8_t> additional_data,
                      rtc::ArrayView<const uint8_t> frame,
                      rtc::ArrayView<uint8_t> encrypted_frame,
                      size_t* bytes_written) = 0;
  virtual size_t GetMaxCiphertextByteSize(cricket::MediaType media_type,
                                          size_t frame_size) = 0;
};

class FrameDecryptorInterface : public rtc::RefCountInterface {
 public:
  enum class Status { kOk, kRecoverable, kFailedToDecrypt, kUnknown };
  struct Result {
    Result(Status status, size_t bytes_written)
        : status(status), bytes_written(bytes_written) {}
    const Status status;
    const size_t bytes_written;
  };
  ~FrameDecryptorInterface() override {}
  virtual Result Decrypt(cricket::MediaType media_type,
                         const std::vector<uint32_t>& csrcs,
                         rtc::ArrayView<const uint8_t> additional_data,
                         rtc::ArrayView<const uint8_t> encrypted_frame,
                         rtc::ArrayView<uint8_t> frame) = 0;
  virtual size_t GetMaxPlaintextByteSize(cricket::MediaType media_type,
                                         size_t encrypted_frame_size) = 0;
};

}  // namespace webrtc

namespace {

class MeetFrameEncryptor : public webrtc::FrameEncryptorInterface {
 public:
  explicit MeetFrameEncryptor(MeetSFrameAudioEncryptBlock encrypt)
      : encrypt_([encrypt copy]) {}

  void AddRef() const override { ref_.fetch_add(1, std::memory_order_relaxed); }
  rtc::RefCountReleaseStatus Release() const override {
    if (ref_.fetch_sub(1, std::memory_order_acq_rel) == 1) {
      delete this;
      return rtc::RefCountReleaseStatus::kDroppedLastRef;
    }
    return rtc::RefCountReleaseStatus::kOtherRefsRemained;
  }

  int Encrypt(cricket::MediaType media_type,
              uint32_t,
              rtc::ArrayView<const uint8_t>,
              rtc::ArrayView<const uint8_t> frame,
              rtc::ArrayView<uint8_t> encrypted_frame,
              size_t* bytes_written) override {
    if (!bytes_written) return -1;
    *bytes_written = 0;
    if (media_type != cricket::MEDIA_TYPE_AUDIO) {
      if (frame.size() > encrypted_frame.size()) return -1;
      if (frame.size()) std::memcpy(encrypted_frame.data(), frame.data(), frame.size());
      *bytes_written = frame.size();
      return 0;
    }
    if (!encrypt_) return -1;
    NSData* in = [NSData dataWithBytes:frame.data() length:frame.size()];
    NSData* out = encrypt_(in);
    if (!out) return -1;
    if (out.length > encrypted_frame.size()) return -1;
    if (out.length) {
      std::memcpy(encrypted_frame.data(), out.bytes, out.length);
    }
    *bytes_written = out.length;
    return 0;
  }

  size_t GetMaxCiphertextByteSize(cricket::MediaType, size_t frame_size) override {
    return frame_size + 64;
  }

 private:
  ~MeetFrameEncryptor() override = default;
  mutable std::atomic<int> ref_{0};
  MeetSFrameAudioEncryptBlock encrypt_;
};

class MeetFrameDecryptor : public webrtc::FrameDecryptorInterface {
 public:
  MeetFrameDecryptor(MeetSFrameAudioDecryptBlock decrypt,
                     MeetSFrameAudioBoolBlock allowPassThrough)
      : decrypt_([decrypt copy]),
        allowPassThrough_([allowPassThrough copy]) {}

  void AddRef() const override { ref_.fetch_add(1, std::memory_order_relaxed); }
  rtc::RefCountReleaseStatus Release() const override {
    if (ref_.fetch_sub(1, std::memory_order_acq_rel) == 1) {
      delete this;
      return rtc::RefCountReleaseStatus::kDroppedLastRef;
    }
    return rtc::RefCountReleaseStatus::kOtherRefsRemained;
  }

  Result Decrypt(cricket::MediaType media_type,
                 const std::vector<uint32_t>&,
                 rtc::ArrayView<const uint8_t>,
                 rtc::ArrayView<const uint8_t> encrypted_frame,
                 rtc::ArrayView<uint8_t> frame) override {
    if (media_type != cricket::MEDIA_TYPE_AUDIO) {
      if (encrypted_frame.size() > frame.size()) {
        return Result(Status::kFailedToDecrypt, 0);
      }
      if (encrypted_frame.size()) {
        std::memcpy(frame.data(), encrypted_frame.data(), encrypted_frame.size());
      }
      return Result(Status::kOk, encrypted_frame.size());
    }
    if (!decrypt_) return Result(Status::kFailedToDecrypt, 0);
    NSData* in = [NSData dataWithBytes:encrypted_frame.data()
                                length:encrypted_frame.size()];
    NSData* out = decrypt_(in);
    if (out) {
      if (out.length > frame.size()) return Result(Status::kFailedToDecrypt, 0);
      if (out.length) std::memcpy(frame.data(), out.bytes, out.length);
      return Result(Status::kOk, out.length);
    }
    if (allowPassThrough_ && allowPassThrough_()) {
      if (encrypted_frame.size() > frame.size()) {
        return Result(Status::kFailedToDecrypt, 0);
      }
      if (encrypted_frame.size()) {
        std::memcpy(frame.data(), encrypted_frame.data(), encrypted_frame.size());
      }
      return Result(Status::kOk, encrypted_frame.size());
    }
    return Result(Status::kFailedToDecrypt, 0);
  }

  size_t GetMaxPlaintextByteSize(cricket::MediaType, size_t encrypted_frame_size) override {
    return encrypted_frame_size;
  }

 private:
  ~MeetFrameDecryptor() override = default;
  mutable std::atomic<int> ref_{0};
  MeetSFrameAudioDecryptBlock decrypt_;
  MeetSFrameAudioBoolBlock allowPassThrough_;
};

static void AttachEncryptor(id sender, webrtc::FrameEncryptorInterface* enc) {
  SEL sel = NSSelectorFromString(@"setFrameEncryptor:");
  if (![sender respondsToSelector:sel]) {
    NSLog(@"MeetSFrame: setFrameEncryptor: unavailable on %@", [sender class]);
    return;
  }
  typedef void (*Fn)(id, SEL, void*);
  ((Fn)objc_msgSend)(sender, sel, enc);
}

static void AttachDecryptor(id receiver, webrtc::FrameDecryptorInterface* dec) {
  SEL sel = NSSelectorFromString(@"setFrameDecryptor:");
  if (![receiver respondsToSelector:sel]) {
    NSLog(@"MeetSFrame: setFrameDecryptor: unavailable on %@", [receiver class]);
    return;
  }
  typedef void (*Fn)(id, SEL, void*);
  ((Fn)objc_msgSend)(receiver, sel, dec);
}

}  // namespace

@implementation MeetSFrameAudioFrameCrypto {
  MeetFrameEncryptor* _encryptor;
  MeetFrameDecryptor* _decryptor;
}

- (instancetype)initWithEncrypt:(MeetSFrameAudioEncryptBlock)encrypt
                        decrypt:(MeetSFrameAudioDecryptBlock)decrypt
              allowPassThrough:(MeetSFrameAudioBoolBlock)allowPassThrough {
  self = [super init];
  if (self) {
    _encryptor = new MeetFrameEncryptor(encrypt);
    _encryptor->AddRef();
    _decryptor = new MeetFrameDecryptor(decrypt, allowPassThrough);
    _decryptor->AddRef();
    NSLog(@"MeetSFrame: audio FrameEncryptor/Decryptor ready");
  }
  return self;
}

- (void)dealloc {
  if (_encryptor) {
    _encryptor->Release();
    _encryptor = nullptr;
  }
  if (_decryptor) {
    _decryptor->Release();
    _decryptor = nullptr;
  }
}

- (void)attachEncryptorToSender:(RTCRtpSender*)sender {
  if (!sender || !_encryptor) return;
  if (sender.track && ![sender.track.kind isEqualToString:@"audio"]) return;
  AttachEncryptor(sender, _encryptor);
  NSLog(@"MeetSFrame: audio FrameEncryptor attached");
}

- (void)attachDecryptorToReceiver:(RTCRtpReceiver*)receiver {
  if (!receiver || !_decryptor) return;
  RTCMediaStreamTrack* track = receiver.track;
  if (track && ![track.kind isEqualToString:@"audio"]) return;
  AttachDecryptor(receiver, _decryptor);
  NSLog(@"MeetSFrame: audio FrameDecryptor attached");
}

@end
