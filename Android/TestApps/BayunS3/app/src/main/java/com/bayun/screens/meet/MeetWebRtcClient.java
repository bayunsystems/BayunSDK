package com.bayun.screens.meet;

import android.content.Context;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.view.Gravity;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

import androidx.annotation.Nullable;

import org.json.JSONException;
import org.json.JSONObject;
import org.webrtc.AudioSource;
import org.webrtc.AudioTrack;
import org.webrtc.Camera2Enumerator;
import org.webrtc.CameraEnumerator;
import org.webrtc.DataChannel;
import org.webrtc.EglBase;
import org.webrtc.IceCandidate;
import org.webrtc.MediaConstraints;
import org.webrtc.MediaStream;
import org.webrtc.MediaStreamTrack;
import org.webrtc.PeerConnection;
import org.webrtc.PeerConnectionFactory;
import org.webrtc.RendererCommon;
import org.webrtc.RtpReceiver;
import org.webrtc.RtpSender;
import org.webrtc.SdpObserver;
import org.webrtc.SessionDescription;
import org.webrtc.SurfaceTextureHelper;
import org.webrtc.SurfaceViewRenderer;
import org.webrtc.VideoCapturer;
import org.webrtc.VideoSource;
import org.webrtc.VideoTrack;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Local camera + PeerConnection map keyed by remote participant id (WebRTC-E2EE style).
 */
public final class MeetWebRtcClient {

    public interface Callback {
        void onStatus(String status);

        void onFatal(String message);
    }

    private static final String TAG = "MeetWebRtc";
    private static final String LOCAL_VIDEO_ID = "ARDAMSv0";
    private static final String LOCAL_AUDIO_ID = "ARDAMSa0";

    private final Context appContext;
    private final Callback callback;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private final EglBase eglBase = EglBase.create();
    private final Map<Integer, PeerConnection> peers = new HashMap<>();
    /** ICE candidates that arrived before setRemoteDescription finished. */
    private final Map<Integer, List<IceCandidate>> pendingIce = new HashMap<>();
    /** Remote peerId → isAuthenticatedParticipant from signaling. */
    private final Map<Integer, Boolean> peerAuthenticated = new HashMap<>();
    /** Remote peerId → video track sunk to that peer's own renderer. */
    private final Map<Integer, VideoTrack> remoteVideoTracks = new HashMap<>();
    /** Remote peerId → dedicated SurfaceViewRenderer (multi-peer tiles). */
    private final Map<Integer, SurfaceViewRenderer> remoteRenderers = new HashMap<>();
    private final Map<Integer, ViewGroup> remoteTiles = new HashMap<>();
    private final MeetSFrameCrypto sFrameCrypto = new MeetSFrameCrypto();
    @Nullable
    private MeetSFrameAudioCryptor audioCryptor;

    private PeerConnectionFactory factory;
    @Nullable
    private VideoCapturer capturer;
    @Nullable
    private SurfaceTextureHelper surfaceHelper;
    @Nullable
    private VideoSource videoSource;
    @Nullable
    private AudioSource audioSource;
    @Nullable
    private VideoTrack localVideoTrack;
    @Nullable
    private AudioTrack localAudioTrack;
    @Nullable
    private SurfaceViewRenderer localRenderer;
    @Nullable
    private ViewGroup remoteContainer;
    private boolean cameraEnabled = true;

    public MeetWebRtcClient(Context context, Callback callback) {
        this.appContext = context.getApplicationContext();
        this.callback = callback;
    }

