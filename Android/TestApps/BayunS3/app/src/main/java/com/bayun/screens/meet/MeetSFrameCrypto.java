package com.bayun.screens.meet;

import android.util.Base64;
import android.util.Log;

import androidx.annotation.Nullable;

import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import javax.crypto.Cipher;
import javax.crypto.Mac;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;

/**
 * Port of WebRTC-E2EE SFrame (AesCm128HmacSha256 + Header + VP8 clear-header skip).
 * Keeps a small keyring and tries several skip lengths — web always runs VP8 header
 * parse even when the negotiated codec is H264, so skip must not be codec-hardcoded.
 */
public final class MeetSFrameCrypto {

    private static final String TAG = "MeetSFrame";

    /** Same constant as WebRTC-E2EE Constants.GUEST_GROUP_KEY (Latin-1 char codes → IKM). */
    public static final String GUEST_GROUP_KEY =
            "JZ/YXprMHpdVjlumEs/0X4mvjKG8tbo=";

    private static final byte[] SALT_KEY = "SFrameSaltKey".getBytes(StandardCharsets.UTF_8);
    private static final byte[] SALT_ENC = "SFrameEncryptionKey".getBytes(StandardCharsets.UTF_8);
    private static final byte[] SALT_AUTH = "SFrameAuthenticationKey".getBytes(StandardCharsets.UTF_8);

    private final List<DerivedKeys> keyring = new ArrayList<>();
    /** Key used for outbound encrypt (guest or locking). Separate from decrypt keyring order. */
    @Nullable
    private DerivedKeys outboundKeys;
    private long sendCounter;
    private long sendKeyId = 1L;
    private boolean outboundEncryptEnabled;
    private int encryptOkCount;
    private int encryptFailCount;
    private int okCount;
    private int failCount;
    /** Bumped whenever the keyring changes so decoders can re-sync on a keyframe. */
    private int keyGeneration;
    /**
     * When false, failed decrypts are dropped (no MediaCodec input) so early
     * ciphertext before the locking key arrives cannot wedge the VP8 decoder.
     * When true (keys settled), failed decrypts may be passed through for mosaic.
     */
    private boolean allowCiphertextPassThrough;
    /**
     * Guest watching an authenticated peer (web auth-mismatch receive path):
     * never attempt decrypt and never feed clear/ciphertext to MediaCodec —
     * only the painted mosaic. Prevents intermittent clear frames if plaintext
     * leaks before SFrame encrypt or if keys accidentally match.
     */
    private boolean forceMosaicOnly;

    public synchronized void clearKeys() {
        keyring.clear();
        outboundKeys = null;
        outboundEncryptEnabled = false;
        sendCounter = 0;
        allowCiphertextPassThrough = false;
        forceMosaicOnly = false;
        keyGeneration++;
    }

    /** Participant id as SFrame keyId (matches web senderId). Safe to call anytime. */
    public synchronized void setOutboundKeyId(long keyId) {
        if (keyId >= 0) {
            sendKeyId = keyId;
        }
    }

    public synchronized boolean isOutboundEncryptActive() {
        return outboundEncryptEnabled && outboundKeys != null;
    }

    /**
     * Enable outbound encrypt only after a local encrypt→decrypt round-trip succeeds.
     * On failure, keeps clear outbound so calls still work (simulator-safe fallback).
     */
    public synchronized boolean enableOutboundEncryptIfReady() {
        if (outboundKeys == null) {
            outboundEncryptEnabled = false;
            return false;
        }
        if (!selfTestOutboundEncrypt()) {
            outboundEncryptEnabled = false;
            Log.e(TAG, "outbound encrypt self-test FAILED — keeping clear outbound");
            return false;
        }
        outboundEncryptEnabled = true;
        Log.i(TAG, "outbound encrypt ENABLED keyId=" + sendKeyId);
        return true;
    }

