#import <Foundation/Foundation.h>
#import <WebRTC/WebRTC.h>

NS_ASSUME_NONNULL_BEGIN

/// Real ObjC-callable VP8 decoder (libvpx).
/// RTCVideoDecoderVP8 is a native-only stub — its ObjC decode/setCallback are no-ops.
@interface MeetSFrameVp8Decoder : NSObject <RTCVideoDecoder>
@end

NS_ASSUME_NONNULL_END