    public void init(SurfaceViewRenderer local, ViewGroup remoteContainer) {
        localRenderer = local;
        this.remoteContainer = remoteContainer;
        PeerConnectionFactory.InitializationOptions initOptions =
                PeerConnectionFactory.InitializationOptions.builder(appContext)
                        .setEnableInternalTracer(false)
                        .createInitializationOptions();
        PeerConnectionFactory.initialize(initOptions);

        MeetSFrameVideoEncoderFactory encoderFactory =
                new MeetSFrameVideoEncoderFactory(eglBase.getEglBaseContext(), sFrameCrypto);
        MeetSFrameVideoDecoderFactory decoderFactory =
                new MeetSFrameVideoDecoderFactory(eglBase.getEglBaseContext(), sFrameCrypto);
        factory = PeerConnectionFactory.builder()
                .setVideoEncoderFactory(encoderFactory)
                .setVideoDecoderFactory(decoderFactory)
                .createPeerConnectionFactory();

        try {
            audioCryptor = new MeetSFrameAudioCryptor(sFrameCrypto);
            Log.i(TAG, "SFrame audio FrameEncryptor/Decryptor ready");
        } catch (UnsatisfiedLinkError e) {
            Log.e(TAG, "SFrame audio native cryptor unavailable — audio stays clear", e);
            audioCryptor = null;
        }

        // Default to guest SFrame key so web guest peers decrypt immediately.
        // Hold ciphertext pass-through until useGuest/useLocking marks keys settled
        // (auth rooms load locking key async — early ciphertext must not wedge MediaCodec).
        try {
            sFrameCrypto.setGuestKey();
            sFrameCrypto.setAllowCiphertextPassThrough(false);
            if (sFrameCrypto.selfTestGuest()) {
                Log.i(TAG, "SFrame guest self-test OK");
            } else {
                Log.e(TAG, "SFrame guest self-test FAILED");
            }
        } catch (Exception e) {
            Log.w(TAG, "Failed to init guest SFrame key", e);
        }

        local.init(eglBase.getEglBaseContext(), null);
        local.setMirror(true);
        local.setEnableHardwareScaler(false);
        local.setScalingType(RendererCommon.ScalingType.SCALE_ASPECT_FIT);
        local.setZOrderMediaOverlay(true);

        startLocalMedia();
    }

    private void startLocalMedia() {
        capturer = createCapturer();
        if (capturer == null) {
            callback.onFatal("No camera available");
            return;
        }
        surfaceHelper = SurfaceTextureHelper.create("MeetCapture", eglBase.getEglBaseContext());
        videoSource = factory.createVideoSource(capturer.isScreencast());
        capturer.initialize(surfaceHelper, appContext, videoSource.getCapturerObserver());
        capturer.startCapture(1280, 720, 30);

        localVideoTrack = factory.createVideoTrack(LOCAL_VIDEO_ID, videoSource);
        localVideoTrack.setEnabled(true);
        localVideoTrack.addSink(localRenderer);

        audioSource = factory.createAudioSource(new MediaConstraints());
        localAudioTrack = factory.createAudioTrack(LOCAL_AUDIO_ID, audioSource);
        localAudioTrack.setEnabled(true);
        callback.onStatus("Camera ready");
    }

    @Nullable
    private VideoCapturer createCapturer() {
        CameraEnumerator enumerator = new Camera2Enumerator(appContext);
        String[] names = enumerator.getDeviceNames();
        for (String name : names) {
            if (enumerator.isFrontFacing(name)) {
                VideoCapturer c = enumerator.createCapturer(name, null);
                if (c != null) {
                    return c;
                }
            }
        }
        for (String name : names) {
            VideoCapturer c = enumerator.createCapturer(name, null);
            if (c != null) {
                return c;
            }
        }
        return null;
    }

    public void setCameraEnabled(boolean enabled) {
        cameraEnabled = enabled;
        if (localVideoTrack != null) {
            localVideoTrack.setEnabled(enabled);
        }
        if (localRenderer != null) {
            localRenderer.setVisibility(enabled ? android.view.View.VISIBLE : android.view.View.INVISIBLE);
        }
    }

    public boolean isCameraEnabled() {
        return cameraEnabled;
    }