    /**
     * Encrypt one encoded media frame (web SFrame AesCm128HmacSha256, no ECDSA trailer).
     * When outbound encrypt is off, returns {@code frame} unchanged (clear).
     */
    @Nullable
    public synchronized byte[] encrypt(byte[] frame, boolean video) {
        if (!outboundEncryptEnabled || outboundKeys == null) {
            return frame;
        }
        if (frame == null || frame.length < 1) {
            return frame;
        }
        try {
            int skip = video ? vp8HeaderLength(frame) : 0;
            if (skip > frame.length) {
                skip = 0;
            }
            long counter = sendCounter++;
            byte[] header = Header.generate(false, sendKeyId, counter);
            byte[] iv = generateIv(sendKeyId, counter, outboundKeys.saltKey);
            Cipher cipher = Cipher.getInstance("AES/CTR/NoPadding");
            cipher.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(outboundKeys.encryptionKey, "AES"),
                    new IvParameterSpec(iv));
            byte[] encryptedPayload = cipher.doFinal(frame);

            int authTagLen = video ? 10 : 4;
            byte[] out = new byte[skip + header.length + encryptedPayload.length + authTagLen];
            if (skip > 0) {
                System.arraycopy(frame, 0, out, 0, skip);
            }
            System.arraycopy(header, 0, out, skip, header.length);
            System.arraycopy(encryptedPayload, 0, out, skip + header.length, encryptedPayload.length);

            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(outboundKeys.authKey, "HmacSHA256"));
            mac.update(out, skip, header.length + encryptedPayload.length);
            byte[] tag = mac.doFinal();
            System.arraycopy(tag, 0, out, skip + header.length + encryptedPayload.length, authTagLen);

