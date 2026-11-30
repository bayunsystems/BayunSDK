package com.bayun.screens.meet;

import androidx.annotation.Nullable;

import org.webrtc.DefaultVideoEncoderFactory;
import org.webrtc.EglBase;
import org.webrtc.VideoCodecInfo;
import org.webrtc.VideoEncoder;
import org.webrtc.VideoEncoderFactory;

import java.util.ArrayList;
import java.util.List;

/**
 * VP8-preferring encoder factory. Outbound SFrame is applied by
 * {@link org.webrtc.RtpSender#setFrameEncryptor} (native libvpx/HW encoders are
 * {@code WrappedNativeVideoEncoder} and cannot be wrapped in Java).
 */
public final class MeetSFrameVideoEncoderFactory implements VideoEncoderFactory {

    private final DefaultVideoEncoderFactory inner;

    public MeetSFrameVideoEncoderFactory(EglBase.Context eglContext, MeetSFrameCrypto crypto) {
        // crypto unused here — kept for call-site compatibility with prior ctor.
        this.inner = new DefaultVideoEncoderFactory(eglContext, true /* hw */, true /* intel */);
    }

    @Nullable
    @Override
    public VideoEncoder createEncoder(VideoCodecInfo info) {
        return inner.createEncoder(info);
    }

    @Override
    public VideoCodecInfo[] getSupportedCodecs() {
        // Web SFrame always leaves a clear VP8 header — prefer VP8 only.
        List<VideoCodecInfo> vp8 = new ArrayList<>();
        for (VideoCodecInfo c : inner.getSupportedCodecs()) {
            if (c != null && c.name != null && c.name.equalsIgnoreCase("VP8")) {
                vp8.add(c);
            }
        }
        if (!vp8.isEmpty()) {
            return vp8.toArray(new VideoCodecInfo[0]);
        }
        return inner.getSupportedCodecs();
    }
}