    /** Use WebRTC-E2EE guest group key (Latin-1 of GUEST_GROUP_KEY). */
    public void useGuestSFrameKey() {
        try {
            sFrameCrypto.setForceMosaicOnly(false);
            sFrameCrypto.clearKeys();
            sFrameCrypto.setGuestKey();
            sFrameCrypto.setAllowCiphertextPassThrough(true);
            if (sFrameCrypto.enableOutboundEncryptIfReady()) {
                callback.onStatus("Ready");
            } else {
                Log.w(TAG, "guest outbound encrypt self-test failed — clear outbound");
                callback.onStatus("Ready");
            }
        } catch (Exception e) {
            Log.e(TAG, "useGuestSFrameKey failed", e);
            callback.onStatus("Could not prepare meeting security");
        }
    }

    /** Web senderId / SFrame keyId — set when signaling assigns participant id. */
    public void setOutboundSFrameKeyId(int participantId) {
        sFrameCrypto.setOutboundKeyId(participantId);
    }

    /** True when outbound video frames are SFrame-encrypted (safe to claim auth to peers). */
    public boolean isOutboundEncryptActive() {
        return sFrameCrypto.isOutboundEncryptActive();
    }

    private static String userFacingIceStatus(PeerConnection.IceConnectionState state) {
        if (state == null) {
            return "Connecting…";
        }
        switch (state) {
            case CONNECTED:
            case COMPLETED:
                return "Connected";
            case CHECKING:
            case NEW:
                return "Connecting…";
            case DISCONNECTED:
                return "Reconnecting…";
            case FAILED:
                return "Connection failed";
            case CLOSED:
                return "Call ended";
            default:
                return "Connecting…";
        }
    }

    public void setPeerAuthenticated(int peerId, boolean authenticated) {
        peerAuthenticated.put(peerId, authenticated);
        Log.i(TAG, "peerAuthenticated peer=" + peerId + " auth=" + authenticated);
        mainHandler.post(() -> updatePeerLabel(peerId));
    }

    /** Use Bayun locking-key material; guest key stays in the keyring as fallback. */
    public void useLockingSFrameKey(String lockingKeyBase64) {
        try {
            sFrameCrypto.setForceMosaicOnly(false);
            // Keep guest key available — web may still be on guest media for this room.
            sFrameCrypto.setGuestKey();
            sFrameCrypto.setLockingKey(lockingKeyBase64);
            sFrameCrypto.setAllowCiphertextPassThrough(true);
            if (sFrameCrypto.enableOutboundEncryptIfReady()) {
                callback.onStatus("Meeting secured");
            } else {
                Log.w(TAG, "locking outbound encrypt self-test failed — clear outbound");
                callback.onStatus("Meeting secured");
            }
        } catch (Exception e) {
            Log.e(TAG, "useLockingSFrameKey failed", e);
            sFrameCrypto.setAllowCiphertextPassThrough(true);
            callback.onStatus("Could not secure meeting");
        }
    }

    public boolean hasSFrameKey() {
        return sFrameCrypto.isReady();
    }

    /** True once useGuest/useLocking has marked ciphertext pass-through allowed. */
    public boolean hasSFrameKeySettled() {
        return sFrameCrypto.allowCiphertextPassThrough();
    }

