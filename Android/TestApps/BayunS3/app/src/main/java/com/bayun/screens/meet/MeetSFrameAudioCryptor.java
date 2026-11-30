package com.bayun.screens.meet;

import android.util.Log;

import org.webrtc.FrameDecryptor;
import org.webrtc.FrameEncryptor;

/**
 * Native WebRTC FrameEncryptor / FrameDecryptor for Meet SFrame audio.
 * Video stays on the encoder/decoder wrappers — attach these only to audio RTP.
 */
public final class MeetSFrameAudioCryptor {

    private static final String TAG = "MeetSFrameAudio";

    static {
        System.loadLibrary("meet_sframe_frame_crypto");
    }

    private final long nativeEncryptor;
    private final long nativeDecryptor;
    private final FrameEncryptor encryptor;
    private final FrameDecryptor decryptor;
    private boolean released;

    public MeetSFrameAudioCryptor(MeetSFrameCrypto crypto) {
        nativeEncryptor = nativeCreateEncryptor(crypto);
        nativeDecryptor = nativeCreateDecryptor(crypto);
        if (nativeEncryptor == 0 || nativeDecryptor == 0) {
            Log.e(TAG, "native FrameEncryptor/Decryptor create failed");
        }
        encryptor = () -> nativeEncryptor;
        decryptor = () -> nativeDecryptor;
    }

    public FrameEncryptor encryptor() {
        return encryptor;
    }

    public FrameDecryptor decryptor() {
        return decryptor;
    }

    public synchronized void release() {
        if (released) {
            return;
        }
        released = true;
        if (nativeEncryptor != 0) {
            nativeRelease(nativeEncryptor);
        }
        if (nativeDecryptor != 0) {
            nativeRelease(nativeDecryptor);
        }
    }

    private static native long nativeCreateEncryptor(MeetSFrameCrypto crypto);

    private static native long nativeCreateDecryptor(MeetSFrameCrypto crypto);

    private static native void nativeRelease(long nativePtr);
}
