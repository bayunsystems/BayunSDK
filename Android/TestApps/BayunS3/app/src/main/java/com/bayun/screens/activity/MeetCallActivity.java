package com.bayun.screens.activity;

import android.Manifest;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;

import com.bayun.R;
import com.bayun.app.BayunApplication;
import com.bayun.screens.meet.MeetSignalingClient;
import com.bayun.screens.meet.MeetWebRtcClient;
import com.bayun.util.BayunEmailOrgExtract;
import com.bayun.util.Constants;
import com.bayunsystems.bayunsdk.BayunSDK;

import java.util.Locale;

import org.json.JSONObject;
import org.webrtc.IceCandidate;
import org.webrtc.SessionDescription;
import org.webrtc.SurfaceViewRenderer;

/**
 * Native Meet call: Camera via WebRTC + Socket.IO signaling to the same server
 * as WebRTC-E2EE (test.bayun.dev). Outbound video is SFrame-encrypted when the
 * local encrypt self-test passes; auth flag matches web ({@code !guest && encrypt}).
 */
public class MeetCallActivity extends AppCompatActivity
        implements MeetSignalingClient.Listener, MeetWebRtcClient.Callback {

    public static final String EXTRA_ROOM_ID = "meet_room_id";
    public static final String EXTRA_IS_GUEST = "meet_is_guest";

    private static final String TAG = "MeetCallActivity";
    private static final int REQ_AV = 4503;

    private String roomId;
    private boolean isGuest;
    private int myParticipantId = -1;

    private TextView statusView;
    private Button toggleCameraBtn;
    private SurfaceViewRenderer localView;
    private LinearLayout remoteContainer;

    private MeetSignalingClient signaling;
    private MeetWebRtcClient webRtc;
    private boolean started;
    /** Avoid re-fetching locking key on every offer/start_call once settled. */
    private boolean lockingKeyLoadStarted;
    private boolean lockingKeySettled;

    public static Intent guest(Context context, String roomId) {
        Intent i = new Intent(context, MeetCallActivity.class);
        i.putExtra(EXTRA_ROOM_ID, roomId);
        i.putExtra(EXTRA_IS_GUEST, true);
        return i;
    }

    public static Intent authenticated(Context context, String roomId) {
        Intent i = new Intent(context, MeetCallActivity.class);
        i.putExtra(EXTRA_ROOM_ID, roomId);
        i.putExtra(EXTRA_IS_GUEST, false);
        return i;
    }

    @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_meet_call);

        roomId = getIntent().getStringExtra(EXTRA_ROOM_ID);
        isGuest = getIntent().getBooleanExtra(EXTRA_IS_GUEST, false);
        if (roomId == null || roomId.trim().isEmpty()) {
            Toast.makeText(this, R.string.meet_err_room_empty, Toast.LENGTH_SHORT).show();
            finish();
            return;
        }
        roomId = roomId.trim();

        TextView roomLabel = findViewById(R.id.meet_room_id);
        TextView modeLabel = findViewById(R.id.meet_call_mode);
        statusView = findViewById(R.id.meet_call_status);
        toggleCameraBtn = findViewById(R.id.meet_toggle_camera);
        Button leaveBtn = findViewById(R.id.meet_leave);
        TextView backBtn = findViewById(R.id.meet_call_back);
        localView = findViewById(R.id.meet_local_view);
        remoteContainer = findViewById(R.id.meet_remote_container);

        roomLabel.setText(getString(R.string.meet_room_label, roomId));
        modeLabel.setText(isGuest ? R.string.meet_mode_guest : R.string.meet_mode_member);
        statusView.setText(R.string.meet_status_connecting);

        leaveBtn.setOnClickListener(v -> finish());
        backBtn.setOnClickListener(v -> finish());
        TextView addMemberBtn = findViewById(R.id.meet_add_member);
        // WebRTC shows Add Member for authenticated participants so others can join the group.
        if (!isGuest) {
            addMemberBtn.setVisibility(View.VISIBLE);
            addMemberBtn.setOnClickListener(v -> showAddMemberDialog());
        } else {
            addMemberBtn.setVisibility(View.GONE);
        }
        toggleCameraBtn.setOnClickListener(v -> {
            if (webRtc == null) {
                return;
            }
            boolean on = !webRtc.isCameraEnabled();
            webRtc.setCameraEnabled(on);
            toggleCameraBtn.setText(on ? R.string.meet_cam_off : R.string.meet_cam_on);
        });

        if (!hasAvPermissions()) {
            ActivityCompat.requestPermissions(this,
                    new String[]{Manifest.permission.CAMERA, Manifest.permission.RECORD_AUDIO},
                    REQ_AV);
            return;
        }
        startCallStack();
    }

    private boolean hasAvPermissions() {
        return ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA)
                == PackageManager.PERMISSION_GRANTED
                && ContextCompat.checkSelfPermission(this, Manifest.permission.RECORD_AUDIO)
                == PackageManager.PERMISSION_GRANTED;
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, @NonNull String[] permissions,
                                           @NonNull int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_AV) {
            if (hasAvPermissions()) {
                startCallStack();
            } else {
                Toast.makeText(this, R.string.meet_err_camera, Toast.LENGTH_LONG).show();
                finish();
            }
        }
    }

    private void startCallStack() {
        if (started) {
            return;
        }
        started = true;
        webRtc = new MeetWebRtcClient(this, this);
        webRtc.init(localView, remoteContainer);
        if (isGuest) {
            // Guest key decrypts other guests (clear). Auth peers stay mosaic (wrong key).
            // Each peer has its own renderer so clear + mosaic never share one surface.
            webRtc.useGuestSFrameKey();
            connectSignaling();
        } else {
            // Auth path: same as web — must prove group membership + locking key before joining.
            // Do NOT connect signaling until getGroupById + getLockingKey succeed.
            prepareAuthenticatedSFrameKey();
        }
    }

    private void connectSignaling() {
        if (signaling != null) {
            return;
        }
        String signalingUrl = getString(R.string.meet_signaling_url);
        signaling = new MeetSignalingClient(signalingUrl, this);
        signaling.connect();
    }

    /**
     * Load Bayun group locking key so authenticated web peer frames can decrypt.
     * Same order as WebRTC-E2EE join: getGroupById then getLockingKey.
     * Failure → abort (do not join call as pseudo-guest).
     */
    private void prepareAuthenticatedSFrameKey() {
        if (lockingKeySettled || lockingKeyLoadStarted) {
            Log.i(TAG, "SFrame key load skipped (started=" + lockingKeyLoadStarted
                    + " settled=" + lockingKeySettled + ")");
            return;
        }
        lockingKeyLoadStarted = true;
        String appId = BayunApplication.resolveAppId();
        Log.i(TAG, "SFrame key load room=" + roomId + " appId=" + appId);
        runOnUiThread(() -> statusView.setText("Checking meeting access…"));
        BayunSDK sdk = BayunSDK.Companion.getInstance();
        sdk.getGroupById(
                roomId,
                details -> {
                    Log.i(TAG, "getGroupById ok for room=" + roomId
                            + " name=" + (details != null ? details.getGroupName() : ""));
                    fetchLockingKeyForSFrame();
                    return kotlin.Unit.INSTANCE;
                },
                error -> {
                    Log.w(TAG, "getGroupById failed: " + error);
                    abortNotGroupMember(error);
                    return kotlin.Unit.INSTANCE;
                }
        );
    }

    private void fetchLockingKeyForSFrame() {
        BayunSDK.Companion.getInstance().getLockingKey(
                roomId,
                keys -> {
                    if (webRtc != null && keys.getKey() != null && !keys.getKey().isEmpty()) {
                        String key = keys.getKey();
                        Log.i(TAG, "getLockingKey ok len=" + key.length()
                                + " prefix=" + key.substring(0, Math.min(8, key.length()))
                                + " fp=" + shortKeyFingerprint(key));
                        lockingKeySettled = true;
                        webRtc.useLockingSFrameKey(key);
                        runOnUiThread(() -> {
                            statusView.setText("Meeting secured");
                            connectSignaling();
                        });
                    } else {
                        abortNotGroupMember("empty locking key");
                    }
                    return kotlin.Unit.INSTANCE;
                },
                error -> {
                    abortNotGroupMember(error != null ? error : "getLockingKey failed");
                    return kotlin.Unit.INSTANCE;
                }
        );
    }

    private static String shortKeyFingerprint(String key) {
        try {
            java.security.MessageDigest md = java.security.MessageDigest.getInstance("SHA-256");
            byte[] dig = md.digest(key.getBytes(java.nio.charset.StandardCharsets.UTF_8));
            StringBuilder sb = new StringBuilder(8);
            for (int i = 0; i < 4; i++) {
                sb.append(String.format("%02x", dig[i]));
            }
            return sb.toString();
        } catch (Exception e) {
            return "?";
        }
    }

    private String resolveSessionOrgName() {
        BayunSDK sdk = BayunSDK.Companion.getInstance();
        String sessionId = sdk.getSessionId();
        if (sessionId != null && !sessionId.isEmpty()) {
            String fromSdk = sdk.getValueFromStorage("orgName", sessionId);
            if (fromSdk != null && !fromSdk.trim().isEmpty()) {
                return fromSdk.trim();
            }
        }
        if (BayunApplication.tinyDB != null) {
            String fromPrefs = BayunApplication.tinyDB.getString(Constants.SHARED_PREFERENCES_COMPANY_NAME);
            if (fromPrefs != null && !fromPrefs.trim().isEmpty()) {
                return fromPrefs.trim();
            }
        }
        return "";
    }

    private void showAddMemberDialog() {
        LinearLayout form = new LinearLayout(this);
        form.setOrientation(LinearLayout.VERTICAL);
        int pad = (int) (16 * getResources().getDisplayMetrics().density);
        form.setPadding(pad, pad / 2, pad, 0);

        EditText emailField = new EditText(this);
        emailField.setHint(R.string.meet_add_member_email_hint);
        emailField.setSingleLine(true);
        emailField.setInputType(android.text.InputType.TYPE_TEXT_VARIATION_EMAIL_ADDRESS);

        EditText orgField = new EditText(this);
        orgField.setHint(R.string.meet_add_member_org_hint);
        orgField.setSingleLine(true);
        orgField.setText(resolveSessionOrgName());

        EditText memberField = new EditText(this);
        memberField.setHint(R.string.meet_add_member_id_hint);
        memberField.setSingleLine(true);

        form.addView(emailField);
        form.addView(orgField);
        form.addView(memberField);

        new AlertDialog.Builder(this)
                .setTitle(R.string.meet_add_member_title)
                .setMessage(R.string.meet_add_member_hint)
                .setView(form)
                .setNegativeButton(R.string.cancel, null)
                .setPositiveButton(R.string.ok, (dialog, which) -> {
                    String email = emailField.getText() != null ? emailField.getText().toString().trim() : "";
                    String org = orgField.getText() != null ? orgField.getText().toString().trim() : "";
                    String member = memberField.getText() != null ? memberField.getText().toString().trim() : "";
                    addMemberToMeeting(email, org, member);
                })
                .show();
    }

    private void addMemberToMeeting(String email, String orgExplicit, String memberExplicit) {
        String orgName = "";
        String orgMemberId = "";
        if (!orgExplicit.isEmpty() && !memberExplicit.isEmpty()) {
            orgName = orgExplicit;
            orgMemberId = memberExplicit;
        } else if (!email.isEmpty() && email.contains("@")) {
            BayunEmailOrgExtract.Result extracted = BayunEmailOrgExtract.fromEmail(email);
            orgName = extracted.orgName;
            orgMemberId = extracted.orgMemberId;
        } else if (!email.isEmpty()) {
            orgName = !orgExplicit.isEmpty() ? orgExplicit : resolveSessionOrgName();
            orgMemberId = email.toLowerCase(Locale.US);
        } else if (!memberExplicit.isEmpty()) {
            orgName = !orgExplicit.isEmpty() ? orgExplicit : resolveSessionOrgName();
            orgMemberId = memberExplicit;
        }
        if (orgName.isEmpty() || orgMemberId.isEmpty()) {
            Toast.makeText(this, R.string.meet_add_member_err_empty, Toast.LENGTH_SHORT).show();
            return;
        }
        statusView.setText(R.string.meet_add_member_adding);
        final String finalOrg = orgName;
        final String finalMember = orgMemberId;
        BayunSDK.Companion.getInstance().addMemberToGroup(
                roomId,
                finalOrg,
                finalMember,
                () -> {
                    runOnUiThread(() -> {
                        statusView.setText(R.string.meet_add_member_success);
                        Toast.makeText(this, R.string.meet_add_member_success, Toast.LENGTH_LONG).show();
                    });
                    return kotlin.Unit.INSTANCE;
                },
                error -> {
                    runOnUiThread(() -> {
                        String msg = error != null ? error : "";
                        String lower = msg.toLowerCase(Locale.US);
                        if (lower.contains("already exists")) {
                            msg = getString(R.string.meet_add_member_err_exists);
                        } else if (lower.contains("does not exist") || lower.contains("not found")
                                || lower.contains("employee")) {
                            msg = getString(R.string.meet_add_member_err_not_found);
                        } else if (msg.isEmpty()) {
                            msg = getString(R.string.meet_add_member_err_failed);
                        }
                        statusView.setText(msg);
                        Toast.makeText(this, msg, Toast.LENGTH_LONG).show();
                    });
                    return kotlin.Unit.INSTANCE;
                }
        );
    }

    /** Match web: authenticated join without group membership must not enter the call. */
    private void abortNotGroupMember(String reason) {
        Log.e(TAG, "Abort MeetCall — not a group member / no locking key: " + reason);
        lockingKeySettled = true;
        runOnUiThread(() -> {
            String msg = getString(R.string.meet_err_not_group_member);
            statusView.setText(msg);
            Toast.makeText(this, msg, Toast.LENGTH_LONG).show();
            finish();
        });
    }

    /**
     * Select SFrame key from remote peer auth flag (web encrypts with guest or group key).
     * Authenticated remotes use the group locking key — App Id string may differ; DEK is per group.
     */
    private void applySFrameKeyForRemote(int remotePeerId, boolean remoteAuthenticated) {
        if (webRtc == null) {
            return;
        }
        webRtc.setPeerAuthenticated(remotePeerId, remoteAuthenticated);
        Log.i(TAG, "applySFrameKey peer=" + remotePeerId
                + " remoteAuth=" + remoteAuthenticated
                + " localGuest=" + isGuest
                + " keySettled=" + lockingKeySettled);
        if (isGuest) {
            // Guest keeps GUEST_GROUP_KEY for the whole call.
            // Auth remotes: decrypt fails → mosaic on that peer's tile.
            // Guest remotes: decrypt ok → clear on that peer's tile.
            lockingKeySettled = true;
            webRtc.useGuestSFrameKey();
            return;
        }
        if (remoteAuthenticated) {
            prepareAuthenticatedSFrameKey();
        } else {
            lockingKeySettled = true;
            webRtc.useGuestSFrameKey();
        }
    }

    private final MeetWebRtcClient.IceSender iceSender = (remotePeerId, candidate) -> {
        try {
            if (signaling != null) {
                signaling.sendIce(roomId, candidate.sdpMLineIndex, candidate.sdp);
            }
        } catch (Exception e) {
            Log.e(TAG, "sendIce failed", e);
        }
    };

    /**
     * Same rule as web {@code isAuthenticatedParticipant}: true only for logged-in
     * members that are actually encrypting outbound (never claim auth while clear).
     */
    private boolean mediaAuthFlag() {
        return !isGuest && webRtc != null && webRtc.isOutboundEncryptActive();
    }

    private final MeetWebRtcClient.SdpSender sdpSender = new MeetWebRtcClient.SdpSender() {
        @Override
        public void sendOffer(int remotePeerId, SessionDescription sdp) {
            try {
                if (signaling != null) {
                    boolean auth = mediaAuthFlag();
                    Log.i(TAG, "sendOffer authFlag=" + auth + " encrypt="
                            + (webRtc != null && webRtc.isOutboundEncryptActive()));
                    signaling.sendOffer(roomId, MeetWebRtcClient.sdpToJson(sdp), auth);
                }
            } catch (Exception e) {
                Log.e(TAG, "sendOffer failed", e);
            }
        }

        @Override
        public void sendAnswer(int remotePeerId, SessionDescription sdp) {
            try {
                if (signaling != null) {
                    signaling.sendAnswer(roomId, MeetWebRtcClient.sdpToJson(sdp), remotePeerId);
                }
            } catch (Exception e) {
                Log.e(TAG, "sendAnswer failed", e);
            }
        }
    };

    @Override
    public void onConnected() {
        runOnUiThread(() -> statusView.setText(R.string.meet_status_joining));
        if (signaling != null) {
            signaling.join(roomId);
        }
    }

    @Override
    public void onDisconnected() {
        runOnUiThread(() -> statusView.setText(R.string.meet_status_disconnected));
    }

    @Override
    public void onRoomCreated(String roomId, int participantId) {
        myParticipantId = participantId;
        if (webRtc != null) {
            webRtc.setOutboundSFrameKeyId(participantId);
        }
        runOnUiThread(() -> statusView.setText(R.string.meet_status_waiting_peer));
    }

    @Override
    public void onRoomJoined(String roomId, int participantId) {
        myParticipantId = participantId;
        if (webRtc != null) {
            webRtc.setOutboundSFrameKeyId(participantId);
        }
        runOnUiThread(() -> statusView.setText(R.string.meet_status_calling));
        if (signaling != null) {
            boolean auth = mediaAuthFlag();
            Log.i(TAG, "startCall authFlag=" + auth);
            signaling.startCall(this.roomId, auth);
        }
    }

    @Override
    public void onStartCall(int remotePeerId, boolean remoteIsAuthenticated) {
        runOnUiThread(() -> {
            applySFrameKeyForRemote(remotePeerId, remoteIsAuthenticated);
            statusView.setText(getString(R.string.meet_status_peer, remotePeerId));
            if (webRtc != null) {
                webRtc.createOffer(remotePeerId, iceSender, sdpSender);
            }
        });
    }

    @Override
    public void onOffer(JSONObject sdp, int remotePeerId, boolean remoteIsAuthenticated) {
        runOnUiThread(() -> {
            applySFrameKeyForRemote(remotePeerId, remoteIsAuthenticated);
            statusView.setText(getString(R.string.meet_status_answering, remotePeerId));
            if (webRtc != null) {
                webRtc.handleOffer(remotePeerId, MeetWebRtcClient.sdpFromJson(sdp), iceSender, sdpSender);
            }
        });
    }

    @Override
    public void onAnswer(JSONObject sdp, int remotePeerId, int receiverId) {
        if (myParticipantId != receiverId) {
            return;
        }
        runOnUiThread(() -> {
            statusView.setText(R.string.meet_status_connected);
            if (webRtc != null) {
                webRtc.handleAnswer(remotePeerId, MeetWebRtcClient.sdpFromJson(sdp));
            }
        });
    }

    @Override
    public void onIceCandidate(JSONObject payload, int remotePeerId) {
        try {
            int label = payload.optInt("label", 0);
            String candidate = payload.optString("candidate");
            if (candidate.isEmpty() || webRtc == null) {
                return;
            }
            // Empty sdpMid breaks addIceCandidate on some libwebrtc builds; use m-line id.
            String mid = payload.optString("sdpMid", "");
            if (mid.isEmpty()) {
                mid = String.valueOf(label);
            }
            Log.i(TAG, "remote ICE from peer=" + remotePeerId + " mid=" + mid + " mline=" + label);
            webRtc.addIce(remotePeerId, new IceCandidate(mid, label, candidate));
        } catch (Exception e) {
            Log.e(TAG, "onIceCandidate failed", e);
        }
    }

    @Override
    public void onError(String message) {
        runOnUiThread(() -> {
            statusView.setText(message);
            Toast.makeText(this, message, Toast.LENGTH_LONG).show();
        });
    }

    @Override
    public void onStatus(String status) {
        runOnUiThread(() -> {
            if (status != null && !status.isEmpty()) {
                statusView.setText(status);
            }
        });
    }

    @Override
    public void onFatal(String message) {
        runOnUiThread(() -> {
            Toast.makeText(this, message, Toast.LENGTH_LONG).show();
            finish();
        });
    }

    @Override
    protected void onDestroy() {
        if (signaling != null) {
            signaling.leave(roomId);
            signaling.disconnect();
            signaling = null;
        }
        if (webRtc != null) {
            webRtc.dispose();
            webRtc = null;
        }
        super.onDestroy();
    }
}