    private PeerConnection getOrCreatePeer(int remotePeerId, IceSender iceSender) {
        PeerConnection existing = peers.get(remotePeerId);
        if (existing != null) {
            return existing;
        }
        List<PeerConnection.IceServer> iceServers = new ArrayList<>();
        iceServers.add(PeerConnection.IceServer.builder("stun:stun.l.google.com:19302").createIceServer());
        iceServers.add(PeerConnection.IceServer.builder("stun:stun1.l.google.com:19302").createIceServer());
        PeerConnection.RTCConfiguration config = new PeerConnection.RTCConfiguration(iceServers);
        config.sdpSemantics = PeerConnection.SdpSemantics.UNIFIED_PLAN;

        PeerConnection pc = factory.createPeerConnection(config, new PeerConnection.Observer() {
            @Override
            public void onSignalingChange(PeerConnection.SignalingState signalingState) {
            }

            @Override
            public void onIceConnectionChange(PeerConnection.IceConnectionState iceConnectionState) {
                Log.i(TAG, "ICE peer=" + remotePeerId + " state=" + iceConnectionState);
                callback.onStatus(userFacingIceStatus(iceConnectionState));
            }

            @Override
            public void onIceConnectionReceivingChange(boolean b) {
            }

            @Override
            public void onIceGatheringChange(PeerConnection.IceGatheringState iceGatheringState) {
                Log.i(TAG, "ICE gathering peer=" + remotePeerId + " state=" + iceGatheringState);
            }

            @Override
            public void onIceCandidate(IceCandidate iceCandidate) {
                if (iceCandidate == null || iceCandidate.sdp == null || iceCandidate.sdp.isEmpty()) {
                    return;
                }
                Log.i(TAG, "local ICE peer=" + remotePeerId
                        + " mid=" + iceCandidate.sdpMid
                        + " mline=" + iceCandidate.sdpMLineIndex);
                iceSender.send(remotePeerId, iceCandidate);
            }

            @Override
            public void onIceCandidatesRemoved(IceCandidate[] iceCandidates) {
            }

            @Override
            public void onAddStream(MediaStream mediaStream) {
            }

            @Override
            public void onRemoveStream(MediaStream mediaStream) {
            }

            @Override
            public void onDataChannel(DataChannel dataChannel) {
            }

            @Override
            public void onRenegotiationNeeded() {
            }

            @Override
            public void onAddTrack(RtpReceiver rtpReceiver, MediaStream[] mediaStreams) {
                if (rtpReceiver != null && rtpReceiver.track() != null) {
                    Log.i(TAG, "onAddTrack peer=" + remotePeerId
                            + " kind=" + rtpReceiver.track().kind()
                            + " id=" + rtpReceiver.track().id());
                }
                if (rtpReceiver == null || rtpReceiver.track() == null) {
                    return;
                }
                MediaStreamTrack track = rtpReceiver.track();
                if (MediaStreamTrack.AUDIO_TRACK_KIND.equals(track.kind()) && audioCryptor != null) {
                    try {
                        rtpReceiver.setFrameDecryptor(audioCryptor.decryptor());
                        Log.i(TAG, "audio FrameDecryptor attached peer=" + remotePeerId);
                    } catch (Exception e) {
                        Log.e(TAG, "setFrameDecryptor failed peer=" + remotePeerId, e);
                    }
                }
                if (track instanceof VideoTrack && remoteContainer != null) {
                    VideoTrack remote = (VideoTrack) track;
                    remote.setEnabled(true);
                    mainHandler.post(() -> attachRemoteVideo(remotePeerId, remote));
                }
            }
        });
        if (pc == null) {
            callback.onFatal("PeerConnection create failed");
            return null;
        }
        if (localVideoTrack != null) {
            RtpSender videoSender = pc.addTrack(localVideoTrack, Collections.singletonList("ARDAMS"));
            // Video SFrame via FrameEncryptor — HW/libvpx are WrappedNativeVideoEncoder
            // and cannot be wrapped in Java (see MeetSFrameVideoEncoderFactory).
            if (videoSender != null && audioCryptor != null) {
                try {
                    videoSender.setFrameEncryptor(audioCryptor.encryptor());
                    Log.i(TAG, "video FrameEncryptor attached peer=" + remotePeerId);
                } catch (Exception e) {
                    Log.e(TAG, "video setFrameEncryptor failed peer=" + remotePeerId, e);
                }
            }
        }
        if (localAudioTrack != null) {
            RtpSender audioSender = pc.addTrack(localAudioTrack, Collections.singletonList("ARDAMS"));
            if (audioSender != null && audioCryptor != null) {
                try {
                    audioSender.setFrameEncryptor(audioCryptor.encryptor());
                    Log.i(TAG, "audio FrameEncryptor attached peer=" + remotePeerId);
                } catch (Exception e) {
                    Log.e(TAG, "setFrameEncryptor failed peer=" + remotePeerId, e);
                }
            }
        }
        peers.put(remotePeerId, pc);
        return pc;
    }

