package com.bayun.screens.activity;

import android.app.AlertDialog;
import android.app.Dialog;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.os.Message;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import androidx.appcompat.app.AppCompatActivity;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import androidx.appcompat.widget.Toolbar;
import androidx.swiperefreshlayout.widget.SwipeRefreshLayout;

import android.util.Log;
import android.view.Menu;
import android.view.MenuItem;
import android.view.View;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.Window;
import android.widget.ArrayAdapter;
import android.widget.EditText;
import android.widget.ListView;
import android.widget.RelativeLayout;
import android.widget.TextView;
import android.widget.Toast;

import com.bayun.S3wrapper.SecureTransferUtility;
import com.bayun.app.BayunApplication;
import com.bayun.app.NotificationCenter;
import com.bayun.screens.adapter.FilesAdapter;
import com.bayun.screens.helper.DividerItemDecoration;
import com.bayun.util.BayunEmailOrgExtract;
import com.bayun.util.Constants;
import com.bayun.util.FileUtils;
import com.bayun.util.RecyclerItemClickListener;
import com.bayun.util.Utility;
import com.bayun.stubs.AddMemberErrObject;
// BayunCore removed - using new BayunSDK API
import com.bayunsystems.bayunsdk.BayunSDK;
import com.bayunsystems.bayunsdk.BayunGroupDetails;
import com.bayunsystems.bayunsdk.BayunGroupParticipant;
import com.bayun.R;
import com.bayun.stubs.GroupMember;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

import static android.Manifest.permission.READ_EXTERNAL_STORAGE;
import static android.Manifest.permission.WRITE_EXTERNAL_STORAGE;
import static com.bayun.aws.AWSS3Manager.getInstance;

/**
 * Activity to show a group's files, and provide with group options.
 *
 * Created by Akriti on 8/22/2017.
 */

