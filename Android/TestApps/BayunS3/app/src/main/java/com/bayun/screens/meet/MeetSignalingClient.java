package com.bayun.screens.meet;

import android.util.Log;

import androidx.annotation.Nullable;

import org.json.JSONException;
import org.json.JSONObject;

import java.net.URISyntaxException;
import java.util.Arrays;

import io.socket.client.IO;
import io.socket.client.Socket;
import io.socket.emitter.Emitter;

/**
 * Socket.IO client matching WebRTC-E2EE server (socket.io 2 / EIO 3).
 */
public final class MeetSignalingClient {

    public interface Listener {
        void onConnected();

        void onDisconnected();

        void onRoomCreated(String roomId, int participantId);

        void onRoomJoined(String roomId, int participantId);

        void onStartCall(int remotePeerId, boolean remoteIsAuthenticated);

        void onOffer(JSONObject sdp, int remotePeerId, boolean remoteIsAuthenticated);

        void onAnswer(JSONObject sdp, int remotePeerId, int receiverId);

        void onIceCandidate(JSONObject payload, int remotePeerId);

        void onError(String message);
    }

    private static final String TAG = "MeetSignaling";

    private final String serverUrl;
    private final Listener listener;
    @Nullable
    private Socket socket;

    public MeetSignalingClient(String serverUrl, Listener listener) {
        this.serverUrl = serverUrl;
        this.listener = listener;
    }

    public void connect() {
        if (socket != null && socket.connected()) {
            return;
        }
        try {
            IO.Options opts = new IO.Options();
            opts.forceNew = true;
            opts.reconnection = true;
            opts.transports = new String[]{"websocket", "polling"};
            // Default path /socket.io/ works on test.bayun.dev
            socket = IO.socket(serverUrl, opts);
        } catch (URISyntaxException e) {
            listener.onError("Bad signaling URL: " + e.getMessage());
            return;
        }

        socket.on(Socket.EVENT_CONNECT, args -> {
            Log.i(TAG, "socket connected url=" + serverUrl);
            listener.onConnected();
        });
        socket.on(Socket.EVENT_DISCONNECT, args -> {
            Log.w(TAG, "socket disconnected");
            listener.onDisconnected();
        });
        socket.on(Socket.EVENT_CONNECT_ERROR, args -> {
            String msg = args != null && args.length > 0 ? String.valueOf(args[0]) : "connect_error";
            Log.e(TAG, "connect_error: " + msg);
            listener.onError(msg);
        });

        socket.on("room_created", args -> {
            String roomId = argString(args, 0);
            int participantId = argInt(args, 1, 1);
            Log.i(TAG, "room_created room=" + roomId + " me=" + participantId);
            listener.onRoomCreated(roomId, participantId);
        });
        socket.on("room_joined", args -> {
            try {
                if (args.length > 0 && args[0] instanceof JSONObject) {
                    JSONObject o = (JSONObject) args[0];
                    Log.i(TAG, "room_joined room=" + o.optString("roomId")
                            + " me=" + o.optInt("participantId", 2));
                    listener.onRoomJoined(o.optString("roomId"), o.optInt("participantId", 2));
                }
            } catch (Exception e) {
                listener.onError("room_joined parse: " + e.getMessage());
            }
        });
        socket.on("start_call", args -> {
            int remotePeerId = argInt(args, 0, -1);
            boolean auth = args.length > 1 && Boolean.parseBoolean(String.valueOf(args[1]));
            Log.i(TAG, "start_call remote=" + remotePeerId + " auth=" + auth);
            listener.onStartCall(remotePeerId, auth);
        });
        socket.on("webrtc_offer", args -> {
            JSONObject sdp = argJson(args, 0);
            int remotePeerId = argInt(args, 1, -1);
            boolean auth = args.length > 2 && Boolean.parseBoolean(String.valueOf(args[2]));
            Log.i(TAG, "webrtc_offer remote=" + remotePeerId + " auth=" + auth
                    + " sdp=" + (sdp != null));
            if (sdp != null) {
                listener.onOffer(sdp, remotePeerId, auth);
            }
        });
        socket.on("webrtc_answer", args -> {
            JSONObject sdp = argJson(args, 0);
            int remotePeerId = argInt(args, 1, -1);
            int receiverId = argInt(args, 2, -1);
            Log.i(TAG, "webrtc_answer remote=" + remotePeerId + " receiver=" + receiverId);
            if (sdp != null) {
                listener.onAnswer(sdp, remotePeerId, receiverId);
            }
        });
        socket.on("webrtc_ice_candidate", args -> {
            JSONObject payload = argJson(args, 0);
            int remotePeerId = argInt(args, 1, -1);
            if (payload != null) {
                listener.onIceCandidate(payload, remotePeerId);
            }
        });
        socket.on("full_room", args -> {
            Log.e(TAG, "full_room");
            listener.onError("Room is full");
        });

        socket.connect();
    }

    public void join(String roomId) {
        if (socket != null) {
            socket.emit("join", roomId);
        }
    }

    public void startCall(String roomId, boolean isAuthenticatedParticipant) {
        if (socket != null) {
            socket.emit("start_call", roomId, isAuthenticatedParticipant);
        }
    }

    public void sendOffer(String roomId, JSONObject sdp, boolean isAuthenticatedParticipant)
            throws JSONException {
        if (socket == null) {
            return;
        }
        JSONObject body = new JSONObject();
        body.put("type", "webrtc_offer");
        body.put("sdp", sdp);
        body.put("roomId", roomId);
        body.put("isAuthenticatedParticipant", isAuthenticatedParticipant);
        socket.emit("webrtc_offer", body);
    }

    public void sendAnswer(String roomId, JSONObject sdp, int remotePeerId) throws JSONException {
        if (socket == null) {
            return;
        }
        JSONObject body = new JSONObject();
        body.put("type", "webrtc_answer");
        body.put("sdp", sdp);
        body.put("roomId", roomId);
        body.put("remotePeerId", remotePeerId);
        socket.emit("webrtc_answer", body);
    }

    public void sendIce(String roomId, int sdpMLineIndex, String candidate) throws JSONException {
        if (socket == null || candidate == null) {
            return;
        }
        JSONObject body = new JSONObject();
        body.put("roomId", roomId);
        body.put("label", sdpMLineIndex);
        body.put("candidate", candidate);
        socket.emit("webrtc_ice_candidate", body);
    }

    public void leave(String roomId) {
        if (socket != null && roomId != null) {
            socket.emit("meeting_left", roomId);
        }
    }

    public void disconnect() {
        if (socket != null) {
            socket.off();
            socket.disconnect();
            socket = null;
        }
    }

    private static String argString(Object[] args, int i) {
        return args != null && args.length > i && args[i] != null ? String.valueOf(args[i]) : "";
    }

    private static int argInt(Object[] args, int i, int def) {
        if (args == null || args.length <= i || args[i] == null) {
            return def;
        }
        if (args[i] instanceof Number) {
            return ((Number) args[i]).intValue();
        }
        try {
            return Integer.parseInt(String.valueOf(args[i]));
        } catch (Exception e) {
            return def;
        }
    }

    @Nullable
    private static JSONObject argJson(Object[] args, int i) {
        if (args == null || args.length <= i || args[i] == null) {
            return null;
        }
        if (args[i] instanceof JSONObject) {
            return (JSONObject) args[i];
        }
        try {
            return new JSONObject(String.valueOf(args[i]));
        } catch (JSONException e) {
            Log.e(TAG, "json parse failed: " + Arrays.toString(args), e);
            return null;
        }
    }
}