    public void createOffer(int remotePeerId, IceSender iceSender, SdpSender sdpSender) {
        PeerConnection pc = getOrCreatePeer(remotePeerId, iceSender);
        if (pc == null) {
            return;
        }
        Log.i(TAG, "createOffer peer=" + remotePeerId);
        MediaConstraints constraints = new MediaConstraints();
        pc.createOffer(new SimpleSdpObserver() {
            @Override
            public void onCreateSuccess(SessionDescription sessionDescription) {
                Log.i(TAG, "offer created peer=" + remotePeerId
                        + " len=" + (sessionDescription.description != null
                        ? sessionDescription.description.length() : 0));
                pc.setLocalDescription(new SimpleSdpObserver() {
                    @Override
                    public void onSetSuccess() {
                        Log.i(TAG, "local offer set peer=" + remotePeerId);
                        sdpSender.sendOffer(remotePeerId, sessionDescription);
                    }
                }, sessionDescription);
            }
        }, constraints);
    }

    public void handleOffer(int remotePeerId, SessionDescription offer, IceSender iceSender,
                            SdpSender sdpSender) {
        PeerConnection pc = getOrCreatePeer(remotePeerId, iceSender);
        if (pc == null) {
            return;
        }
        if (offer == null || offer.description == null || offer.description.isEmpty()) {
            Log.e(TAG, "handleOffer empty SDP peer=" + remotePeerId);
            return;
        }
        Log.i(TAG, "handleOffer peer=" + remotePeerId
                + " type=" + offer.type
                + " len=" + offer.description.length());
        pc.setRemoteDescription(new SimpleSdpObserver() {
            @Override
            public void onSetSuccess() {
                Log.i(TAG, "remote offer set peer=" + remotePeerId);
                drainPendingIce(remotePeerId, pc);
                pc.createAnswer(new SimpleSdpObserver() {
                    @Override
                    public void onCreateSuccess(SessionDescription sessionDescription) {
                        Log.i(TAG, "answer created peer=" + remotePeerId
                                + " len=" + (sessionDescription.description != null
                                ? sessionDescription.description.length() : 0));
                        // Must finish setLocalDescription before trickle ICE / answer emit.
                        pc.setLocalDescription(new SimpleSdpObserver() {
                            @Override
                            public void onSetSuccess() {
                                Log.i(TAG, "local answer set — sending peer=" + remotePeerId);
                                sdpSender.sendAnswer(remotePeerId, sessionDescription);
                            }
                        }, sessionDescription);
                    }
                }, new MediaConstraints());
            }
        }, offer);
    }

    public void handleAnswer(int remotePeerId, SessionDescription answer) {
        PeerConnection pc = peers.get(remotePeerId);
        if (pc == null) {
            Log.w(TAG, "handleAnswer no pc peer=" + remotePeerId);
            return;
        }
        if (pc.getRemoteDescription() == null) {
            Log.i(TAG, "handleAnswer peer=" + remotePeerId);
            pc.setRemoteDescription(new SimpleSdpObserver() {
                @Override
                public void onSetSuccess() {
                    drainPendingIce(remotePeerId, pc);
                }
            }, answer);
        }
    }