public class ViewGroupActivity extends AppCompatActivity implements SwipeRefreshLayout.OnRefreshListener,
        NotificationCenter.NotificationCenterDelegate {

    private String  groupName;
    private String groupId;
    private RecyclerView recyclerView;
    private TextView emptyView;
    private RelativeLayout progressBar;
    private FilesAdapter filesAdapter;
    private SwipeRefreshLayout swipeRefreshLayout;
    private static final int PERMISSION_REQUEST_CODE = 200;
    private static final int PICK_FILE_RESULT_CODE = 1;
    private File file;
    private String bucketName;

    //callback for add member to group api call
    private Handler.Callback addGroupMemberSuccessCallback = new Handler.Callback() {
        @Override
        public boolean handleMessage(Message message) {
            runOnUiThread(() -> Utility.hideLoadingOverlay(progressBar));
            Utility.displayToast("Member Added.", Toast.LENGTH_LONG);

            return false;
        }


    };

    //callback for removing a member from group api call
    private Handler.Callback removeMemberSuccessCallback = new Handler.Callback() {
        @Override
        public boolean handleMessage(Message message) {
            runOnUiThread(() -> {
                Utility.hideLoadingOverlay(progressBar);
                android.util.Log.i("BayunS3-GroupOptions", "removeMemberFromGroup:success");
                Utility.messageAlertForCertainDuration(ViewGroupActivity.this, "Member Removed.");
            });

            return false;
        }
    };

    //callback for leaving a group api call
    private Handler.Callback leaveGroupSuccessCallback = new Handler.Callback() {
        @Override
        public boolean handleMessage(Message message) {
            runOnUiThread(() -> Utility.hideLoadingOverlay(progressBar));
            Utility.displayToast("Group Left.", Toast.LENGTH_LONG);
            startActivity(new Intent(ViewGroupActivity.this, GroupsListActivity.class));

            return false;
        }
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_group);
        groupId = SecureTransferUtility.getGroupId();
        bucketName = Utility.sanitizeS3BucketName("bayun-group-" + groupId);

        setUpViews();

        // add observer to notify activity
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.AWS_UPLOAD_COMPLETE);
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.S3_BUCKET_ADD_NEW_FILE);
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.AWS_DOWNLOAD_LIST);
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.TRANSFER_FAILED);
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.S3_BUCKET_EXIST);
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.S3_BUCKET_FILE_EXIST);
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.S3_BUCKET_FILE_NOT_EXIST);

        if (Utility.isNetworkAvailable()) {
            getInstance().createBucketOnS3(bucketName);
        } else {
            Utility.messageAlertForCertainDuration(ViewGroupActivity.this, Constants.ERROR_INTERNET_OFFLINE);
        }

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            if (!checkPermission()) {
                ActivityCompat.requestPermissions(this, new String[]{READ_EXTERNAL_STORAGE, WRITE_EXTERNAL_STORAGE},
                        PERMISSION_REQUEST_CODE);
            }
        }
    }

    /**
     * checks required permissions
     *
     * @return boolean if permissions are granted
     */
    private boolean checkPermission() {
        int result = ContextCompat.checkSelfPermission(getApplicationContext(), READ_EXTERNAL_STORAGE);
        int result1 = ContextCompat.checkSelfPermission(getApplicationContext(), WRITE_EXTERNAL_STORAGE);
        return result == PackageManager.PERMISSION_GRANTED && result1 == PackageManager.PERMISSION_GRANTED;
    }

    /**
     * Remove all observers when activity destroy
     */
    @Override
    protected void onDestroy() {
        super.onDestroy();
        NotificationCenter.getInstance().removeObserver(this, NotificationCenter.S3_BUCKET_EXIST);
        NotificationCenter.getInstance().removeObserver(this, NotificationCenter.TRANSFER_FAILED);
        NotificationCenter.getInstance().removeObserver(this, NotificationCenter.AWS_UPLOAD_COMPLETE);
        NotificationCenter.getInstance().removeObserver(this, NotificationCenter.S3_BUCKET_ADD_NEW_FILE);
        NotificationCenter.getInstance().removeObserver(this, NotificationCenter.AWS_DOWNLOAD_LIST);
        NotificationCenter.getInstance().removeObserver(this, NotificationCenter.S3_BUCKET_FILE_EXIST);
        NotificationCenter.getInstance().removeObserver(this, NotificationCenter.S3_BUCKET_FILE_NOT_EXIST);
    }

    /**
     * sets up views for the activity
     */
    private void setUpViews() {
        progressBar = findViewById(R.id.progressBar);
        Toolbar toolbar = findViewById(R.id.toolbar);
        toolbar.setTitle("");
         groupName = getIntent().getStringExtra(Constants.SHARED_PREFERENCES_GROUP_NAME);
        if (groupName == null || groupName.isEmpty()) {
            groupName = "Untitled";
        }
        ((TextView) toolbar.findViewById(R.id.group_name)).setText(groupName);
        setSupportActionBar(toolbar);
        getSupportActionBar().setDisplayHomeAsUpEnabled(true);
        swipeRefreshLayout = findViewById(R.id.swipeRefreshLayout);
        swipeRefreshLayout.setOnRefreshListener(this);
        emptyView = findViewById(R.id.empty_view);
        filesAdapter = new FilesAdapter(new ArrayList<>());
        recyclerView = findViewById(R.id.files_recycler_view);
        recyclerView.setHasFixedSize(true);
        RecyclerView.LayoutManager layoutManager = new LinearLayoutManager(this);
        recyclerView.setLayoutManager(layoutManager);
        recyclerView.addItemDecoration(new DividerItemDecoration(this));
        recyclerView.addOnItemTouchListener(new RecyclerItemClickListener(this, recyclerView,
                new RecyclerItemClickListener.ClickListener() {
                    @Override
                    public void onItemClick(View view, int position) {
                        if (Utility.isNetworkAvailable()) {
                            if (getInstance().fileList().size() != 0) {
                                String fileName = getInstance().fileList().get(position).getFileName();
                                Intent intent = new Intent(ViewGroupActivity.this, ViewFileActivity.class);
                                intent.putExtra(Constants.DOWNLOAD_FILE_NAME, fileName);
                                intent.putExtra(Constants.GROUP_ID_EXTRA, groupId);
                                startActivity(intent);
                            }
                        } else {
                            Utility.messageAlertForCertainDuration(ViewGroupActivity.this, Constants.ERROR_INTERNET_OFFLINE);
                        }
                    }

                    @Override
                    public void onLongItemClick(View view, int position) {
                        if (Utility.isNetworkAvailable()) {
                            // Check if session exists (equivalent to isEmployeeActive)
                            String sessionId = BayunSDK.Companion.getInstance().getSessionId();
                            if (sessionId != null && !sessionId.isEmpty())
                                deleteListItemDialog(position);
                            else {
                                Utility.displayToast(Constants.ERROR_USER_INACTIVE, Toast.LENGTH_LONG);
                            }
                        } else {
                            Utility.messageAlertForCertainDuration(ViewGroupActivity.this, Constants.ERROR_INTERNET_OFFLINE);
                        }
                    }
                }));
        recyclerView.setAdapter(filesAdapter);
        setListView();
    }

    @Override
    public boolean onCreateOptionsMenu(Menu menu) {
        // Inflate the menu; this adds items to the action bar if it is present.
        getMenuInflater().inflate(R.menu.menu_main, menu);
        menu.findItem(R.id.menu_create_group).setVisible(false);
        menu.findItem(R.id.menu_group_manage).setVisible(true);
        return true;
    }

    @Override
    public boolean onOptionsItemSelected(MenuItem menuItem) {
        if (menuItem.getItemId() == android.R.id.home) {
            onBackPressed();
        }
        else if (menuItem.getItemId() == R.id.menu_group_manage) {
            showGroupOptionsDialog();
        }
        return super.onOptionsItemSelected(menuItem);
    }

    @Override
    public void onBackPressed() {
        super.onBackPressed();
        SecureTransferUtility.setEncryptionPolicyOnDevice(BayunApplication.tinyDB.getInt(
                Constants.SHARED_PREFERENCES_OLD_ENCRYPTION_POLICY_ON_DEVICE, 1));
        Intent intent = new Intent(ViewGroupActivity.this, GroupsListActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
        startActivity(intent);
    }

    /**
     * shows dialog for available group options
     */
    private void showGroupOptionsDialog() {
        // CF-27: participants / member id terminology (not Employee / Group Members).
        final CharSequence sequences[] = new CharSequence[]{"Upload", "Group Participants", "Add Participant",
                "Remove Participant", "Leave Group"};
        AlertDialog.Builder builder = new AlertDialog.Builder(this, AlertDialog.THEME_HOLO_LIGHT);
        builder.setTitle("Options");
        builder.setItems(sequences, (dialog, which) -> {
            if (sequences[which].equals("Upload")) {
                showUploadFileDialog();
            }
            else if (sequences[which].equals("Group Participants")) {
                Intent intent = new Intent(ViewGroupActivity.this, GroupMembersActivity.class);;
                startActivity(intent);
            }
            else if (sequences[which].equals("Add Participant")) {

                showAddMemberDialog();
            }
            else if (sequences[which].equals("Remove Participant")) {
                showRemoveMemberDialog();
            }
            else if (sequences[which].equals("Leave Group")) {
                DialogInterface.OnClickListener positiveCallBack = (dialog1, which1) -> {
                    Utility.showLoadingOverlay(progressBar);
                    BayunSDK.Companion.getInstance().leaveGroup(
                            groupId,
                            () -> {
                                android.util.Log.i("BayunS3-GroupOptions", "leaveGroup:success");
                                leaveGroupSuccessCallback.handleMessage(null);
                                return kotlin.Unit.INSTANCE;
                            },
                            error -> {
                                runOnUiThread(() -> {
                                    Utility.hideLoadingOverlay(progressBar);
                                    String msg = error != null && !error.isEmpty() ? error : "Failed to leave group";
                                    android.util.Log.i("BayunS3-GroupOptions", "leaveGroup:error:" + msg);
                                    Utility.messageAlertForCertainDuration(ViewGroupActivity.this, msg);
                                });
                                return kotlin.Unit.INSTANCE;
                            }
                    );
                };
                Utility.decisionAlert(this, null, "Are you sure you want to leave the group?", "Yes",
                        "Cancel", positiveCallBack, null);
            }
        });
        builder.show();
    }

    /**
     * Org name for group member actions. Prefer C++ session storage over TinyDB, which can remain the
     * default {@link Constants#COMPANY_NAME} ("Bayun") on remember-me login.
     */
    private String resolveSessionOrgName() {
        BayunSDK sdk = BayunSDK.Companion.getInstance();
        String sessionId = sdk.getSessionId();
        if (sessionId != null && !sessionId.isEmpty()) {
            String fromSdk = sdk.getValueFromStorage("orgName", sessionId);
            if (fromSdk != null && !fromSdk.trim().isEmpty()) {
                return fromSdk.trim();
            }
        }
        String fromPrefs = BayunApplication.tinyDB.getString(Constants.SHARED_PREFERENCES_COMPANY_NAME);
        if (fromPrefs != null && !fromPrefs.trim().isEmpty()
                && !Constants.COMPANY_NAME.equalsIgnoreCase(fromPrefs.trim())) {
            return fromPrefs.trim();
        }
        return fromPrefs != null ? fromPrefs.trim() : "";
    }

    /**
     * Resolves org + member id for add/remove. Email-shaped ids carry their own org domain; plain ids
     * use the current session org.
     */
    private String[] resolveMemberCredentials(String rawMemberInput, String selectedOrgName) {
        String trimmed = rawMemberInput != null ? rawMemberInput.trim() : "";
        if (trimmed.isEmpty()) {
            return new String[] { "", "" };
        }
        if (trimmed.contains("@")) {
            BayunEmailOrgExtract.Result extracted = BayunEmailOrgExtract.fromEmail(trimmed);
            return new String[] { extracted.orgName, extracted.orgMemberId };
        }
        String orgName = selectedOrgName != null && !selectedOrgName.trim().isEmpty()
                ? selectedOrgName.trim()
                : resolveSessionOrgName();
        return new String[] {
                orgName.toLowerCase(Locale.US),
                trimmed.toLowerCase(Locale.US),
        };
    }

    /**
     * Searchable member picker dialog (Admin-style). For add: org members not already in group.
     * For remove: current group participants. Manual ID entry still works via search field.
     */
    private interface MemberPickerSelectionListener {
        void onMemberSelected(String orgName, String orgMemberId);
    }

    private static final class MemberPickerItem {
        final String orgName;
        final String orgMemberId;
        final String displayLabel;

        MemberPickerItem(String orgName, String orgMemberId, String displayLabel) {
            this.orgName = orgName;
            this.orgMemberId = orgMemberId;
            this.displayLabel = displayLabel;
        }

        @Override
        public String toString() {
            return displayLabel;
        }
    }

    private void showMemberPickerDialog(String title, boolean forRemove, MemberPickerSelectionListener listener) {
        Dialog dialog = new Dialog(this);
        dialog.requestWindowFeature(Window.FEATURE_NO_TITLE);
        dialog.setContentView(R.layout.member_picker_dialog_layout);

        String orgName = resolveSessionOrgName();
        ((TextView) dialog.findViewById(R.id.dialog_title)).setText(title);
        EditText orgField = dialog.findViewById(R.id.dialog_group_name);
        orgField.setText(orgName);
        EditText searchField = dialog.findViewById(R.id.dialog_employee_id);
        searchField.setHint(forRemove ? "Search participant by Member Id" : "Search by Member Id or email");
        TextView listStatus = dialog.findViewById(R.id.dialog_member_list_status);
        ListView memberList = dialog.findViewById(R.id.dialog_member_list);

        List<MemberPickerItem> allItems = new ArrayList<>();
        List<MemberPickerItem> filteredItems = new ArrayList<>();
        ArrayAdapter<MemberPickerItem> adapter = new ArrayAdapter<>(
                this,
                android.R.layout.simple_list_item_1,
                filteredItems
        );
        memberList.setAdapter(adapter);

        Runnable refreshFilteredList = () -> {
            String query = searchField.getText().toString().trim().toLowerCase(Locale.US);
            filteredItems.clear();
            int limit = query.isEmpty() ? 8 : 20;
            for (MemberPickerItem item : allItems) {
                if (query.isEmpty()
                        || item.orgMemberId.toLowerCase(Locale.US).contains(query)
                        || item.displayLabel.toLowerCase(Locale.US).contains(query)) {
                    filteredItems.add(item);
                    if (filteredItems.size() >= limit) {
                        break;
                    }
                }
            }
            adapter.notifyDataSetChanged();
            if (allItems.isEmpty()) {
                listStatus.setVisibility(View.VISIBLE);
            } else if (filteredItems.isEmpty()) {
                listStatus.setText("No matching members");
                listStatus.setVisibility(View.VISIBLE);
            } else {
                listStatus.setVisibility(View.GONE);
            }
        };

        searchField.addTextChangedListener(new TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int start, int count, int after) { }
            @Override public void onTextChanged(CharSequence s, int start, int before, int count) {
                refreshFilteredList.run();
            }
            @Override public void afterTextChanged(Editable s) { }
        });

        memberList.setOnItemClickListener((parent, view, position, id) -> {
            MemberPickerItem item = filteredItems.get(position);
            searchField.setText(item.orgMemberId);
            orgField.setText(item.orgName);
            listStatus.setVisibility(View.GONE);
        });

        listStatus.setVisibility(View.VISIBLE);
        listStatus.setText("Loading members...");

        if (forRemove) {
            BayunSDK.Companion.getInstance().getGroupById(
                    groupId,
                    details -> {
                        allItems.clear();
                        if (details != null && details.getGroupParticipants() != null) {
                            for (BayunGroupParticipant participant : details.getGroupParticipants()) {
                                String memberOrg = participant.getOrgName() != null
                                        ? participant.getOrgName().trim()
                                        : orgName;
                                String memberId = participant.getOrgMemberId() != null
                                        ? participant.getOrgMemberId().trim()
                                        : "";
                                if (!memberId.isEmpty()) {
                                    allItems.add(new MemberPickerItem(
                                            memberOrg,
                                            memberId,
                                            memberId
                                    ));
                                }
                            }
                        }
                        runOnUiThread(() -> {
                            if (allItems.isEmpty()) {
                                listStatus.setText("No members in this group");
                            }
                            refreshFilteredList.run();
                        });
                        return kotlin.Unit.INSTANCE;
                    },
                    error -> {
                        runOnUiThread(() -> {
                            listStatus.setText("Could not load group members. Enter member ID manually.");
                            listStatus.setVisibility(View.VISIBLE);
                        });
                        return kotlin.Unit.INSTANCE;
                    }
            );
        } else {
            loadAddMemberCandidates(allItems, orgName, listStatus, refreshFilteredList);
        }

        dialog.findViewById(R.id.cancel_action).setOnClickListener(v -> dialog.dismiss());
        dialog.findViewById(R.id.ok_action).setOnClickListener(v -> {
            String[] credentials = resolveMemberCredentials(
                    searchField.getText().toString(),
                    orgField.getText().toString()
            );
            String companyName = credentials[0];
            String companyEmployeeId = credentials[1];
            if (companyName.isEmpty() || companyEmployeeId.isEmpty()) {
                Utility.displayToast("Please select or enter a member ID.", Toast.LENGTH_LONG);
                return;
            }
            android.util.Log.i(
                    "BayunS3-GroupOptions",
                    "memberPicker:submit org=" + companyName + " member=" + companyEmployeeId
            );
            listener.onMemberSelected(companyName, companyEmployeeId);
            dialog.dismiss();
        });
        dialog.show();
        searchField.requestFocus();
    }

    private static final class OrgMemberCandidate {
        final String orgMemberId;
        final String linkedUserId;

        OrgMemberCandidate(String orgMemberId, String linkedUserId) {
            this.orgMemberId = orgMemberId;
            this.linkedUserId = linkedUserId;
        }
    }

    private void loadAddMemberCandidates(
            List<MemberPickerItem> allItems,
            String orgName,
            TextView listStatus,
            Runnable refreshFilteredList
    ) {
        BayunSDK.Companion.getInstance().getGroupById(
                groupId,
                details -> {
                    Set<String> existing = new HashSet<>();
                    if (details != null && details.getGroupParticipants() != null) {
                        for (BayunGroupParticipant participant : details.getGroupParticipants()) {
                            String memberId = participant.getOrgMemberId() != null
                                    ? participant.getOrgMemberId().trim().toLowerCase(Locale.US)
                                    : "";
                            String memberOrg = participant.getOrgName() != null
                                    ? participant.getOrgName().trim().toLowerCase(Locale.US)
                                    : "";
                            existing.add(memberOrg + "|" + memberId);
                        }
                    }
                    fetchOrgMembersFromLms(existing, orgName, allItems, listStatus, refreshFilteredList);
                    return kotlin.Unit.INSTANCE;
                },
                error -> {
                    fetchOrgMembersFromLms(new HashSet<>(), orgName, allItems, listStatus, refreshFilteredList);
                    return kotlin.Unit.INSTANCE;
                }
        );
    }

    private void fetchOrgMembersFromLms(
            Set<String> existingInGroup,
            String defaultOrgName,
            List<MemberPickerItem> allItems,
            TextView listStatus,
            Runnable refreshFilteredList
    ) {
        new Thread(() -> {
            try {
                List<OrgMemberCandidate> members = fetchOrgMembersSync();
                runOnUiThread(() -> {
                    allItems.clear();
                    for (OrgMemberCandidate member : members) {
                        String memberId = member.orgMemberId != null ? member.orgMemberId.trim() : "";
                        if (memberId.isEmpty()) {
                            continue;
                        }
                        String memberOrg = defaultOrgName != null ? defaultOrgName.trim() : "";
                        String key = memberOrg.toLowerCase(Locale.US) + "|" + memberId.toLowerCase(Locale.US);
                        if (existingInGroup.contains(key)) {
                            continue;
                        }
                        String label = memberId;
                        if (member.linkedUserId != null && !member.linkedUserId.isEmpty()
                                && !member.linkedUserId.equalsIgnoreCase(memberId)) {
                            label = memberId + " (" + member.linkedUserId + ")";
                        }
                        allItems.add(new MemberPickerItem(memberOrg, memberId, label));
                    }
                    if (allItems.isEmpty()) {
                        listStatus.setText("No members available to add. Enter member ID manually.");
                        listStatus.setVisibility(View.VISIBLE);
                    }
                    refreshFilteredList.run();
                });
            } catch (Exception e) {
                runOnUiThread(() -> {
                    listStatus.setText("Member list unavailable. Enter member ID manually.");
                    listStatus.setVisibility(View.VISIBLE);
                    android.util.Log.i("BayunS3-GroupOptions", "fetchOrgMembers:error:" + e.getMessage());
                });
            }
        }).start();
    }

    private List<OrgMemberCandidate> fetchOrgMembersSync() throws Exception {
        BayunSDK sdk = BayunSDK.Companion.getInstance();
        String base = sdk.getBaseURL();
        if (base == null || base.trim().isEmpty()) {
            throw new IllegalStateException("Base URL not configured");
        }
        String authToken = sdk.getLMSAuthToken();
        if (authToken == null || authToken.trim().isEmpty()) {
            throw new IllegalStateException("Not authenticated");
        }
        String normalizedBase = base.trim();
        if (normalizedBase.endsWith("/")) {
            normalizedBase = normalizedBase.substring(0, normalizedBase.length() - 1);
        }
        URL url = new URL(normalizedBase + "/lms/admin/getAllMembers");
        HttpURLConnection conn = (HttpURLConnection) url.openConnection();
        conn.setRequestMethod("GET");
        conn.setConnectTimeout(30_000);
        conn.setReadTimeout(30_000);
        conn.setRequestProperty("Cookie", "auth_token=" + authToken);
        String appId = sdk.getAppId();
        if (appId != null && !appId.trim().isEmpty()) {
            conn.setRequestProperty("application_id", appId);
        }
        int code = conn.getResponseCode();
        java.io.InputStream stream = code >= 200 && code < 300 ? conn.getInputStream() : conn.getErrorStream();
        StringBuilder body = new StringBuilder();
        if (stream != null) {
            try (BufferedReader reader = new BufferedReader(new InputStreamReader(stream))) {
                String line;
                while ((line = reader.readLine()) != null) {
                    body.append(line);
                }
            }
        }
        conn.disconnect();
        if (code < 200 || code >= 300) {
            throw new IllegalStateException("HTTP " + code);
        }
        List<OrgMemberCandidate> members = new ArrayList<>();
        JSONArray arr = new JSONArray(body.toString());
        for (int i = 0; i < arr.length(); i++) {
            JSONObject obj = arr.optJSONObject(i);
            if (obj == null) {
                continue;
            }
            String orgMemberId = obj.optString("orgMemberId", "").trim();
            if (orgMemberId.isEmpty()) {
                continue;
            }
            members.add(new OrgMemberCandidate(orgMemberId, obj.optString("linkedUserId", "")));
        }
        return members;
    }

    /**
     * shows dialog to add a member to group
     */
    private void showAddMemberDialog() {
        showMemberPickerDialog("Add Participant", false, (companyName, companyEmployeeId) -> {
            Utility.showLoadingOverlay(progressBar);
            submitAddMemberRequest(null, companyName, companyEmployeeId);
        });
    }

    private void submitAddMemberRequest(Dialog dialog, String companyName, String companyEmployeeId) {
        BayunSDK.Companion.getInstance().getGroupById(
                groupId,
                details -> {
                    if (isMemberInGroup(details, companyName, companyEmployeeId)) {
                        runOnUiThread(() -> {
                            Utility.hideLoadingOverlay(progressBar);
                            if (dialog != null) {
                                dialog.dismiss();
                            }
                            Utility.messageAlertForCertainDuration(
                                    ViewGroupActivity.this,
                                    "This member is already in the group. Open Group Members to verify."
                            );
                        });
                        return kotlin.Unit.INSTANCE;
                    }
                    invokeAddMemberToGroup(dialog, companyName, companyEmployeeId);
                    return kotlin.Unit.INSTANCE;
                },
                error -> {
                    // If member list cannot be loaded, still attempt add (server is source of truth).
                    invokeAddMemberToGroup(dialog, companyName, companyEmployeeId);
                    return kotlin.Unit.INSTANCE;
                }
        );
    }

    private boolean isMemberInGroup(BayunGroupDetails details, String companyName, String companyEmployeeId) {
        if (details == null || details.getGroupParticipants() == null) {
            return false;
        }
        for (BayunGroupParticipant participant : details.getGroupParticipants()) {
            String memberId = participant.getOrgMemberId() != null
                    ? participant.getOrgMemberId().trim().toLowerCase(Locale.US)
                    : "";
            String orgName = participant.getOrgName() != null
                    ? participant.getOrgName().trim().toLowerCase(Locale.US)
                    : "";
            if (companyEmployeeId.equals(memberId) && companyName.equals(orgName)) {
                return true;
            }
        }
        return false;
    }

    private void invokeAddMemberToGroup(Dialog dialog, String companyName, String companyEmployeeId) {
        BayunSDK.Companion.getInstance().addMemberToGroup(
                groupId,
                companyName,
                companyEmployeeId,
                () -> {
                    runOnUiThread(() -> {
                        Utility.hideLoadingOverlay(progressBar);
                        if (dialog != null) {
                            dialog.dismiss();
                        }
                        android.util.Log.i("BayunS3-GroupOptions", "addMemberToGroup:success");
                        Utility.messageAlertForCertainDuration(ViewGroupActivity.this, "Member Added.");
                    });
                    return kotlin.Unit.INSTANCE;
                },
                error -> {
                    runOnUiThread(() -> {
                        Utility.hideLoadingOverlay(progressBar);
                        if (dialog != null) {
                            dialog.dismiss();
                        }
                        String msg = error != null && !error.isEmpty() ? error : "Failed to add member";
                        if (msg.toLowerCase(Locale.US).contains("already exists")) {
                            msg = "This member is already in the group. Open Group Members to verify.";
                        }
                        android.util.Log.i("BayunS3-GroupOptions", "addMemberToGroup:error:" + msg);
                        Utility.messageAlertForCertainDuration(ViewGroupActivity.this, msg);
                    });
                    return kotlin.Unit.INSTANCE;
                }
        );
    }


    /**
     * shows dialog to remove a member from the group
     */
    private void showRemoveMemberDialog() {
        showMemberPickerDialog("Remove Participant", true, (companyName, companyEmployeeId) -> {
            Utility.showLoadingOverlay(progressBar);
            GroupMember groupMember = new GroupMember();
            groupMember.companyEmployeeId = companyEmployeeId;
            groupMember.companyName = companyName;
            BayunSDK.Companion.getInstance().removeMemberFromGroup(
                    groupId,
                    groupMember.companyName,
                    groupMember.companyEmployeeId,
                    () -> {
                        removeMemberSuccessCallback.handleMessage(null);
                        runOnUiThread(() -> {
                            android.util.Log.i("BayunS3-GroupOptions", "removeMemberFromGroup:success");
                        });
                        return kotlin.Unit.INSTANCE;
                    },
                    error -> {
                        runOnUiThread(() -> {
                            Utility.hideLoadingOverlay(progressBar);
                            String msg = error != null && !error.isEmpty() ? error : "Failed to remove member";
                            android.util.Log.i("BayunS3-GroupOptions", "removeMemberFromGroup:error:" + msg);
                            Utility.messageAlertForCertainDuration(ViewGroupActivity.this, msg);
                        });
                        return kotlin.Unit.INSTANCE;
                    }
            );
        });
    }

    /**
     * Shows dialog for upload file options - upload or create a new file
     */
    private void showUploadFileDialog() {
        final CharSequence[] sequences = new CharSequence[]{"Create a New File", "Choose From Library"};
        AlertDialog.Builder builder = new AlertDialog.Builder(this, AlertDialog.THEME_HOLO_LIGHT);
        builder.setTitle("Upload a File");
        builder.setItems(sequences, (dialog, which) -> {
            if (sequences[which].equals("Create a New File")) {
                if (Utility.isNetworkAvailable()) {
                    Intent intent = new Intent(ViewGroupActivity.this, CreateNewFileActivity.class);
                    intent.putExtra(Constants.GROUP_ID_EXTRA, groupId);
                    startActivity(intent);
                } else {
                    Utility.messageAlertForCertainDuration(ViewGroupActivity.this, Constants.ERROR_INTERNET_OFFLINE);
                }
            }
            else {
                openFileManager();
            }
        });
        builder.show();
    }

    /**
     * open file manager.
     */
    public void openFileManager() {
        if (Utility.isNetworkAvailable()) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                if (!checkPermission()) {
                    ActivityCompat.requestPermissions(this, new String[]{READ_EXTERNAL_STORAGE, WRITE_EXTERNAL_STORAGE}, PERMISSION_REQUEST_CODE);
                } else {
                    Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                    intent.setType("*/*");
                    startActivityForResult(intent, PICK_FILE_RESULT_CODE);
                }
            } else {
                Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                intent.setType("*/*");
                startActivityForResult(intent, PICK_FILE_RESULT_CODE);
            }
        } else {
            Utility.messageAlertForCertainDuration(ViewGroupActivity.this, Constants.ERROR_INTERNET_OFFLINE);
        }
    }

    @Override
    public void onRefresh() {
        int refreshFlag = 1;
        getListFromS3Bucket();
        swipeRefreshLayout.setRefreshing(false);
    }

    /**
     * Gets list of files from s3 bucket server.
     */
    public void getListFromS3Bucket() {
        runOnUiThread(() -> {
            if (Utility.isNetworkAvailable()) {
                Utility.showLoadingOverlay(progressBar);
                getInstance().getListOfObjects(bucketName);
            } else {
                Utility.messageAlertForCertainDuration(ViewGroupActivity.this, Constants.ERROR_INTERNET_OFFLINE);
            }

        });
    }

    /**
     * Sets adapter data in recycler view.
     */
    public void setListView() {
        runOnUiThread(() -> {
            recyclerView.setVisibility(View.VISIBLE);
            emptyView.setVisibility(View.GONE);
            filesAdapter.notifyDataSetChanged();
            if (getInstance().fileList().size() == Constants.LIST_SIZE_EMPTY) {
                setEmptyView();
            }
        });
    }

    /**
     * Sets empty view.
     */
    public void setEmptyView() {
        runOnUiThread(() -> {
            recyclerView.setVisibility(View.GONE);
            emptyView.setVisibility(View.VISIBLE);
        });
    }

    /**
     * Receive notification.
     *
     * @param id   notification id.
     * @param args object arg.
     */
    @Override
    public void didReceivedNotification(int id, Object... args) {
        runOnUiThread(() -> handleNotification(id, args));
    }

    private void handleNotification(int id, Object... args) {
        if (id == NotificationCenter.S3_BUCKET_ADD_NEW_FILE) {
            getListFromS3Bucket();
        } else if (id == NotificationCenter.AWS_DOWNLOAD_LIST) {
            dismissDialog();
            setListView();
            swipeRefreshLayout.setEnabled(true);
        } else if (id == NotificationCenter.AWS_UPLOAD_COMPLETE) {
            dismissDialog();
            getListFromS3Bucket();
        } else if (id == NotificationCenter.TRANSFER_FAILED) {
            dismissDialog();
        } else if (id == NotificationCenter.S3_BUCKET_EXIST) {
            getListFromS3Bucket();
        } else if (id == NotificationCenter.S3_BUCKET_FILE_EXIST) {
            dismissDialog();
            Utility.displayToast(Constants.FILE_ALREADY_EXIST, Toast.LENGTH_SHORT);
        } else if (id == NotificationCenter.S3_BUCKET_FILE_NOT_EXIST) {
            if (file != null) {
                getInstance().uploadFile(file, bucketName);
            }
        }
    }

    /**
     * Dismiss dialog.
     */
    public void dismissDialog() {
        runOnUiThread(() -> Utility.hideLoadingOverlay(progressBar));
    }

    /**
     * Click listeners for the recyclerview items.
     *
     * @param childView View of the item that was clicked.
     * @param position  Position of the item that was clicked.
     */
    /*@Override
    public void onItemClick(View childView, int position) {
        if (Utility.isNetworkAvailable()) {
            if (getInstance().fileList().size() != 0) {
                String fileName = getInstance().fileList().get(position).getFileName();
                Intent intent = new Intent(ViewGroupActivity.this, ViewFileActivity.class);
                intent.putExtra(Constants.DOWNLOAD_FILE_NAME, fileName);
                intent.putExtra(Constants.GROUP_ID_EXTRA, groupId);
                startActivity(intent);
            }
        } else {
            Utility.messageAlertForCertainDuration(ViewGroupActivity.this, Constants.ERROR_INTERNET_OFFLINE);
        }
    }

    @Override
    public void onItemLongPress(View childView, int position) {
        if (Utility.isNetworkAvailable()) {
            if (BayunCore.isEmployeeActive())
                deleteListItemDialog(position);
            else {
                Utility.displayToast(Constants.ERROR_USER_INACTIVE, Toast.LENGTH_LONG);
            }
        } else {
            Utility.messageAlertForCertainDuration(ViewGroupActivity.this, Constants.ERROR_INTERNET_OFFLINE);
        }
    }*/

    /**
     * Delete file from S3 Bucket.
     *
     * @param position file index.
     */
    public void deleteListItemDialog(final int position) {
        String fileName = getInstance().fileList().get(position).getFileName();
        String message = "Delete" + " " + fileName + " " + "permanently?";
        Utility.decisionAlert(ViewGroupActivity.this, getString(R.string.dialog_delete_title), message,
            getString(R.string.yes), getString(R.string.no), (dialog, which) -> {
                getInstance().deleteFileFromS3(getInstance().fileList().get(position).getFileName(),
                        bucketName);
                getInstance().fileList().remove(position);
                filesAdapter.notifyItemRemoved(position);
                dialog.cancel();
            }, (dialog, which) -> dialog.cancel());
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        switch (requestCode) {
            case PICK_FILE_RESULT_CODE:
                if (resultCode == RESULT_OK) {
                    if (data != null) {
                        // Get the URI of the selected file
                        final Uri uri = data.getData();
                        try {
                            // Get the file path from the URI
                            final String path = FileUtils.getPath(this, uri);
                            runOnUiThread(() -> Utility.showLoadingOverlay(progressBar));
                            if (!path.isEmpty()) {
                                File file = new File(path);
                                copyFile(path, file.getName());
                            }
                        } catch (Exception e) {
                            Log.d("msg", "file upload - failed");
                        }
                    }
                }
                break;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    /**
     * Copy file into bayun directory.
     *
     * @param inputPath file path.
     * @param fileName  file name.
     */
    private void copyFile(String inputPath, String fileName) {

        InputStream in = null;
        try {
            file = new File(getExternalFilesDir(
                    Environment.DIRECTORY_PICTURES), fileName);
            FileOutputStream outputStream = null;
            try {
                in = new FileInputStream(inputPath);
                outputStream = new FileOutputStream(file.getAbsolutePath());
                byte[] buffer = new byte[1024];
                int read;
                while ((read = in.read(buffer)) != -1) {
                    outputStream.write(buffer, 0, read);
                }
                outputStream.close();
            } catch (Exception e) {
                e.printStackTrace();
            }
            getInstance().Exists(file.getName(), bucketName);

        } catch (Exception e) {
            Log.e("tag", e.getMessage());
        }

    }
}
