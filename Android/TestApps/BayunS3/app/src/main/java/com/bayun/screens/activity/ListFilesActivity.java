package com.bayun.screens.activity;

import android.app.AlertDialog;
import android.app.Dialog;
import android.content.DialogInterface;
import android.content.ContentResolver;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.provider.OpenableColumns;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;

import androidx.annotation.NonNull;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import androidx.swiperefreshlayout.widget.SwipeRefreshLayout;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import android.os.Message;
import android.text.TextUtils;
import android.util.Log;
import android.view.View;
import android.view.Window;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.widget.ArrayAdapter;
import android.widget.EditText;
import android.widget.RelativeLayout;
import android.widget.Spinner;
import android.widget.TextView;
import android.widget.Toast;

import com.bayun.S3wrapper.SecureAuthentication;
import com.bayun.app.BayunApplication;
import com.bayun.app.NotificationCenter;
import com.bayun.aws.AWSS3Manager;
import com.bayun.screens.adapter.FilesAdapter;
import com.bayun.util.BayunAccountRegistry;
import com.bayun.util.CognitoHelper;
import com.bayun.util.Constants;
import com.bayun.util.FileUtils;
import com.bayun.util.RecyclerItemClickListener;
import com.bayun.util.Utility;
import com.bayun.R;
import com.bayunsystems.bayunsdk.BayunGroupType;
import com.bayunsystems.bayunsdk.BayunSDK;
import com.bayunsystems.bayunsdk.BayunSdkPrefs;
import com.bayunsystems.bayunsdk.admin.BayunAdminActivity;

import java.util.ArrayList;
import java.util.List;
import kotlin.Unit;
import com.bayun.S3wrapper.SecureTransferUtility;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.util.ArrayList;

import static android.Manifest.permission.READ_EXTERNAL_STORAGE;
import static android.Manifest.permission.WRITE_EXTERNAL_STORAGE;
import static com.bayun.aws.AWSS3Manager.getInstance;


