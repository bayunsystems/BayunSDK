package com.bayun.screens.meet;

import android.util.Log;

import androidx.annotation.Nullable;

import org.webrtc.EncodedImage;
import org.webrtc.HardwareVideoDecoderFactory;
import org.webrtc.JavaI420Buffer;
import org.webrtc.PlatformSoftwareVideoDecoderFactory;
import org.webrtc.VideoCodecInfo;
import org.webrtc.VideoCodecStatus;
import org.webrtc.VideoDecoder;
import org.webrtc.VideoDecoderFactory;
import org.webrtc.VideoFrame;
import org.webrtc.EglBase;

import java.nio.ByteBuffer;
import java.util.LinkedHashSet;

/**
 * SFrame decrypt wrapper.
 * Clear frames: hardware (platform-software fallback).
 * Wrong key / guest vs auth: Android MediaCodec cannot pass-through SFrame the way
 * Chrome libvpx does, so we render a VP8-macroblock mosaic from the ciphertext
 * (same visual class as web garbage video — muddy 16×16 blocks, not fine static).
 */
public final class MeetSFrameVideoDecoderFactory implements VideoDecoderFactory {

    private final HardwareVideoDecoderFactory hardwareFactory;
    private final PlatformSoftwareVideoDecoderFactory softwareFactory;
    private final MeetSFrameCrypto crypto;

    public MeetSFrameVideoDecoderFactory(EglBase.Context eglContext, MeetSFrameCrypto crypto) {
        this.hardwareFactory = new HardwareVideoDecoderFactory(eglContext);
        this.softwareFactory = new PlatformSoftwareVideoDecoderFactory(eglContext);
        this.crypto = crypto;
    }

    @Nullable
    @Override
    public VideoDecoder createDecoder(VideoCodecInfo info) {
        VideoDecoder hardware = hardwareFactory.createDecoder(info);
        VideoDecoder software = softwareFactory.createDecoder(info);
        if (hardware == null && software == null) {
            return null;
        }
        boolean vp8 = info != null && info.name != null && info.name.equalsIgnoreCase("VP8");
        return new DecryptingDecoder(hardware, software, crypto, vp8);
    }

    @Override
    public VideoCodecInfo[] getSupportedCodecs() {
        LinkedHashSet<VideoCodecInfo> set = new LinkedHashSet<>();
        for (VideoCodecInfo c : hardwareFactory.getSupportedCodecs()) {
            set.add(c);
        }
        for (VideoCodecInfo c : softwareFactory.getSupportedCodecs()) {
            set.add(c);
        }
        return set.toArray(new VideoCodecInfo[0]);
    }

    private static final class DecryptingDecoder implements VideoDecoder {
        @Nullable
        private final VideoDecoder hardware;
        @Nullable
        private final VideoDecoder software;
        private final MeetSFrameCrypto crypto;
        private final boolean skipVp8;
        private boolean waitForKeyframe = true;
        private int seenKeyGeneration = -1;
        private int skippedWaitingKey;
        private int mosaicCount;
        @Nullable
        private Callback decodeCallback;
        private int lastWidth = 640;
        private int lastHeight = 480;

        DecryptingDecoder(@Nullable VideoDecoder hardware, @Nullable VideoDecoder software,
                          MeetSFrameCrypto crypto, boolean skipVp8) {
            this.hardware = hardware;
            this.software = software;
            this.crypto = crypto;
            this.skipVp8 = skipVp8;
        }

        @Override
        public long createNative(long webrtcEnvRef) {
            return 0;
        }

        @Override
        public VideoCodecStatus initDecode(Settings settings, Callback decodeCallback) {
            this.decodeCallback = decodeCallback;
            if (settings != null) {
                if (settings.width > 0) {
                    lastWidth = settings.width;
                }
                if (settings.height > 0) {
                    lastHeight = settings.height;
                }
            }
            waitForKeyframe = true;
            if (hardware != null) {
                VideoCodecStatus st = hardware.initDecode(settings, decodeCallback);
                if (st == VideoCodecStatus.OK) {
                    return st;
                }
            }
            if (software != null) {
                return software.initDecode(settings, decodeCallback);
            }
            return VideoCodecStatus.ERROR;
        }

        @Override
        public VideoCodecStatus release() {
            decodeCallback = null;
            VideoCodecStatus status = VideoCodecStatus.OK;
            if (hardware != null) {
                status = hardware.release();
            }
            if (software != null) {
                VideoCodecStatus sw = software.release();
                if (status == VideoCodecStatus.OK) {
                    status = sw;
                }
            }
            return status;
        }