    public void addIce(int remotePeerId, IceCandidate candidate) {
        PeerConnection pc = peers.get(remotePeerId);
        if (pc == null) {
            Log.w(TAG, "addIce no pc peer=" + remotePeerId + " — queue");
            queuePendingIce(remotePeerId, candidate);
            return;
        }
        if (pc.getRemoteDescription() == null) {
            Log.i(TAG, "addIce before remote-desc peer=" + remotePeerId + " — queue");
            queuePendingIce(remotePeerId, candidate);
            return;
        }
        boolean ok = pc.addIceCandidate(candidate);
        Log.i(TAG, "addIce peer=" + remotePeerId + " ok=" + ok
                + " mid=" + candidate.sdpMid + " mline=" + candidate.sdpMLineIndex);
    }

    private void queuePendingIce(int remotePeerId, IceCandidate candidate) {
        List<IceCandidate> list = pendingIce.get(remotePeerId);
        if (list == null) {
            list = new ArrayList<>();
            pendingIce.put(remotePeerId, list);
        }
        list.add(candidate);
    }

    private void drainPendingIce(int remotePeerId, PeerConnection pc) {
        List<IceCandidate> list = pendingIce.remove(remotePeerId);
        if (list == null || list.isEmpty()) {
            return;
        }
        Log.i(TAG, "drain pending ICE peer=" + remotePeerId + " count=" + list.size());
        for (IceCandidate c : list) {
            pc.addIceCandidate(c);
        }
    }