            encryptOkCount++;
            if (encryptOkCount <= 3 || encryptOkCount % 120 == 0) {
                Log.i(TAG, "encrypt ok #" + encryptOkCount + " skip=" + skip
                        + " plain=" + frame.length + " out=" + out.length
                        + " keyId=" + sendKeyId + " ctr=" + counter);
            }
            return out;
        } catch (Exception e) {
            encryptFailCount++;
            if (encryptFailCount <= 5 || encryptFailCount % 60 == 0) {
                Log.e(TAG, "encrypt fail #" + encryptFailCount, e);
            }
            // Do not send clear under an "encrypted" session — drop by returning null.
            return null;
        }
    }

    public synchronized void setAllowCiphertextPassThrough(boolean allow) {
        // Settling (false→true) must re-sync decoders on a keyframe — early drops
        // often discarded the IDR that MediaCodec needs.
        if (allow && !allowCiphertextPassThrough) {
            keyGeneration++;
            Log.i(TAG, "ciphertext pass-through enabled; keyGeneration=" + keyGeneration);
        }
        allowCiphertextPassThrough = allow;
    }

    public synchronized boolean allowCiphertextPassThrough() {
        return allowCiphertextPassThrough || forceMosaicOnly;
    }

    public synchronized void setForceMosaicOnly(boolean force) {
        if (force != forceMosaicOnly) {
            forceMosaicOnly = force;
            keyGeneration++;
            Log.i(TAG, "forceMosaicOnly=" + force + " keyGeneration=" + keyGeneration);
        }
    }

    public synchronized boolean isForceMosaicOnly() {
        return forceMosaicOnly;
    }

    public synchronized int getKeyGeneration() {
        return keyGeneration;
    }

    public synchronized void setRawKeyMaterial(byte[] ikm) throws GeneralSecurityException {
        if (ikm == null || ikm.length == 0) {
            throw new GeneralSecurityException("empty SFrame key");
        }
        addDerived(derive(ikm));
    }

    /** Guest path: charCodeAt of GUEST_GROUP_KEY string (matches web _loadAesKey). */
    public synchronized void setGuestKey() throws GeneralSecurityException {
        DerivedKeys keys = derive(latin1Bytes(GUEST_GROUP_KEY));
        addDerived(keys);
        outboundKeys = keys;
    }

    /**
     * Auth locking key from Bayun. Tries Base64 (web asRawKey) and Latin-1
     * (same as guest loader) so either LMS wire form still works.
     */
    public synchronized void setLockingKey(String lockingKey) throws GeneralSecurityException {
        if (lockingKey == null || lockingKey.isEmpty()) {
            throw new GeneralSecurityException("empty locking key");
        }
        GeneralSecurityException last = null;
        DerivedKeys installed = null;
        try {
            installed = derive(Base64.decode(lockingKey, Base64.DEFAULT));
            addDerived(installed);
        } catch (Exception e) {
            last = new GeneralSecurityException("base64 locking key: " + e.getMessage(), e);
        }
        try {
            DerivedKeys latin = derive(latin1Bytes(lockingKey));
            addDerived(latin);
            // Prefer Base64 form for outbound when both exist (web asRawKey).
            if (installed == null) {
                installed = latin;
            }
        } catch (Exception e) {
            if (last == null) {
                last = new GeneralSecurityException("latin1 locking key: " + e.getMessage(), e);
            }
        }
        if (installed == null && last != null) {
            throw last;
        }
        if (installed != null) {
            outboundKeys = installed;
        }
        Log.i(TAG, "locking key installed; keyring size=" + keyring.size()
                + " keyLen=" + lockingKey.length());
    }

    /** Encrypt→decrypt round-trip with current outbound key (does not advance sendCounter). */
    private boolean selfTestOutboundEncrypt() {
        try {
            DerivedKeys keys = outboundKeys;
            if (keys == null) {
                return false;
            }
            boolean wasEnabled = outboundEncryptEnabled;
            long savedCounter = sendCounter;
            outboundEncryptEnabled = true;
            sendCounter = 0;
            byte[] payload = new byte[64];
            for (int i = 0; i < payload.length; i++) {
                payload[i] = (byte) (i + 1);
            }
            // Fake VP8 delta header (3 bytes) so skip path is exercised.
            payload[0] = 0x01;
            byte[] enc = encrypt(payload, true);
            outboundEncryptEnabled = wasEnabled;
            sendCounter = savedCounter;
            if (enc == null || enc.length <= payload.length) {
                return false;
            }
            byte[] plain = decryptWith(keys, enc, true, 3);
            if (plain == null || plain.length != payload.length) {
                return false;
            }
            for (int i = 0; i < payload.length; i++) {
                if (plain[i] != payload[i]) {
                    return false;
                }
            }
            return true;
        } catch (Exception e) {
            Log.e(TAG, "selfTestOutboundEncrypt failed", e);
            return false;
        }
    }

    public synchronized boolean isReady() {
        return !keyring.isEmpty();
    }

    /**
     * Encrypt+decrypt round-trip with the guest key (validates HKDF/AES-CTR/HMAC on device).
     */
    public synchronized boolean selfTestGuest() {
        try {
            setGuestKey();
            if (keyring.isEmpty()) {
                return false;
            }
            DerivedKeys keys = keyring.get(0);
            byte[] payload = new byte[64];
            for (int i = 0; i < payload.length; i++) {
                payload[i] = (byte) i;
            }
            // Clear VP8-like prefix (3 bytes) then encrypt rest like web skip=3.
            int skip = 3;
            byte[] header = Header.generate(false, 1L, 0L);
            byte[] toEncrypt = Arrays.copyOf(payload, payload.length);
            byte[] iv = generateIv(1L, 0L, keys.saltKey);
            Cipher cipher = Cipher.getInstance("AES/CTR/NoPadding");
            cipher.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(keys.encryptionKey, "AES"),
                    new IvParameterSpec(iv));
            byte[] encryptedPayload = cipher.doFinal(toEncrypt);

            int authTagLen = 10;
            byte[] frame = new byte[skip + header.length + encryptedPayload.length + authTagLen];
            System.arraycopy(payload, 0, frame, 0, skip);
            System.arraycopy(header, 0, frame, skip, header.length);
            System.arraycopy(encryptedPayload, 0, frame, skip + header.length, encryptedPayload.length);

            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(keys.authKey, "HmacSHA256"));
            mac.update(frame, skip, header.length + encryptedPayload.length);
            byte[] tag = mac.doFinal();
            System.arraycopy(tag, 0, frame, skip + header.length + encryptedPayload.length, authTagLen);

            byte[] plain = decrypt(frame, true, true);
            if (plain == null || plain.length != payload.length) {
                Log.e(TAG, "selfTestGuest: decrypt null/len mismatch");
                return false;
            }
            // First skip bytes restored from clear; rest must match.
            for (int i = skip; i < payload.length; i++) {
                if (plain[i] != payload[i]) {
                    Log.e(TAG, "selfTestGuest: mismatch at " + i);
                    return false;
                }
            }
            return true;
        } catch (Exception e) {
            Log.e(TAG, "selfTestGuest failed", e);
            return false;
        }
    }

    /**
     * Decrypt one encoded media frame. Returns plaintext or null on failure.
     * {@code preferVp8Skip} only orders attempts; all common skips are tried.
     */
    @Nullable
    public synchronized byte[] decrypt(byte[] encryptedFrame, boolean video, boolean preferVp8Skip) {
        if (forceMosaicOnly) {
            return null;
        }
        if (keyring.isEmpty() || encryptedFrame == null || encryptedFrame.length < 2) {
            return null;
        }

        int[] skips = buildSkipCandidates(encryptedFrame, video, preferVp8Skip);
        for (DerivedKeys keys : keyring) {
            for (int skip : skips) {
                byte[] plain = decryptWith(keys, encryptedFrame, video, skip);
                if (plain != null) {
                    okCount++;
                    if (okCount <= 3 || okCount % 120 == 0) {
                        Log.i(TAG, "decrypt ok #" + okCount + " skip=" + skip
                                + " frame=" + encryptedFrame.length);
                    }
                    return plain;
                }
            }
        }

        failCount++;
        if (failCount <= 5 || failCount % 60 == 0) {
            int b0 = encryptedFrame[0] & 0xff;
            Log.w(TAG, "decrypt fail #" + failCount + " len=" + encryptedFrame.length
                    + " b0=0x" + Integer.toHexString(b0)
                    + " keys=" + keyring.size()
                    + " ok=" + okCount);
        }
        return null;
    }

    /**
     * Best-effort CTR decrypt ignoring the auth tag. Wrong key → classic SFrame mosaic
     * (valid-length VP8 noise). MediaCodec often goes black on raw SFrame ciphertext.
     */
    @Nullable
    public synchronized byte[] decryptIgnoringMac(byte[] encryptedFrame, boolean preferVp8Skip) {
        if (keyring.isEmpty() || encryptedFrame == null || encryptedFrame.length < 2) {
            return null;
        }
        int[] skips = buildSkipCandidates(encryptedFrame, true, preferVp8Skip);
        for (DerivedKeys keys : keyring) {
            for (int skip : skips) {
                byte[] plain = decryptCtrOnly(keys, encryptedFrame, skip);
                if (plain != null) {
                    return plain;
                }
            }
        }
        return null;
    }

    private void addDerived(DerivedKeys keys) {
        // Avoid duplicates (same saltKey prefix).
        for (DerivedKeys existing : keyring) {
            if (Arrays.equals(existing.saltKey, keys.saltKey)
                    && Arrays.equals(existing.encryptionKey, keys.encryptionKey)) {
                return;
            }
        }
        keyring.add(keys);
        keyGeneration++;
    }

    private static int[] buildSkipCandidates(byte[] frame, boolean video, boolean preferVp8) {
        if (!video) {
            return new int[]{0};
        }
        int vp8 = vp8HeaderLength(frame);
        if (preferVp8) {
            return uniqueSkips(vp8, 0, 3, 10);
        }
        return uniqueSkips(0, vp8, 3, 10);
    }

    private static int[] uniqueSkips(int... values) {
        List<Integer> out = new ArrayList<>();
        for (int v : values) {
            if (v < 0) {
                continue;
            }
            boolean seen = false;
            for (int x : out) {
                if (x == v) {
                    seen = true;
                    break;
                }
            }
            if (!seen) {
                out.add(v);
            }
        }
        int[] arr = new int[out.size()];
        for (int i = 0; i < out.size(); i++) {
            arr[i] = out.get(i);
        }
        return arr;
    }

    @Nullable
    private byte[] decryptWith(DerivedKeys keys, byte[] encryptedFrame, boolean video, int skip) {
        try {
            FrameSlice slice = sliceFrame(encryptedFrame, video, skip);
            if (slice == null) {
                return null;
            }

            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(keys.authKey, "HmacSHA256"));
            mac.update(encryptedFrame, skip, slice.header.length + (slice.encEnd - slice.encStart));
            byte[] signature = mac.doFinal();
            for (int i = 0; i < slice.authTagLen; i++) {
                if (encryptedFrame[slice.authStart + i] != signature[i]) {
                    return null;
                }
            }

            return ctrDecryptPayload(keys, encryptedFrame, skip, slice);
        } catch (Exception e) {
            return null;
        }
    }

    /** CTR decrypt only (no HMAC) — used to render mosaic when the key is wrong. */
    @Nullable
    private byte[] decryptCtrOnly(DerivedKeys keys, byte[] encryptedFrame, int skip) {
        try {
            FrameSlice slice = sliceFrame(encryptedFrame, true, skip);
            if (slice == null) {
                return null;
            }
            return ctrDecryptPayload(keys, encryptedFrame, skip, slice);
        } catch (Exception e) {
            return null;
        }
    }

    @Nullable
    private static FrameSlice sliceFrame(byte[] encryptedFrame, boolean video, int skip) {
        if (skip >= encryptedFrame.length) {
            return null;
        }
        Header header = Header.parse(encryptedFrame, skip);
        if (header == null) {
            return null;
        }
        int authTagLen = video ? 10 : 4;
        int extrabytes = 0;
        if (header.signature) {
            extrabytes = signatureExtraBytes(encryptedFrame, skip, authTagLen);
            if (extrabytes < 0) {
                return null;
            }
        }
        int frameLength = encryptedFrame.length - extrabytes - skip;
        if (frameLength <= header.length + authTagLen) {
            return null;
        }
        int authStart = skip + frameLength - authTagLen;
        int encStart = skip + header.length;
        int encEnd = authStart;
        if (encEnd <= encStart) {
            return null;
        }
        return new FrameSlice(header, authTagLen, authStart, encStart, encEnd);
    }

    @Nullable
    private static byte[] ctrDecryptPayload(DerivedKeys keys, byte[] encryptedFrame, int skip,
                                            FrameSlice slice) throws GeneralSecurityException {
        byte[] encrypted = Arrays.copyOfRange(encryptedFrame, slice.encStart, slice.encEnd);
        byte[] iv = generateIv(slice.header.keyId, slice.header.counter, keys.saltKey);
        Cipher cipher = Cipher.getInstance("AES/CTR/NoPadding");
        cipher.init(Cipher.DECRYPT_MODE, new SecretKeySpec(keys.encryptionKey, "AES"),
                new IvParameterSpec(iv));
        byte[] payload = cipher.doFinal(encrypted);
        if (skip > 0 && payload.length >= skip) {
            System.arraycopy(encryptedFrame, 0, payload, 0, skip);
        }
        return payload;
    }

    private static final class FrameSlice {
        final Header header;
        final int authTagLen;
        final int authStart;
        final int encStart;
        final int encEnd;

        FrameSlice(Header header, int authTagLen, int authStart, int encStart, int encEnd) {
            this.header = header;
            this.authTagLen = authTagLen;
            this.authStart = authStart;
            this.encStart = encStart;
            this.encEnd = encEnd;
        }
    }

    private static int signatureExtraBytes(byte[] frame, int skip, int authTagLen) {
        final int signatureLen = 64; // EcdsaVerifyKey.getSignatureLen()
        if (frame.length - skip < signatureLen + 1 + authTagLen) {
            return -1;
        }
        int end = frame.length;
        end -= signatureLen;
        int num = frame[end - 1] & 0xff;
        end -= 1;
        end -= num * authTagLen;
        if (end < skip) {
            return -1;
        }
        return frame.length - end;
    }

    private static byte[] generateIv(long keyId, long counter, byte[] salt) {
        ByteBuffer buf = ByteBuffer.allocate(16).order(ByteOrder.BIG_ENDIAN);
        buf.putLong(keyId);
        buf.putLong(counter);
        byte[] iv = buf.array();
        for (int i = 0; i < 16; i++) {
            iv[i] = (byte) (iv[i] ^ salt[i]);
        }
        return iv;
    }

    private static int vp8HeaderLength(byte[] buffer) {
        if (buffer.length < 3) {
            return 0;
        }
        boolean isKeyFrame = (buffer[0] & 0x01) == 0;
        if (isKeyFrame) {
            return buffer.length >= 10 ? 10 : 0;
        }
        return 3;
    }

    public static byte[] latin1Bytes(String s) {
        byte[] b = new byte[s.length()];
        for (int i = 0; i < s.length(); i++) {
            b[i] = (byte) (s.charAt(i) & 0xff);
        }
        return b;
    }

    private static DerivedKeys derive(byte[] ikm) throws GeneralSecurityException {
        DerivedKeys k = new DerivedKeys();
        k.saltKey = hkdf(ikm, SALT_KEY, 16);
        k.encryptionKey = hkdf(ikm, SALT_ENC, 16);
        k.authKey = hkdf(ikm, SALT_AUTH, 32);
        return k;
    }

    /** HKDF-SHA256 with empty info (matches Web Crypto HKDF used by SFrame). */
    private static byte[] hkdf(byte[] ikm, byte[] salt, int length) throws GeneralSecurityException {
        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(new SecretKeySpec(salt, "HmacSHA256"));
        byte[] prk = mac.doFinal(ikm);

        mac.init(new SecretKeySpec(prk, "HmacSHA256"));
        mac.update(new byte[0]);
        mac.update((byte) 0x01);
        byte[] okm = mac.doFinal();
        return Arrays.copyOf(okm, length);
    }

    private static final class DerivedKeys {
        byte[] saltKey;
        byte[] encryptionKey;
        byte[] authKey;
    }

    private static final class Header {
        final boolean signature;
        final long keyId;
        final long counter;
        final int length;

        Header(boolean signature, long keyId, long counter, int length) {
            this.signature = signature;
            this.keyId = keyId;
            this.counter = counter;
            this.length = length;
        }

        static Header parse(byte[] buffer, int offset) {
            if (buffer.length - offset < 1) {
                return null;
            }
            int metadata = buffer[offset] & 0xff;
            boolean s = (metadata & 0x80) != 0;
            int len = (metadata >> 4) & 0x07;
            boolean x = (metadata & 0x08) != 0;
            int k = metadata & 0x07;

            long keyId = 0;
            if (x) {
                if (buffer.length - offset < 1 + k + len) {
                    return null;
                }
                for (int i = 0; i < k; i++) {
                    keyId = (keyId << 8) | (buffer[offset + 1 + i] & 0xff);
                }
            } else {
                keyId = k;
            }
            int ini = x ? k + 1 : 1;
            if (buffer.length - offset < ini + len) {
                return null;
            }
            long counter = 0;
            for (int i = 0; i < len; i++) {
                counter = (counter << 8) | (buffer[offset + ini + i] & 0xff);
            }
            int headerLen = x ? k + len + 1 : len + 1;
            return new Header(s, keyId, counter, headerLen);
        }

        /** Build SFrame header bytes (matches web Header.generate). */
        static byte[] generate(boolean signature, long keyId, long counter) {
            boolean x = keyId > 7;
            int k = x ? bytesFor(keyId) : (int) keyId;
            int len = bytesFor(counter);
            byte[] header = new byte[x ? 1 + k + len : 1 + len];
            int meta = signature ? 1 : 0;
            meta = (meta << 3) | (len & 0x07);
            meta = (meta << 1) | (x ? 1 : 0);
            meta = (meta << 3) | (k & 0x07);
            header[0] = (byte) meta;
            if (x) {
                for (int i = 0; i < k; i++) {
                    header[1 + i] = (byte) ((keyId >> ((k - 1 - i) * 8)) & 0xff);
                }
            }
            int ini = x ? k + 1 : 1;
            for (int i = 0; i < len; i++) {
                header[ini + i] = (byte) ((counter >> ((len - 1 - i) * 8)) & 0xff);
            }
            return header;
        }

        private static int bytesFor(long v) {
            if (v == 0) {
                return 1;
            }
            int n = 0;
            long x = v;
            while (x > 0) {
                n++;
                x >>= 8;
            }
            return n;
        }
    }
}
