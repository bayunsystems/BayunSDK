#import "MeetSFrameVp8Decoder.h"

#include "vpx/vp8dx.h"
#include "vpx/vpx_decoder.h"
#include <string.h>

// Match webrtc::WEBRTC_VIDEO_CODEC_* (not exported in ObjC headers).
static const NSInteger kMeetVp8Ok = 0;
static const NSInteger kMeetVp8Error = -1;

@implementation MeetSFrameVp8Decoder {
  vpx_codec_ctx_t _codec;
  BOOL _codecReady;
  RTCVideoDecoderCallback _callback;
  int32_t _lastWidth;
  int32_t _lastHeight;
}

- (instancetype)init {
  if (self = [super init]) {
    memset(&_codec, 0, sizeof(_codec));
    _codecReady = NO;
    _lastWidth = 640;
    _lastHeight = 480;
  }
  return self;
}

- (void)dealloc {
  [self releaseDecoder];
}

- (void)setCallback:(RTCVideoDecoderCallback)callback {
  _callback = [callback copy];
}

- (NSInteger)startDecodeWithNumberOfCores:(int)numberOfCores {
  (void)numberOfCores;
  if (_codecReady) {
    vpx_codec_destroy(&_codec);
    _codecReady = NO;
  }
  vpx_codec_dec_cfg_t cfg;
  memset(&cfg, 0, sizeof(cfg));
  cfg.threads = 1;
  cfg.w = 0;
  cfg.h = 0;
  vpx_codec_err_t err = vpx_codec_dec_init(&_codec, vpx_codec_vp8_dx(), &cfg, 0);
  if (err != VPX_CODEC_OK) {
    NSLog(@"MeetSFrameVp8: vpx_codec_dec_init failed %d (%s)", (int)err, vpx_codec_err_to_string(err));
    return kMeetVp8Error;
  }
  _codecReady = YES;
  NSLog(@"MeetSFrameVp8: libvpx decoder ready");
  return kMeetVp8Ok;
}

- (NSInteger)releaseDecoder {
  _callback = nil;
  if (_codecReady) {
    vpx_codec_destroy(&_codec);
    memset(&_codec, 0, sizeof(_codec));
    _codecReady = NO;
  }
  return kMeetVp8Ok;
}

- (NSInteger)decode:(RTCEncodedImage *)encodedImage
        missingFrames:(BOOL)missingFrames
    codecSpecificInfo:(id<RTCCodecSpecificInfo>)info
         renderTimeMs:(int64_t)renderTimeMs {
  (void)missingFrames;
  (void)info;
  (void)renderTimeMs;
  if (!_codecReady || !_callback || encodedImage.buffer.length == 0) {
    return kMeetVp8Error;
  }

  const uint8_t *bytes = (const uint8_t *)encodedImage.buffer.bytes;
  size_t len = encodedImage.buffer.length;
  vpx_codec_err_t err = vpx_codec_decode(&_codec, bytes, (unsigned int)len, NULL, 0);
  if (err != VPX_CODEC_OK) {
    return kMeetVp8Error;
  }

  vpx_codec_iter_t iter = NULL;
  vpx_image_t *img = NULL;
  NSInteger produced = kMeetVp8Error;
  while ((img = vpx_codec_get_frame(&_codec, &iter)) != NULL) {
    if (img->fmt != VPX_IMG_FMT_I420 && img->fmt != VPX_IMG_FMT_I42016) {
      continue;
    }
    int width = (int)img->d_w;
    int height = (int)img->d_h;
    if (width <= 1 || height <= 1) {
      continue;
    }
    _lastWidth = width;
    _lastHeight = height;

    RTCMutableI420Buffer *i420 =
        [[RTCMutableI420Buffer alloc] initWithWidth:width height:height];
    if (!i420) {
      continue;
    }
    uint8_t *dstY = i420.mutableDataY;
    uint8_t *dstU = i420.mutableDataU;
    uint8_t *dstV = i420.mutableDataV;
    int strideY = i420.strideY;
    int strideU = i420.strideU;
    int strideV = i420.strideV;
    for (int row = 0; row < height; row++) {
      memcpy(dstY + row * strideY, img->planes[0] + row * img->stride[0], (size_t)width);
    }
    int chromaH = (height + 1) / 2;
    int chromaW = (width + 1) / 2;
    for (int row = 0; row < chromaH; row++) {
      memcpy(dstU + row * strideU, img->planes[1] + row * img->stride[1], (size_t)chromaW);
      memcpy(dstV + row * strideV, img->planes[2] + row * img->stride[2], (size_t)chromaW);
    }

    RTCVideoFrame *frame =
        [[RTCVideoFrame alloc] initWithBuffer:i420
                                     rotation:encodedImage.rotation
                                  timeStampNs:(int64_t)encodedImage.timeStamp * 1000ll];
    frame.timeStamp = encodedImage.timeStamp;
    _callback(frame);
    produced = kMeetVp8Ok;
  }
  return produced;
}

- (NSString *)implementationName {
  return @"MeetSFrame/libvpx-vp8";
}

@end