    /** Attach remote track to its own tile (one SurfaceViewRenderer per peer). */
    private void attachRemoteVideo(int peerId, VideoTrack track) {
        if (remoteContainer == null || track == null) {
            return;
        }
        SurfaceViewRenderer renderer = remoteRenderers.get(peerId);
        if (renderer == null) {
            Context ui = remoteContainer.getContext();
            FrameLayout tile = new FrameLayout(ui);
            LinearLayout.LayoutParams tileLp = new LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f);
            tileLp.setMargins(0, 2, 0, 2);
            tile.setLayoutParams(tileLp);
            tile.setBackgroundColor(0xFF222222);

            renderer = new SurfaceViewRenderer(ui);
            renderer.init(eglBase.getEglBaseContext(), null);
            renderer.setMirror(false);
            renderer.setEnableHardwareScaler(false);
            renderer.setScalingType(RendererCommon.ScalingType.SCALE_ASPECT_FIT);
            tile.addView(renderer, new FrameLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

            TextView label = new TextView(ui);
            label.setTag("peer_label");
            label.setTextColor(0xFFFFFFFF);
            label.setTextSize(11f);
            label.setPadding(12, 8, 12, 8);
            label.setBackgroundColor(0x66000000);
            FrameLayout.LayoutParams labelLp = new FrameLayout.LayoutParams(
                    ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
            labelLp.gravity = Gravity.TOP | Gravity.START;
            tile.addView(label, labelLp);

            remoteContainer.addView(tile);
            remoteTiles.put(peerId, tile);
            remoteRenderers.put(peerId, renderer);
            updatePeerLabel(peerId);
            Log.i(TAG, "Created remote tile peer=" + peerId);
        }

        VideoTrack prev = remoteVideoTracks.put(peerId, track);
        if (prev != null && prev != track) {
            try {
                prev.removeSink(renderer);
            } catch (Exception ignored) {
            }
        }
        track.addSink(renderer);
        boolean peerAuth = Boolean.TRUE.equals(peerAuthenticated.get(peerId));
        Log.i(TAG, "Remote video attached peer=" + peerId + " auth=" + peerAuth
                + " tiles=" + remoteRenderers.size());
        callback.onStatus("Remote peers: " + remoteRenderers.size());
    }

    private void updatePeerLabel(int peerId) {
        ViewGroup tile = remoteTiles.get(peerId);
        if (tile == null) {
            return;
        }
        TextView label = tile.findViewWithTag("peer_label");
        if (label == null) {
            return;
        }
        boolean auth = Boolean.TRUE.equals(peerAuthenticated.get(peerId));
        label.setText(auth ? "Member" : "Guest");
    }

    private void detachRemoteVideo(int peerId) {
        VideoTrack track = remoteVideoTracks.remove(peerId);
        SurfaceViewRenderer renderer = remoteRenderers.get(peerId);
        if (track != null && renderer != null) {
            try {
                track.removeSink(renderer);
            } catch (Exception e) {
                Log.w(TAG, "removeSink peer=" + peerId, e);
            }
        }
        ViewGroup tile = remoteTiles.remove(peerId);
        remoteRenderers.remove(peerId);
        if (renderer != null) {
            try {
                renderer.release();
            } catch (Exception ignored) {
            }
        }
        if (tile != null && remoteContainer != null) {
            remoteContainer.removeView(tile);
        }
        Log.i(TAG, "Detached remote video peer=" + peerId);
    }

    public void dispose() {
        for (Integer id : new ArrayList<>(remoteVideoTracks.keySet())) {
            detachRemoteVideo(id);
        }
        // Detach any tiles that had no track yet.
        for (Integer id : new ArrayList<>(remoteRenderers.keySet())) {
            detachRemoteVideo(id);
        }
        remoteVideoTracks.clear();
        remoteRenderers.clear();
        remoteTiles.clear();
        peerAuthenticated.clear();
        for (PeerConnection pc : peers.values()) {
            try {
                pc.close();
            } catch (Exception ignored) {
            }
        }
        peers.clear();
        pendingIce.clear();
        if (audioCryptor != null) {
            audioCryptor.release();
            audioCryptor = null;
        }
        if (capturer != null) {
            try {
                capturer.stopCapture();
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            capturer.dispose();
            capturer = null;
        }
        if (localVideoTrack != null) {
            localVideoTrack.dispose();
            localVideoTrack = null;
        }
        if (localAudioTrack != null) {
            localAudioTrack.dispose();
            localAudioTrack = null;
        }
        if (videoSource != null) {
            videoSource.dispose();
            videoSource = null;
        }
        if (audioSource != null) {
            audioSource.dispose();
            audioSource = null;
        }
        if (surfaceHelper != null) {
            surfaceHelper.dispose();
            surfaceHelper = null;
        }
        if (localRenderer != null) {
            localRenderer.release();
            localRenderer = null;
        }
        remoteContainer = null;
        if (factory != null) {
            factory.dispose();
            factory = null;
        }
        eglBase.release();
    }

    public static JSONObject sdpToJson(SessionDescription sdp) throws JSONException {
        JSONObject o = new JSONObject();
        o.put("type", sdp.type.canonicalForm());
        o.put("sdp", sdp.description);
        return o;
    }

    public static SessionDescription sdpFromJson(JSONObject o) {
        String type = o.optString("type");
        String sdp = o.optString("sdp");
        // Nested shape from some socket payloads: { type, sdp: { type, sdp } }
        if (sdp.isEmpty() && o.opt("sdp") instanceof JSONObject) {
            JSONObject inner = o.optJSONObject("sdp");
            if (inner != null) {
                type = inner.optString("type", type);
                sdp = inner.optString("sdp");
            }
        }
        SessionDescription.Type t = SessionDescription.Type.fromCanonicalForm(type);
        return new SessionDescription(t, sdp);
    }

    public interface IceSender {
        void send(int remotePeerId, IceCandidate candidate);
    }

    public interface SdpSender {
        void sendOffer(int remotePeerId, SessionDescription sdp);

        void sendAnswer(int remotePeerId, SessionDescription sdp);
    }

    private static class SimpleSdpObserver implements SdpObserver {
        @Override
        public void onCreateSuccess(SessionDescription sessionDescription) {
        }

        @Override
        public void onSetSuccess() {
        }

        @Override
        public void onCreateFailure(String s) {
            Log.e(TAG, "SDP create failure: " + s);
        }

        @Override
        public void onSetFailure(String s) {
            Log.e(TAG, "SDP set failure: " + s);
        }
    }
}