        @Override
        public VideoCodecStatus decode(EncodedImage frame, DecodeInfo info) {
            if (frame == null || frame.buffer == null) {
                return decodeClear(frame, info);
            }
            int gen = crypto.getKeyGeneration();
            if (gen != seenKeyGeneration) {
                seenKeyGeneration = gen;
                waitForKeyframe = true;
                Log.i("MeetSFrame", "key generation=" + gen + " — waiting for keyframe");
            }
            if (!crypto.isReady()) {
                waitForKeyframe = true;
                return VideoCodecStatus.ERROR;
            }
            ByteBuffer buf = frame.buffer.duplicate();
            byte[] encrypted = new byte[buf.remaining()];
            buf.get(encrypted);
            byte[] plain = crypto.decrypt(encrypted, true, skipVp8);
            if (plain == null && skipVp8) {
                plain = crypto.decrypt(encrypted, true, false);
            }
            boolean isKey = frame.frameType == EncodedImage.FrameType.VideoFrameKey
                    || (skipVp8 && encrypted.length > 0 && (encrypted[0] & 0x01) == 0);
            if (plain == null) {
                if (crypto.allowCiphertextPassThrough()) {
                    return decodeMosaicLikeWeb(frame, encrypted, isKey);
                }
                waitForKeyframe = true;
                skippedWaitingKey = 0;
                return VideoCodecStatus.ERROR;
            }
            if (waitForKeyframe && !isKey && skippedWaitingKey < 90) {
                skippedWaitingKey++;
                return VideoCodecStatus.ERROR;
            }
            waitForKeyframe = false;
            skippedWaitingKey = 0;
            if (frame.encodedWidth > 0) {
                lastWidth = frame.encodedWidth;
            }
            if (frame.encodedHeight > 0) {
                lastHeight = frame.encodedHeight;
            }
            ByteBuffer direct = ByteBuffer.allocateDirect(plain.length);
            direct.put(plain);
            direct.flip();
            EncodedImage decrypted = EncodedImage.builder()
                    .setBuffer(direct, () -> {
                    })
                    .setEncodedWidth(frame.encodedWidth)
                    .setEncodedHeight(frame.encodedHeight)
                    .setCaptureTimeNs(frame.captureTimeNs)
                    .setFrameType(frame.frameType)
                    .setRotation(frame.rotation)
                    .setQp(frame.qp)
                    .createEncodedImage();
            try {
                VideoCodecStatus status = decodeClear(decrypted, info);
                if (status != VideoCodecStatus.OK) {
                    waitForKeyframe = true;
                }
                return status;
            } finally {
                decrypted.release();
            }
        }

        private VideoCodecStatus decodeClear(EncodedImage frame, DecodeInfo info) {
            if (hardware != null) {
                VideoCodecStatus st = hardware.decode(frame, info);
                if (st == VideoCodecStatus.OK) {
                    return st;
                }
            }
            if (software != null) {
                return software.decode(frame, info);
            }
            return VideoCodecStatus.ERROR;
        }

        /**
         * Web pipes SFrame ciphertext into libvpx → muddy macroblock mosaic.
         * MediaCodec rejects that bitstream (and crashes if forced), so paint an
         * equivalent 16×16 block mosaic driven by the ciphertext / wrong-key CTR bytes.
         */
        private VideoCodecStatus decodeMosaicLikeWeb(EncodedImage frame, byte[] encrypted,
                                                     boolean isKey) {
            if (waitForKeyframe && !isKey && skippedWaitingKey < 90) {
                skippedWaitingKey++;
                return VideoCodecStatus.ERROR;
            }
            waitForKeyframe = false;
            skippedWaitingKey = 0;

            if (frame.encodedWidth > 0) {
                lastWidth = frame.encodedWidth;
            }
            if (frame.encodedHeight > 0) {
                lastHeight = frame.encodedHeight;
            }

            // Prefer wrong-key CTR payload (clear VP8 header preserved) — closer to what
            // a browser sees after failing to interpret encrypted coeffs.
            byte[] pattern = crypto.decryptIgnoringMac(encrypted, skipVp8);
            if (pattern == null && skipVp8) {
                pattern = crypto.decryptIgnoringMac(encrypted, false);
            }
            if (pattern == null) {
                pattern = encrypted;
            }

            mosaicCount++;
            if (mosaicCount <= 3 || mosaicCount % 60 == 0) {
                Log.i("MeetSFrame", "sframe-style mosaic #" + mosaicCount
                        + " patternLen=" + pattern.length
                        + " " + lastWidth + "x" + lastHeight);
            }
            return emitMacroblockMosaic(frame, pattern);
        }

