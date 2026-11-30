// Minimal ABI-compatible stubs for WebRTC FrameEncryptor/Decryptor interfaces.
// Layout must match the libjingle_peerconnection_so.so linked via stream-webrtc-android.
// We do not link against WebRTC — PeerConnection calls through our vtable.
//
// IMPORTANT: compile this TU with -fexperimental-relative-c++-abi-vtables.
// Chromium WebRTC on Android uses relative vtables; absolute vtables crash in
// Java_org_webrtc_RtpSender_nativeSetFrameEncryptor (AddRef via ldrsw+add+blr).

#ifndef MEET_WEBRTC_FRAME_CRYPTO_ABI_H_
#define MEET_WEBRTC_FRAME_CRYPTO_ABI_H_

#include <cstddef>
#include <cstdint>
#include <vector>

namespace rtc {

enum class RefCountReleaseStatus { kDroppedLastRef, kOtherRefsRemained };

class RefCountInterface {
 public:
  virtual void AddRef() const = 0;
  virtual RefCountReleaseStatus Release() const = 0;

 protected:
  virtual ~RefCountInterface() {}
};

// Variable-size ArrayView: pointer then size (matches WebRTC api/array_view.h).
template <typename T>
class ArrayView {
 public:
  ArrayView() : data_(nullptr), size_(0) {}
  ArrayView(T* data, size_t size)
      : data_(size == 0 ? nullptr : data), size_(size) {}

  T* data() const { return data_; }
  size_t size() const { return size_; }
  bool empty() const { return size_ == 0; }
  T& operator[](size_t i) const { return data_[i]; }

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
    bool IsOk() const { return status == Status::kOk; }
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

#endif  // MEET_WEBRTC_FRAME_CRYPTO_ABI_H_