public class ListFilesActivity extends AbstractActivity implements NotificationCenter.NotificationCenterDelegate,
        SwipeRefreshLayout.OnRefreshListener {

    private enum MeetShellTab { MEETINGS, FILES }

    private View tabMeetings;
    private View tabFiles;
    private TextView meetTopbarTitle;
    private View meetTopbarAccountButton;
    private TextView meetTopbarAvatar;
    private TextView navMeetings;
    private TextView navFiles;
    private TextView navAdmin;
    private MeetShellTab activeTab = MeetShellTab.MEETINGS;

    private RecyclerView recyclerView;
    private FilesAdapter filesAdapter;
    private SwipeRefreshLayout swipeRefreshLayout;
    private TextView emptyView;
    private static final int PICKFILE_RESULT_CODE = 1;
    private static final int CREATE_FILE_RESULT_CODE = 2;
    private static final int PERMISSION_REQUEST_CODE = 200;
    private RelativeLayout progressBar;
    private File file;
    private String bucketName;
    private boolean isFileLocked = false; // Track if the picked file is already locked
    /** Only open the SAF picker after Upload → Choose From Library, not after launch permission. */
    private boolean pendingOpenFilePickerAfterPermission = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            getWindow().setDecorFitsSystemWindows(true);
        }
        setContentView(R.layout.activity_list_file);
        applyListFilesStatusBarStyle();

        bucketName = BayunApplication.tinyDB.getString(Constants.S3_BUCKET_NAME);
        if (bucketName == null || bucketName.trim().isEmpty()) {
            String co = BayunApplication.tinyDB.getString(Constants.SHARED_PREFERENCES_COMPANY_NAME);
            if (co != null && !co.trim().isEmpty()) {
                bucketName = Utility.s3BucketNameForOrg(co);
                BayunApplication.tinyDB.putString(Constants.S3_BUCKET_NAME, bucketName);
            }
        }
        bucketName = Utility.sanitizeS3BucketName(bucketName == null ? "" : bucketName);

        if (Utility.isNetworkAvailable()) {
            getInstance().createBucketOnS3(bucketName);
        } else {
            Utility.messageAlertForCertainDuration(ListFilesActivity.this, Constants.ERROR_INTERNET_OFFLINE);
        }

        setUpView();
        setupMeetShell();


        // add observer to notify activity
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.AWS_UPLOAD_COMPLETE);
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.S3_BUCKET_ADD_NEW_FILE);
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.AWS_DOWNLOAD_LIST);
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.TRANSFER_FAILED);
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.S3_BUCKET_EXIST);
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.S3_BUCKET_FILE_EXIST);
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.S3_BUCKET_FILE_NOT_EXIST);
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.S3_BUCKET_ERROR);


       /* if (Utility.isNetworkAvailable()) {
            getInstance().createBucketOnS3(bucketName);
        } else {
            Utility.messageAlertForCertainDuration(ListFilesActivity.this, Constants.ERROR_INTERNET_OFFLINE);
        }*/
        recyclerView.addOnItemTouchListener(new RecyclerItemClickListener(this, recyclerView,
                new RecyclerItemClickListener.ClickListener() {
                    @Override
                    public void onItemClick(View view, int position) {
                        if (Utility.isNetworkAvailable()) {
                            if (getInstance().fileList().size() != 0) {
                                String fileName = getInstance().fileList().get(position).getFileName();
                                Intent intent = new Intent(ListFilesActivity.this, ViewFileActivity.class);
                                intent.putExtra(Constants.DOWNLOAD_FILE_NAME, fileName);
                                startActivity(intent);
                            }
                        } else {
                            Utility.messageAlertForCertainDuration(ListFilesActivity.this, Constants.ERROR_INTERNET_OFFLINE);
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
                            Utility.messageAlertForCertainDuration(ListFilesActivity.this, Constants.ERROR_INTERNET_OFFLINE);
                        }
                    }
                }));
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            if (!checkPermission()) {
                ActivityCompat.requestPermissions(this, new String[]{READ_EXTERNAL_STORAGE, WRITE_EXTERNAL_STORAGE}, PERMISSION_REQUEST_CODE);
            }
        }
    }

    /**
     * Light status bar with dark status icons. If we forced light icons (for a teal bar) while the OS
     * kept the bar white (common with target 35 / edge-to-edge), clock and network icons disappear.
     */
    private void applyListFilesStatusBarStyle() {
        Window window = getWindow();
        window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
        window.setStatusBarColor(ContextCompat.getColor(this, R.color.white));
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            WindowInsetsController ic = window.getInsetsController();
            if (ic != null) {
                ic.setSystemBarsAppearance(
                        WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS,
                        WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS);
            }
        } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            View decor = window.getDecorView();
            decor.setSystemUiVisibility(decor.getSystemUiVisibility() | View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
        }
    }

    /**
     * Sets up Views.
     */
    private void setUpView() {
        progressBar = findViewById(R.id.progressBar);
        runOnUiThread(() -> progressBar.setVisibility(View.VISIBLE));
        recyclerView = findViewById(R.id.list_files_recycler_view);
        swipeRefreshLayout = findViewById(R.id.swipeRefreshLayout);
        emptyView = findViewById(R.id.empty_view);
        // Always show Create/Join on Meetings hub (HTML prototype). createMeeting/join still
        // enforce session + group access and surface errors.
        recyclerView.setHasFixedSize(true);
        RecyclerView.LayoutManager layoutManager = new LinearLayoutManager(this);
        recyclerView.setLayoutManager(layoutManager);
        swipeRefreshLayout.setOnRefreshListener(this);
        filesAdapter = new FilesAdapter(getInstance().fileList());
        recyclerView.setAdapter(filesAdapter);
    }

    private void setupMeetShell() {
        tabMeetings = findViewById(R.id.tab_meetings);
        tabFiles = findViewById(R.id.tab_files);
        meetTopbarTitle = findViewById(R.id.meet_topbar_title);
        meetTopbarAccountButton = findViewById(R.id.meet_topbar_account_button);
        meetTopbarAvatar = findViewById(R.id.meet_topbar_avatar);
        navMeetings = findViewById(R.id.meet_nav_meetings);
        navFiles = findViewById(R.id.meet_nav_files);
        navAdmin = findViewById(R.id.meet_nav_admin);
        if (navMeetings != null) {
            navMeetings.setOnClickListener(v -> showMeetTab(MeetShellTab.MEETINGS));
        }
        if (navFiles != null) {
            navFiles.setOnClickListener(v -> showMeetTab(MeetShellTab.FILES));
        }
        // Admin opens Admin Component immediately (no placeholder tab).
        if (navAdmin != null) {
            navAdmin.setOnClickListener(this::adminClick);
        }
        if (meetTopbarAvatar != null) {
            meetTopbarAvatar.setText(userInitials());
        }
        View accountTapTarget =
                meetTopbarAccountButton != null ? meetTopbarAccountButton : meetTopbarAvatar;
        if (accountTapTarget != null) {
            accountTapTarget.setOnClickListener(v -> showAccountSwitcher());
            accountTapTarget.setContentDescription(getString(R.string.meet_accounts_menu));
        }
        BayunAccountRegistry.migrateLegacySingleSessionIfNeeded();
        showMeetTab(MeetShellTab.MEETINGS);
    }

    private void showAccountSwitcher() {
        BayunAccountRegistry.presentSwitcher(
                this,
                () -> {
                    Intent intent = new Intent(ListFilesActivity.this, RegisterActivity.class);
                    intent.putExtra(RegisterActivity.EXTRA_ADD_ACCOUNT, true);
                    startActivity(intent);
                },
                this::logoutAllAccounts,
                account -> {
                    meetTopbarAvatar.setText(userInitials());
                    getInstance().fileList().clear();
                    filesAdapter.notifyDataSetChanged();
                    onRefresh();
                });
    }

    private void logoutAllAccounts() {
        String baseUrl = null;
        try {
            baseUrl = getString(R.string.base_url);
        } catch (Exception ignored) {
        }
        for (BayunAccountRegistry.Account a : BayunAccountRegistry.accounts()) {
            BayunSDK.Companion.getInstance().setSessionId(a.sessionId);
            BayunSDK.Companion.getInstance().clearSessionForLogout(baseUrl);
        }
        BayunAccountRegistry.removeAllAccounts();
        BayunApplication.tinyDB.clear();
        AWSS3Manager.getInstance().resetPoliciesOnDevice();
        if (getInstance().fileList() != null) {
            getInstance().fileList().clear();
        }
        Intent intent = new Intent(ListFilesActivity.this, RegisterActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
        startActivity(intent);
    }

    /** Options → Logout: one account if several signed in; otherwise full logout. */
    private void logoutActiveOrAll() {
        List<BayunAccountRegistry.Account> accounts = BayunAccountRegistry.accounts();
        String baseUrl = null;
        try {
            baseUrl = getString(R.string.base_url);
        } catch (Exception ignored) {
        }
        if (accounts.size() <= 1) {
            logoutAllAccounts();
            return;
        }
        String sid = BayunAccountRegistry.activeSessionId();
        if (!TextUtils.isEmpty(sid)) {
            BayunSDK.Companion.getInstance().setSessionId(sid);
            BayunSDK.Companion.getInstance().clearSessionForLogout(baseUrl);
            BayunAccountRegistry.removeAccount(sid);
        }
        if (BayunAccountRegistry.accounts().isEmpty()) {
            logoutAllAccounts();
            return;
        }
        if (meetTopbarAvatar != null) {
            meetTopbarAvatar.setText(userInitials());
        }
        if (getInstance().fileList() != null) {
            getInstance().fileList().clear();
        }
        filesAdapter.notifyDataSetChanged();
        onRefresh();
    }

    private String userInitials() {
        String member = BayunApplication.tinyDB.getString("companyEmployeeId");
        if (member == null || member.trim().isEmpty()) {
            member = BayunSdkPrefs.get(this).getString("orgMemberId", null);
        }
        if (member == null || member.trim().isEmpty()) {
            return "BM";
        }
        member = member.trim();
        String[] parts = member.split("\\s+");
        if (parts.length >= 2 && parts[0].length() > 0 && parts[1].length() > 0) {
            return ("" + parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
        }
        if (member.length() >= 2) {
            return member.substring(0, 2).toUpperCase();
        }
        return member.toUpperCase();
    }

    private void showMeetTab(MeetShellTab tab) {
        showMeetTab(tab, tab == MeetShellTab.FILES);
    }

    private void showMeetTab(MeetShellTab tab, boolean refreshFiles) {
        activeTab = tab;
        if (tabMeetings != null) {
            tabMeetings.setVisibility(tab == MeetShellTab.MEETINGS ? View.VISIBLE : View.GONE);
        }
        if (tabFiles != null) {
            tabFiles.setVisibility(tab == MeetShellTab.FILES ? View.VISIBLE : View.GONE);
        }
        View tabAdmin = findViewById(R.id.tab_admin);
        if (tabAdmin != null) {
            tabAdmin.setVisibility(View.GONE);
        }
        if (meetTopbarTitle != null) {
            meetTopbarTitle.setText(tab == MeetShellTab.FILES
                    ? R.string.meet_tab_files
                    : R.string.meet_tab_meetings);
        }
        styleNavItem(navMeetings, tab == MeetShellTab.MEETINGS);
        styleNavItem(navFiles, tab == MeetShellTab.FILES);
        // Admin is an action, not a selected tab — keep it unhighlighted.
        styleNavItem(navAdmin, false);
        refreshFilesEmptyState();
        if (refreshFiles && tab == MeetShellTab.FILES) {
            getListFromS3Bucket();
        }
    }

    /** "No File Found." only on Files tab — never over Meetings/Chats/Admin. */
    private void refreshFilesEmptyState() {
        if (emptyView == null || recyclerView == null) {
            return;
        }
        boolean onFiles = activeTab == MeetShellTab.FILES;
        boolean listEmpty = getInstance().fileList() == null
                || getInstance().fileList().size() == Constants.LIST_SIZE_EMPTY;
        if (onFiles && listEmpty) {
            recyclerView.setVisibility(View.GONE);
            emptyView.setVisibility(View.VISIBLE);
        } else {
            emptyView.setVisibility(View.GONE);
            if (onFiles) {
                recyclerView.setVisibility(View.VISIBLE);
            }
        }
    }

    private void styleNavItem(TextView item, boolean active) {
        if (item == null) {
            return;
        }
        item.setBackgroundResource(active ? R.drawable.bayun_bottom_nav_item_active : R.drawable.bayun_bottom_nav_item);
        item.setTextColor(ContextCompat.getColor(this, active ? R.color.bayun_teal_dark : R.color.bayun_muted));
    }

    /** Home Create Meeting button. */
    public void createMeetingClick(View view) {
        createMeeting();
    }

    /** Home Join Meeting button. */
    public void joinMeetingClick(View view) {
        promptJoinMeeting();
    }

    /** Top-bar hamburger — same Options menu as the old More button. */
    public void optionsMenuClick(View view) {
        showDialogFilePicker();
    }

    /** Files tab Upload — same flow as Options → Upload. */
    public void uploadFileClick(View view) {
        // Defer one frame in case a previous dialog/tab transition is still settling.
        new Handler(Looper.getMainLooper()).post(this::showDialogUploadFile);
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
        NotificationCenter.getInstance().removeObserver(this, NotificationCenter.S3_BUCKET_ERROR);
    }

    /**
     * Handles Create new file Button Click.
     *
     * @param view : View as a TextView.
     */
    public void createNewFileClick(View view) {
        showDialogFilePicker();
    }

    /**
     * Opens Admin Portal (SDK BayunAdminActivity). Pass app prefs name and optional fallbacks.
     */
    public void adminClick(View view) {
        BayunApplication.ensureNativeSessionIdForAdmin();
        Intent intent = new Intent(this, BayunAdminActivity.class);
        intent.putExtra(BayunAdminActivity.EXTRA_APP_PREFS_NAME, Constants.APP_NAME);
        intent.putExtra(BayunAdminActivity.EXTRA_BASE_URL, getString(R.string.base_url));
        intent.putExtra(BayunAdminActivity.EXTRA_ORG_NAME, getString(R.string.org_name));
        intent.putExtra(BayunAdminActivity.EXTRA_APP_ID, BayunApplication.resolveAppId());
        startActivity(intent);
    }

    /**
     * Show Dialog for file picker.
     */
    public void showDialogFilePicker() {
        List<CharSequence> optionList = new ArrayList<>();
        optionList.add("Upload");
        // AutoApproved members cannot create/join groups until an admin approves them.
        if (BayunSDK.Companion.getInstance().canAccessGroups()) {
            optionList.add("Groups");
            optionList.add(getString(R.string.meet_create_meeting));
            optionList.add(getString(R.string.meet_join_meeting));
        }
        optionList.add("Encryption Policy");
        optionList.add("Key Generation Policy");
        optionList.add("Logout");
        final CharSequence[] sequences = optionList.toArray(new CharSequence[0]);
        AlertDialog.Builder builder = new AlertDialog.Builder(this);
        builder.setTitle("Options");
        builder.setItems(sequences, (dialog, which) -> {
            if (sequences[which].equals("Upload")) {
                // Post so the Options dialog can finish dismissing first (nested AlertDialogs cancel).
                new Handler(Looper.getMainLooper()).post(this::showDialogUploadFile);
            }
            else if (sequences[which].equals("Groups")) {
                Intent intent = new Intent(ListFilesActivity.this, GroupsListActivity.class);
                finish();
                startActivity(intent);
            }
            else if (sequences[which].equals(getString(R.string.meet_create_meeting))) {
                createMeeting();
            }
            else if (sequences[which].equals(getString(R.string.meet_join_meeting))) {
                promptJoinMeeting();
            }
            else if (sequences[which].equals("Logout")) {
                logoutActiveOrAll();
            }
            else if (sequences[which].equals("Encryption Policy")) {
                showDialogEncryptionPolicy();
            }
            else if (sequences[which].equals("Key Generation Policy")) {
                showDialogKeyGenerationPolicy();
            }
        });
        builder.show();
    }

    /**
     * Create a private Bayun group (meeting room) then open WebRTC video call (same as WebRTC createMeeting).
     */
    private void createMeeting() {
        String sessionId = BayunSDK.Companion.getInstance().getSessionId();
        if (sessionId == null || sessionId.trim().isEmpty()) {
            Utility.displayToast(getString(R.string.meet_err_no_session), Toast.LENGTH_LONG);
            return;
        }
        progressBar.setVisibility(View.VISIBLE);
        BayunSDK.Companion.getInstance().createGroup(
                getString(R.string.meet_default_group_name),
                BayunGroupType.Private,
                groupId -> {
                    progressBar.setVisibility(View.GONE);
                    startActivity(MeetCallActivity.authenticated(
                            ListFilesActivity.this, groupId));
                    return kotlin.Unit.INSTANCE;
                },
                error -> {
                    progressBar.setVisibility(View.GONE);
                    handleMeetAuthError(error);
                    return kotlin.Unit.INSTANCE;
                }
        );
    }

    /** Prompt for room id, verify with getGroupById, then open native call. */
    private void promptJoinMeeting() {
        final EditText input = new EditText(this);
        input.setHint(R.string.meet_enter_room_id);
        input.setSingleLine(true);
        AlertDialog.Builder builder = new AlertDialog.Builder(this);
        builder.setTitle(R.string.meet_join_meeting);
        builder.setView(input);
        builder.setPositiveButton(R.string.ok, (dialog, which) -> {
            String roomId = input.getText() != null ? input.getText().toString().trim() : "";
            if (roomId.isEmpty()) {
                Utility.displayToast(getString(R.string.meet_err_room_empty), Toast.LENGTH_SHORT);
                return;
            }
            joinMeeting(roomId);
        });
        builder.setNegativeButton(R.string.cancel, null);
        builder.show();
    }

    private void joinMeeting(String roomId) {
        // Same as web join: getGroupById caches group keys, then open the call.
        // MeetCallActivity also re-fetches before getLockingKey for SFrame.
        String sessionId = BayunSDK.Companion.getInstance().getSessionId();
        if (sessionId == null || sessionId.trim().isEmpty()) {
            Utility.displayToast(getString(R.string.meet_err_no_session), Toast.LENGTH_LONG);
            return;
        }
        BayunApplication.ensureNativeSessionIdForAdmin();
        progressBar.setVisibility(View.VISIBLE);
        BayunSDK.Companion.getInstance().getGroupById(
                roomId,
                details -> {
                    progressBar.setVisibility(View.GONE);
                    startActivity(MeetCallActivity.authenticated(ListFilesActivity.this, roomId));
                    return kotlin.Unit.INSTANCE;
                },
                error -> {
                    progressBar.setVisibility(View.GONE);
                    // Match web join: getGroupById failure (e.g. not a member) must NOT open the call.
                    String msg = error != null ? error : "";
                    if (msg.toUpperCase().contains("BELONG") || msg.toUpperCase().contains("MEMBER")) {
                        msg = getString(R.string.meet_err_not_group_member);
                    } else if (msg.isEmpty()) {
                        msg = getString(R.string.meet_err_not_group_member);
                    } else {
                        msg = getString(R.string.meet_err_group_prefetch, msg);
                    }
                    Utility.displayToast(msg, Toast.LENGTH_LONG);
                    return kotlin.Unit.INSTANCE;
                }
        );
    }

    private void handleMeetAuthError(String error) {
        String msg = error != null ? error : "";
        String lower = msg.toLowerCase();
        if (lower.contains("expired") || lower.contains("401") || lower.contains("unauthorized")
                || lower.contains("authentication") || lower.contains("reauthentication")) {
            Utility.displayToast(getString(R.string.meet_err_session_expired), Toast.LENGTH_LONG);
            Intent intent = new Intent(ListFilesActivity.this, RegisterActivity.class);
            intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
            startActivity(intent);
            return;
        }
        Utility.displayToast(msg.isEmpty() ? getString(R.string.meet_err_no_session) : msg, Toast.LENGTH_LONG);
    }



    /**
     * Shows dialog for upload file options - upload or create a new file
     */
    private void showDialogUploadFile() {
        final CharSequence[] sequences = new CharSequence[]{"Create a New File", "Choose From Library"};
        AlertDialog.Builder builder = new AlertDialog.Builder(this);
        builder.setTitle("Upload a File");
        builder.setItems(sequences, (dialog, which) -> {
            if (sequences[which].equals("Create a New File")) {
                if (Utility.isNetworkAvailable()) {
                    Intent intent = new Intent(ListFilesActivity.this, CreateNewFileActivity.class);
                    startActivityForResult(intent, CREATE_FILE_RESULT_CODE);
                }
                else {
                    Utility.messageAlertForCertainDuration(ListFilesActivity.this, Constants.ERROR_INTERNET_OFFLINE);
                }
            }
            else {
                openFileManager();
            }
        });
        builder.show();
    }

    /**
     * Show dialog box for selecting encryption policy
     */
    private void showDialogEncryptionPolicy() {
        Dialog dialog = new Dialog(this);
        dialog.requestWindowFeature(Window.FEATURE_NO_TITLE);
        dialog.setContentView(R.layout.spinner_dialog_layout);
        ((TextView)dialog.findViewById(R.id.dialog_title)).setText("Set Encryption Policy");
        dialog.findViewById(R.id.dialog_group_name).setVisibility(View.GONE);
        dialog.findViewById(R.id.dialog_employee_id).setVisibility(View.GONE);
        Spinner spinner = (Spinner) dialog.findViewById(R.id.dialog_spinner);
        final ArrayList<String> encryptionPolicies = getPolicies();
        ArrayAdapter<String> dataAdapter = new ArrayAdapter<>(this,
                android.R.layout.simple_spinner_item, encryptionPolicies);
        dataAdapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item);
        spinner.setAdapter(dataAdapter);

        // get stored value to show it selected
        int position = AWSS3Manager.getInstance().getEncryptionPolicyOnDevice();
        spinner.setSelection(position);

        // setting click listeners
        dialog.findViewById(R.id.cancel_action).setOnClickListener(v -> dialog.dismiss());
        dialog.findViewById(R.id.ok_action).setOnClickListener(v -> {
            String selectedValue = spinner.getSelectedItem().toString();
            int selectedValueIndex = encryptionPolicies.indexOf(selectedValue);
            AWSS3Manager.getInstance().setEncryptionPolicyOnDevice(selectedValueIndex);
            dialog.dismiss();
        });
        dialog.show();
    }

    /**
     * Show dialog box for selecting key generation policy.
     */
    private void showDialogKeyGenerationPolicy() {
        Dialog dialog = new Dialog(this);
        dialog.requestWindowFeature(Window.FEATURE_NO_TITLE);
        dialog.setContentView(R.layout.spinner_dialog_layout);
        ((TextView)dialog.findViewById(R.id.dialog_title)).setText("Set Key Generation Policy");
        dialog.findViewById(R.id.dialog_group_name).setVisibility(View.GONE);
        dialog.findViewById(R.id.dialog_employee_id).setVisibility(View.GONE);
        Spinner spinner = (Spinner) dialog.findViewById(R.id.dialog_spinner);
        // set up spinner options
        final ArrayList<String> keyGenerationPolicies = getKeyGenerationPolicies();
        ArrayAdapter<String> dataAdapter = new ArrayAdapter<>(this,
                android.R.layout.simple_spinner_item, keyGenerationPolicies);
        dataAdapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item);
        spinner.setAdapter(dataAdapter);

        // get stored value to show it selected
        int position = AWSS3Manager.getInstance().getKeyGenerationPolicyOnDevice();
        spinner.setSelection(position);

        // setting click listeners
        dialog.findViewById(R.id.cancel_action).setOnClickListener(v -> dialog.dismiss());
        dialog.findViewById(R.id.ok_action).setOnClickListener(v -> {
            String selectedValue = spinner.getSelectedItem().toString();
            int selectedValueIndex = keyGenerationPolicies.indexOf(selectedValue);
            // the policies index are the same as their values in BayunCore. One can also add checks and
            // set the constants from BayunCore.
            AWSS3Manager.getInstance().setKeyGenerationPolicy(selectedValueIndex);
            dialog.dismiss();
        });
        dialog.show();
    }

    /**
     * Sets empty view.
     */
    public void setEmptyView() {
        refreshFilesEmptyState();
    }

    /**
     * Receive notification.
     *
     * @param id   notification id.
     * @param args object arg.
     */
    @Override
    public void didReceivedNotification(int id, Object... args) {
        if (id == NotificationCenter.S3_BUCKET_ADD_NEW_FILE) {
            getListFromS3Bucket();
        } else if (id == NotificationCenter.AWS_DOWNLOAD_LIST) {
            runOnUiThread(() -> {
                dismissDialog();
                setListView();
                swipeRefreshLayout.setEnabled(true);
            });

        } else if (id == NotificationCenter.AWS_UPLOAD_COMPLETE) {
            dismissDialog();
            getListFromS3Bucket();
        } else if (id == NotificationCenter.TRANSFER_FAILED) {
            dismissDialog();
            runOnUiThread(() -> progressBar.setVisibility(View.GONE));
        } else if (id == NotificationCenter.S3_BUCKET_EXIST) {
            getListFromS3Bucket();
            dismissDialog();
        } else if (id == NotificationCenter.S3_BUCKET_FILE_EXIST) {
            dismissDialog();
            Utility.displayToast(Constants.FILE_ALREADY_EXIST, Toast.LENGTH_SHORT);
        }
        else if (id == NotificationCenter.S3_BUCKET_FILE_NOT_EXIST) {
            if (file != null)
                getInstance().uploadFile(file, bucketName);
        } else if (id == NotificationCenter.S3_BUCKET_ERROR) {
            final boolean isNetworkError = args.length > 0 && Boolean.TRUE.equals(args[0]);
            runOnUiThread(() -> {
                progressBar.setVisibility(View.GONE);
                if (isNetworkError) {
                    Utility.messageAlertForCertainDuration(
                            ListFilesActivity.this,
                            getString(R.string.error_aws_unreachable));
                } else {
                    Utility.displayToast(getResources().getString(R.string.s3Error), Toast.LENGTH_SHORT);
                }
                dismissDialog();
                swipeRefreshLayout.setEnabled(true);
            });
        }
    }

    /**
     * Gets list of files from s3 bucket server.
     */
    public void getListFromS3Bucket() {

        runOnUiThread(() -> {
            if (Utility.isNetworkAvailable()) {
                progressBar.setVisibility(View.VISIBLE);
                getInstance().getListOfObjects(bucketName);
            } else {
                Utility.messageAlertForCertainDuration(ListFilesActivity.this, Constants.ERROR_INTERNET_OFFLINE);
            }

        });
    }

    /**
     * Refresh List view on pull down.
     */
    @Override
    public void onRefresh() {
        getListFromS3Bucket();
        swipeRefreshLayout.setRefreshing(false);
    }

    /**
     * Sets adapter data in recycler view.
     */
    public void setListView() {
        runOnUiThread(() -> {
            if (filesAdapter != null) {
                filesAdapter.notifyDataSetChanged();
            }
            // After create/upload, show Files tab with the updated list (no re-fetch loop).
            if (activeTab != MeetShellTab.FILES) {
                showMeetTab(MeetShellTab.FILES, false);
            } else {
                refreshFilesEmptyState();
            }
            if (progressBar != null) {
                progressBar.setVisibility(View.GONE);
            }
        });
    }

    /**
     * open file manager.
     * Uses Storage Access Framework ({@link Intent#ACTION_GET_CONTENT}) — no READ/WRITE_EXTERNAL_STORAGE
     * needed on modern Android.
     */
    public void openFileManager() {
        if (!Utility.isNetworkAvailable()) {
            Utility.messageAlertForCertainDuration(ListFilesActivity.this, Constants.ERROR_INTERNET_OFFLINE);
            return;
        }
        launchSafFilePicker();
    }

    private void launchSafFilePicker() {
        Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("*/*");
        try {
            startActivityForResult(Intent.createChooser(intent, getString(R.string.meet_upload)), PICKFILE_RESULT_CODE);
        } catch (Exception e) {
            Utility.displayToast("Unable to open file picker", Toast.LENGTH_LONG);
        }
    }

    /**
     * Show file progress.
     */
    /*public void showProgress(int progress) {
        runOnUiThread(() -> );
        if (fileProgressDialog != null) {
            fileProgressDialog.setProgress(progress);
        }
    }*/

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        switch (requestCode) {
            case PICKFILE_RESULT_CODE:
                if (resultCode == RESULT_OK) {
                    if (data != null) {
                        // Get the URI of the selected file
                        final Uri uri = data.getData();
                        if (uri != null) {
                            runOnUiThread(() -> progressBar.setVisibility(View.VISIBLE));
                            // Use ContentResolver to read the file (works with scoped storage on Android 10+)
                            copyFileFromUri(uri);
                        }
                    }
                }
                break;
            case CREATE_FILE_RESULT_CODE:
                // Return from Create New File — show Files and re-list (S3 may lag briefly after upload).
                showMeetTab(MeetShellTab.FILES, false);
                new Handler(Looper.getMainLooper()).postDelayed(() -> getListFromS3Bucket(), 700);
                break;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    /**
     * Copy file from URI into bayun directory using ContentResolver.
     * This method works with scoped storage on Android 10+ (API 29+).
     *
     * @param uri The URI of the selected file
     */
    private void copyFileFromUri(Uri uri) {
        InputStream in = null;
        FileOutputStream outputStream = null;
        
        try {
            ContentResolver contentResolver = getContentResolver();
            
            // Get the file name from the URI
            String fileName = getFileNameFromUri(uri);
            if (fileName == null || fileName.isEmpty()) {
                fileName = "file_" + System.currentTimeMillis();
            }
            
            // Create destination file in app's external files directory
            file = new File(getExternalFilesDir(Environment.DIRECTORY_PICTURES), fileName);
            
            // Open input stream from URI using ContentResolver
            in = contentResolver.openInputStream(uri);
            if (in == null) {
                runOnUiThread(() -> {
                    progressBar.setVisibility(View.GONE);
                    Toast.makeText(this, "Failed to open file", Toast.LENGTH_SHORT).show();
                });
                return;
            }
            
            // Copy file content
            outputStream = new FileOutputStream(file);
            byte[] buffer = new byte[1024];
            int read;
            while ((read = in.read(buffer)) != -1) {
                outputStream.write(buffer, 0, read);
            }
            
            // Detect if the file is already locked (similar to Android SDK test app)
            detectAndSetFileType(file);
            
            getInstance().Exists(file.getName(), bucketName);
            
        } catch (Exception e) {
            e.printStackTrace();
            runOnUiThread(() -> {
                progressBar.setVisibility(View.GONE);
                Toast.makeText(this, "Error copying file: " + e.getMessage(), Toast.LENGTH_SHORT).show();
            });
        } finally {
            try {
                if (in != null) {
                    in.close();
                }
                if (outputStream != null) {
                    outputStream.close();
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
    }
    
    /**
     * Get file name from URI using ContentResolver.
     *
     * @param uri The URI of the file
     * @return The file name, or null if not found
     */
    private String getFileNameFromUri(Uri uri) {
        String fileName = null;
        ContentResolver contentResolver = getContentResolver();
        
        // Try to get file name from ContentResolver
        Cursor cursor = contentResolver.query(uri, null, null, null, null);
        if (cursor != null && cursor.moveToFirst()) {
            int nameIndex = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME);
            if (nameIndex != -1) {
                fileName = cursor.getString(nameIndex);
            }
            cursor.close();
        }
        
        // Fallback: try to get from URI path
        if (fileName == null || fileName.isEmpty()) {
            String path = uri.getPath();
            if (path != null) {
                int lastSlash = path.lastIndexOf('/');
                if (lastSlash != -1 && lastSlash < path.length() - 1) {
                    fileName = path.substring(lastSlash + 1);
                }
            }
        }
        
        return fileName;
    }
    
    /**
     * Copy file into bayun directory (legacy method for file paths).
     * Kept for backward compatibility but may not work on Android 10+.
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
            
            // Detect if the file is already locked (similar to Android SDK test app)
            detectAndSetFileType(file);
            
            getInstance().Exists(file.getName(), bucketName);

        } catch (Exception e) {
            e.printStackTrace();
        }

    }
    
    /**
     * Detects if a file is already locked by attempting a test unlock on a temporary copy.
     * This is similar to the detection logic in the Android SDK test app.
     *
     * @param file The file to check
     */
    private void detectAndSetFileType(File file) {
        if (file == null || !file.exists()) {
            isFileLocked = false;
            return;
        }
        
        try {
            // Read file data to check if it's encrypted
            byte[] fileData = new byte[(int) file.length()];
            FileInputStream fis = new FileInputStream(file);
            fis.read(fileData);
            fis.close();
            
            if (fileData.length == 0) {
                // Empty file - treat as regular file
                isFileLocked = false;
                return;
            }
            
            // Check if file appears to be encrypted (locked)
            // Locked files typically contain binary data (null bytes)
            boolean containsNullBytes = false;
            for (int i = 0; i < Math.min(100, fileData.length); i++) {
                if (fileData[i] == 0) {
                    containsNullBytes = true;
                    break;
                }
            }
            
            // Heuristic: If file has null bytes and reasonable size, it might be locked
            boolean appearsLocked = containsNullBytes && fileData.length > 10;
            
            // Most reliable method: Try a test unlock if we have a session
            String sessionId = BayunSDK.Companion.getInstance().getSessionId();
            if (sessionId != null && !sessionId.isEmpty()) {
                // Create a temporary copy for test unlock
                File tempFile = new File(getCacheDir(), "test_unlock_" + System.currentTimeMillis() + "_" + file.getName());
                try {
                    // Copy file to temp location
                    FileInputStream tempIn = new FileInputStream(file);
                    FileOutputStream tempOut = new FileOutputStream(tempFile);
                    byte[] tempBuffer = new byte[1024];
                    int tempRead;
                    while ((tempRead = tempIn.read(tempBuffer)) != -1) {
                        tempOut.write(tempBuffer, 0, tempRead);
                    }
                    tempIn.close();
                    tempOut.close();
                    
                    // Try to unlock the temp file using new SDK API
                    BayunSDK.Companion.getInstance().unlockFile(
                            tempFile.getAbsolutePath(),
                            unlockedPath -> {
                                // If unlock succeeds, the file was locked
                                isFileLocked = true;
                                // Mark file as locked in SecureTransferUtility to skip re-locking during upload
                                SecureTransferUtility.markFileAsLocked(file.getAbsolutePath());
                                final File tempFileFinal = tempFile;
                                final File fileFinal = file;
                                runOnUiThread(() -> {
                                    Log.d("ListFilesActivity", "File detected as LOCKED: " + fileFinal.getName());
                                    Toast.makeText(ListFilesActivity.this, "File is already locked", Toast.LENGTH_SHORT).show();
                                });
                                // Clean up temp file
                                if (tempFileFinal.exists()) {
                                    tempFileFinal.delete();
                                }
                                return Unit.INSTANCE;
                            },
                            error -> {
                                // If unlock fails, the file is not locked (or unlock failed for other reasons)
                                isFileLocked = false;
                                final File fileFinal = file;
                                final File tempFileFinal = tempFile;
                                runOnUiThread(() -> {
                                    Log.d("ListFilesActivity", "File detected as UNLOCKED: " + fileFinal.getName());
                                });
                                // Clean up temp file
                                if (tempFileFinal.exists()) {
                                    tempFileFinal.delete();
                                }
                                return Unit.INSTANCE;
                            }
                    );
                    
                } catch (Exception e) {
                    Log.e("ListFilesActivity", "Error during file detection: " + e.getMessage(), e);
                    // Fall back to heuristic
                    isFileLocked = appearsLocked;
                    // Clean up temp file
                    if (tempFile.exists()) {
                        tempFile.delete();
                    }
                }
            } else {
                // No active session - use heuristic
                isFileLocked = appearsLocked;
                if (isFileLocked) {
                    Log.d("ListFilesActivity", "File appears locked (heuristic, no session): " + file.getName());
                }
            }
        } catch (Exception e) {
            Log.e("ListFilesActivity", "Error reading file for detection: " + e.getMessage(), e);
            isFileLocked = false;
        }
    }

    /**
     * Dismiss dialog.
     */
    public void dismissDialog() {
        runOnUiThread(() -> progressBar.setVisibility(View.GONE));
    }

   /* @Override
    public void onItemClick(View childView, int position) {
        if (Utility.isNetworkAvailable()) {
            if (getInstance().fileList().size() != 0) {
                String fileName = getInstance().fileList().get(position).getFileName();
                Intent intent = new Intent(ListFilesActivity.this, ViewFileActivity.class);
                intent.putExtra(Constants.DOWNLOAD_FILE_NAME, fileName);
                startActivity(intent);
            }
        } else {
            Utility.messageAlertForCertainDuration(ListFilesActivity.this, Constants.ERROR_INTERNET_OFFLINE);
        }
    }

    @Override
    public void onItemLongPress(View childView, int position) {
        if (Utility.isNetworkAvailable()) {
            // Check if session exists (equivalent to isEmployeeActive)
            String sessionId = BayunSDK.Companion.getInstance().getSessionId();
            if (sessionId != null && !sessionId.isEmpty()) {
                deleteListItemDialog(position);
            else {
                Utility.displayToast(Constants.ERROR_USER_INACTIVE, Toast.LENGTH_LONG);
            }
        } else {
            Utility.messageAlertForCertainDuration(ListFilesActivity.this, Constants.ERROR_INTERNET_OFFLINE);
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
        Utility.decisionAlert(ListFilesActivity.this, getString(R.string.dialog_delete_title), message,
                getString(R.string.yes), getString(R.string.no), (dialog, which) -> {
                    getInstance().deleteFileFromS3(getInstance().fileList().get(position).getFileName(),
                            bucketName);
                    getInstance().fileList().remove(position);
                    filesAdapter.notifyItemRemoved(position);
                    dialog.cancel();
                },
                (dialog, which) -> dialog.cancel());
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String permissions[], int[] grantResults) {
        switch (requestCode) {
            case PERMISSION_REQUEST_CODE: {
                // App-start permission must not open the picker. Only Upload sets this flag.
                if (pendingOpenFilePickerAfterPermission) {
                    pendingOpenFilePickerAfterPermission = false;
                    launchSafFilePicker();
                    break;
                }
                if (grantResults.length > 0) {
                    boolean permissionAccepted = grantResults[0] == PackageManager.PERMISSION_GRANTED;
                    if (!permissionAccepted && Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                        if (shouldShowRequestPermissionRationale(READ_EXTERNAL_STORAGE)) {
                            showMessageOKCancel("You need this permissions to access the File Storage.",
                                    (dialog, which) -> {
                                        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                                            requestPermissions(new String[]{READ_EXTERNAL_STORAGE, WRITE_EXTERNAL_STORAGE},
                                                    PERMISSION_REQUEST_CODE);
                                        }
                                    });
                        }
                    }
                }
                break;
            }
        }
    }

    /**
     * Show dialog with Ok button.
     *
     * @param message       Message for dialog box.
     * @param okListener    Listener for the ok button.
     */
    private void showMessageOKCancel(String message, DialogInterface.OnClickListener okListener) {
        runOnUiThread(() -> new AlertDialog.Builder(ListFilesActivity.this)
                .setMessage(message)
                .setPositiveButton("OK", okListener)
                .setNegativeButton("Cancel", null)
                .create()
                .show());
    }

    /**
     * Check if required permissions are granted.
     *
     * @return  boolean for permissions granted.
     */
    private boolean checkPermission() {
        int result = ContextCompat.checkSelfPermission(getApplicationContext(), READ_EXTERNAL_STORAGE);
        int result1 = ContextCompat.checkSelfPermission(getApplicationContext(), WRITE_EXTERNAL_STORAGE);
        return result == PackageManager.PERMISSION_GRANTED && result1 == PackageManager.PERMISSION_GRANTED;
    }

    /**
     * creates an arraylist of the encryption policies to be shown in "choose encryption policy" dialog
     *
     * @return encryption policies arraylist
     */
    public ArrayList<String> getPolicies() {
        final ArrayList<String> encryptionPolicies = new ArrayList<>();
        // policies index in list is the same as their int value in bayun core.
        encryptionPolicies.add("None");
        encryptionPolicies.add("Default");
        encryptionPolicies.add("Company");
        encryptionPolicies.add("Employee");
        return encryptionPolicies;
    }

    public ArrayList<String> getKeyGenerationPolicies() {
        final ArrayList<String> keyGenerationPolicies = new ArrayList<>();
        // policies index in the list is the same as their int value in bayun core.
        keyGenerationPolicies.add("Default");
        keyGenerationPolicies.add("Static");
        keyGenerationPolicies.add("Envelope encryption");
        keyGenerationPolicies.add("Chain encryption");
        return keyGenerationPolicies;
    }

    // Remove/Add observers when activity changes state.
    @Override
    protected void onResume() {
        super.onResume();
        applyListFilesStatusBarStyle();
        if (meetTopbarAvatar != null) {
            meetTopbarAvatar.setText(userInitials());
        }
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.S3_BUCKET_FILE_EXIST);
        NotificationCenter.getInstance().addObserver(this, NotificationCenter.S3_BUCKET_FILE_NOT_EXIST);
        NotificationCenter.getInstance().removeObserver(this, NotificationCenter.S3_BUCKET_ERROR);
        
        // Refresh file list when activity resumes (e.g., after login)
        // This ensures files are visible after login, similar to iOS viewWillAppear behavior
        if (bucketName != null && !bucketName.isEmpty() && Utility.isNetworkAvailable()) {
            // Add a small delay to ensure authentication is complete before fetching files
            // This is especially important after login
            new android.os.Handler(android.os.Looper.getMainLooper()).postDelayed(new Runnable() {
                @Override
                public void run() {
                    getListFromS3Bucket();
                }
            }, 500); // 500ms delay to ensure session is ready
        }
    }

    @Override
    protected void onStop() {
        super.onStop();
        NotificationCenter.getInstance().removeObserver(this, NotificationCenter.S3_BUCKET_FILE_EXIST);
        NotificationCenter.getInstance().removeObserver(this, NotificationCenter.S3_BUCKET_FILE_NOT_EXIST);
        NotificationCenter.getInstance().removeObserver(this, NotificationCenter.S3_BUCKET_ERROR);
    }

}