        /**
         * Muddy 16×16 YUV blocks from bitstream bytes — same visual class as
         * web SFrame garbage (not fine TV static, not an 8×8 checkerboard).
         */
        private VideoCodecStatus emitMacroblockMosaic(EncodedImage frame, byte[] pattern) {
            Callback cb = decodeCallback;
            if (cb == null || pattern == null || pattern.length == 0) {
                return VideoCodecStatus.ERROR;
            }
            int w = Math.max(2, lastWidth & ~1);
            int h = Math.max(2, lastHeight & ~1);
            lastWidth = w;
            lastHeight = h;
            JavaI420Buffer i420 = JavaI420Buffer.allocate(w, h);
            try {
                ByteBuffer yBuf = i420.getDataY();
                ByteBuffer uBuf = i420.getDataU();
                ByteBuffer vBuf = i420.getDataV();
                int yStride = i420.getStrideY();
                int uStride = i420.getStrideU();
                int vStride = i420.getStrideV();
                final int block = 16;
                int bw = (w + block - 1) / block;
                int bh = (h + block - 1) / block;
                int[] blockY = new int[bw * bh];
                int[] blockU = new int[bw * bh];
                int[] blockV = new int[bw * bh];
                int plen = pattern.length;
                for (int by = 0; by < bh; by++) {
                    for (int bx = 0; bx < bw; bx++) {
                        int bi = by * bw + bx;
                        // Skip around SFrame/VP8 headers; sample payload-like region.
                        int off = (32 + bi * 7) % plen;
                        int b0 = pattern[off] & 0xff;
                        int b1 = pattern[(off + 1) % plen] & 0xff;
                        int b2 = pattern[(off + 2) % plen] & 0xff;
                        int b3 = pattern[(off + 3) % plen] & 0xff;
                        // Luma: mid-range bias like decoded garbage (not pure noise).
                        blockY[bi] = 48 + ((b0 * 3 + b3) % 160);
                        // Chroma: muted toward grey-green/purple like web Peer mosaics.
                        blockU[bi] = 96 + ((b1 + b3) % 64);
                        blockV[bi] = 96 + ((b2 + b0) % 64);
                    }
                }
                // Soften with 4-neighbor average → blurry blocks (web-like), not sharp tiles.
                int[] softY = new int[bw * bh];
                int[] softU = new int[bw * bh];
                int[] softV = new int[bw * bh];
                for (int by = 0; by < bh; by++) {
                    for (int bx = 0; bx < bw; bx++) {
                        int bi = by * bw + bx;
                        int ySum = blockY[bi] * 2;
                        int uSum = blockU[bi] * 2;
                        int vSum = blockV[bi] * 2;
                        int n = 2;
                        if (bx > 0) {
                            ySum += blockY[bi - 1];
                            uSum += blockU[bi - 1];
                            vSum += blockV[bi - 1];
                            n++;
                        }
                        if (bx + 1 < bw) {
                            ySum += blockY[bi + 1];
                            uSum += blockU[bi + 1];
                            vSum += blockV[bi + 1];
                            n++;
                        }
                        if (by > 0) {
                            ySum += blockY[bi - bw];
                            uSum += blockU[bi - bw];
                            vSum += blockV[bi - bw];
                            n++;
                        }
                        if (by + 1 < bh) {
                            ySum += blockY[bi + bw];
                            uSum += blockU[bi + bw];
                            vSum += blockV[bi + bw];
                            n++;
                        }
                        softY[bi] = ySum / n;
                        softU[bi] = uSum / n;
                        softV[bi] = vSum / n;
                    }
                }
                for (int row = 0; row < h; row++) {
                    int by = row / block;
                    int yRow = row * yStride;
                    int sub = (row & 3); // slight intra-block banding
                    for (int col = 0; col < w; col++) {
                        int bx = col / block;
                        int bi = by * bw + bx;
                        int y = softY[bi] + sub - 1;
                        if (y < 16) {
                            y = 16;
                        }
                        if (y > 235) {
                            y = 235;
                        }
                        yBuf.put(yRow + col, (byte) y);
                    }
                }
                for (int row = 0; row < h / 2; row++) {
                    int by = row / (block / 2);
                    if (by >= bh) {
                        by = bh - 1;
                    }
                    int uRow = row * uStride;
                    int vRow = row * vStride;
                    for (int col = 0; col < w / 2; col++) {
                        int bx = col / (block / 2);
                        if (bx >= bw) {
                            bx = bw - 1;
                        }
                        int bi = by * bw + bx;
                        uBuf.put(uRow + col, (byte) softU[bi]);
                        vBuf.put(vRow + col, (byte) softV[bi]);
                    }
                }
                long ts = frame.captureTimeNs > 0 ? frame.captureTimeNs : System.nanoTime();
                VideoFrame vf = new VideoFrame(i420, frame.rotation, ts);
                cb.onDecodedFrame(vf, null, frame.qp);
                vf.release();
                return VideoCodecStatus.OK;
            } catch (Exception e) {
                Log.e("MeetSFrame", "macroblock mosaic failed", e);
                i420.release();
                return VideoCodecStatus.ERROR;
            }
        }

        @Override
        public String getImplementationName() {
            // WrappedNativeVideoDecoder throws UnsupportedOperationException — never
            // let that reach WebRTC JNI (Check failed: !env->ExceptionCheck()).
            return "MeetSFrame/DecryptingDecoder";
        }
    }
}
