#import <Foundation/Foundation.h>
#import <WebRTC/WebRTC.h>

NS_ASSUME_NONNULL_BEGIN

typedef NSData *_Nullable (^MeetSFrameAudioEncryptBlock)(NSData *frame);
typedef NSData *_Nullable (^MeetSFrameAudioDecryptBlock)(NSData *frame);
typedef BOOL (^MeetSFrameAudioBoolBlock)(void);

/// Attaches native WebRTC FrameEncryptor/Decryptor for Meet SFrame audio
/// (web Insertable Streams parity). Video stays on encoder/decoder wrappers.
@interface MeetSFrameAudioFrameCrypto : NSObject

- (instancetype)initWithEncrypt:(MeetSFrameAudioEncryptBlock)encrypt
                        decrypt:(MeetSFrameAudioDecryptBlock)decrypt
              allowPassThrough:(MeetSFrameAudioBoolBlock)allowPassThrough;

/// Attach shared encryptor to an audio RTCRtpSender (no-op if selector missing).
- (void)attachEncryptorToSender:(RTCRtpSender *)sender;

/// Attach shared decryptor to an audio RTCRtpReceiver.
- (void)attachDecryptorToReceiver:(RTCRtpReceiver *)receiver;

@end

NS_ASSUME_NONNULL_END
