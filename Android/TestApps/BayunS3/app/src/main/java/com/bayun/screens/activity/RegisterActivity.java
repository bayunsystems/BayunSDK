package com.bayun.screens.activity;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import androidx.core.content.ContextCompat;

import android.os.Handler;
import android.os.Looper;
import android.os.Message;
import android.text.Editable;
import android.text.TextUtils;
import android.text.TextWatcher;
import android.util.Log;
import android.view.View;
import android.widget.EditText;
import android.widget.ImageButton;
import android.widget.RelativeLayout;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AlertDialog;

import com.amazonaws.mobileconnectors.cognitoidentityprovider.CognitoDevice;
import com.amazonaws.mobileconnectors.cognitoidentityprovider.CognitoUser;
import com.amazonaws.mobileconnectors.cognitoidentityprovider.CognitoUserSession;
import com.amazonaws.mobileconnectors.cognitoidentityprovider.continuations.AuthenticationContinuation;
import com.amazonaws.mobileconnectors.cognitoidentityprovider.continuations.AuthenticationDetails;
import com.amazonaws.mobileconnectors.cognitoidentityprovider.continuations.ChallengeContinuation;
import com.amazonaws.mobileconnectors.cognitoidentityprovider.continuations.MultiFactorAuthenticationContinuation;
import com.amazonaws.mobileconnectors.cognitoidentityprovider.handlers.AuthenticationHandler;
import com.bayun.app.BayunApplication;
import com.bayun.util.BayunAppCredentialsSettings;
import com.bayun.util.BayunEmailOrgExtract;
import com.bayun.util.BayunErrorUserMessages;
import com.bayun.util.CognitoHelper;
import com.bayun.util.Constants;
import com.bayun.util.Function1Helper;
import com.bayun.util.BayunAccountRegistry;
import com.bayun.util.Utility;
import com.bayun.R;
import com.bayunsystems.bayunsdk.BayunSDK;
import com.bayunsystems.bayunsdk.BayunSessionCoordinator;
import com.bayunsystems.bayunsdk.SecurityQuestionAnswer;
import com.bayunsystems.bayunsdk.ui.PassphraseActivity;
import com.bayunsystems.bayunsdk.ui.SecurityQuestionsActivity;

import androidx.appcompat.widget.SwitchCompat;

import java.util.ArrayList;
import java.util.Locale;

public class RegisterActivity extends AbstractActivity {

    public static final String EXTRA_ADD_ACCOUNT = "bayun_add_account";

    private static final int REQUEST_LOGIN_SECURITY = 201;
    private static final int REQUEST_LOGIN_PASSPHRASE = 202;
    private static final String KEY_BAYUN_KEEP_SIGNED_IN = Constants.SHARED_PREFERENCES_KEEP_SIGNED_IN;
    private static final String KEY_BAYUN_BIOMETRIC_LOGIN = Constants.SHARED_PREFERENCES_BIOMETRIC_LOGIN;

    private boolean addingAccountMode;

    // Screen fields
    private EditText editTextOrgName;
    private EditText inEmail;
    private EditText inUsername;
    private EditText inPassword;
    private SwitchCompat switchSetOrg;
    private SwitchCompat switchKeepSignedIn;
    private SwitchCompat switchBiometricLogin;
    private SwitchCompat switchLoginWithPassword;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private Runnable pendingQuestionsNav;
    private ArrayList<SecurityQuestionAnswer> pendingLoginSecurityQuestions;



    // User Details
    private String username;
    private String password;
    private String companyName = Constants.COMPANY_NAME;

    private RelativeLayout progressBar;

    // Handler for authentication with AWS Cognito
    AuthenticationHandler authenticationHandler = new AuthenticationHandler() {
        @Override
        public void onSuccess(CognitoUserSession cognitoUserSession, CognitoDevice device) {
            // Cold-start findCurrent() calls onSuccess(null, null) only to check Bayun flags —
            // do not mark Cognito logged-in without a real session (that falsely triggers biometrics).
            if (cognitoUserSession == null) {
                if (BayunApplication.tinyDB.getString(Constants.SHARED_PREFERENCES_IS_BAYUN_LOGGED_IN)
                        .equalsIgnoreCase(Constants.YES)
                        && !TextUtils.isEmpty(BayunApplication.tinyDB.getString("BayunSessionId"))) {
                    if (switchKeepSignedIn != null) {
                        persistAuthPreferenceSwitches();
                    }
                    goHomeAfterAuth();
                    return;
                }
                runOnUiThread(() -> progressBar.setVisibility(View.GONE));
                return;
            }

            if (!switchLoginWithPassword.isChecked()) {
                CognitoHelper.setCurrSession(cognitoUserSession);
            }

            runOnUiThread(() -> progressBar.setVisibility(View.GONE));

            // if already logged in do not save company name again, as it might overwrite it with the default company name.
            if (!BayunApplication.tinyDB.getString(Constants.SHARED_PREFERENCES_LOGGED_IN).equalsIgnoreCase(Constants.YES)) {
                BayunApplication.tinyDB.putString(Constants.SHARED_PREFERENCES_COMPANY_NAME, companyName);
                BayunApplication.tinyDB.putString(Constants.SHARED_PREFERENCES_LOGGED_IN, Constants.YES);
            }
            if (!TextUtils.isEmpty(username)) {
                BayunApplication.tinyDB.putString("COMPANY_EMPLOYEE_ID", username);
                // So Admin authenticateWithCredentials gets plain id (same keys AdminActivity.getPlainCompanyEmployeeIdForAdminAuth reads).
                BayunApplication.tinyDB.putString("companyEmployeeId", username);
                BayunApplication.tinyDB.putString("Username", username);
            }
            // go forward only if a user has logged into bayun sdk as well.
            // otherwise it may cause issue when a user doesn't cancel the authentication flow, and closes app when
            // passphrase/questions dialog box is showing.
            if (BayunApplication.tinyDB.getString(Constants.SHARED_PREFERENCES_IS_BAYUN_LOGGED_IN).equalsIgnoreCase(Constants.YES)) {
                if (switchKeepSignedIn != null) {
                    persistAuthPreferenceSwitches();
                }
                goHomeAfterAuth();
            }
        }

        @Override
        public void getAuthenticationDetails(AuthenticationContinuation authenticationContinuation, String username) {
            Locale.setDefault(Locale.US);
            getUserAuthentication(authenticationContinuation, username);
        }

        @Override
        public void getMFACode(MultiFactorAuthenticationContinuation multiFactorAuthenticationContinuation) {

        }

        @Override
        public void onFailure(Exception e) {
            runOnUiThread(() -> {
                progressBar.setVisibility(View.GONE);

                String error = CognitoHelper.formatException(e);
                String detail = friendlySignInError(error);

                TextView userMsg = findViewById(R.id.textViewUserIdMessage);
                userMsg.setText(detail);
                inUsername.setBackground(ContextCompat.getDrawable(RegisterActivity.this,
                        R.drawable.text_border_error));

                TextView passwordMsg = findViewById(R.id.textViewUserPasswordMessage);
                passwordMsg.setText("");
                if (inPassword.getVisibility() == View.VISIBLE && isPasscodeError(error)) {
                    passwordMsg.setText(detail);
                    inPassword.setBackground(ContextCompat.getDrawable(RegisterActivity.this,
                            R.drawable.text_border_error));
                    userMsg.setText("");
                }

                Log.e("RegisterActivity", "Login onFailure: " + detail, e);
                // Surface LMS/Bayun errors in an alert (inline text alone is easy to miss).
                showDialogMessage("Sign-in failed", detail, false);
            });
        }

        @Override
        public void authenticationChallenge(ChallengeContinuation continuation) {
            /**
             * For Custom authentication challenge, implement your logic to present challenge to the
             * user and pass the user's responses to the continuation.
             */
        }
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_login);
        progressBar = findViewById(R.id.progressBar);
        BayunAppCredentialsSettings.bindSettingsButton(
                findViewById(R.id.button_bayun_app_settings), this);

        addingAccountMode = getIntent() != null
                && getIntent().getBooleanExtra(EXTRA_ADD_ACCOUNT, false);

        // Initialize
        CognitoHelper.init(getApplicationContext());
        BayunApplication.secureAuthentication.setCompanyName(companyName);

        setUpViews();
        if (addingAccountMode && switchKeepSignedIn != null) {
            switchKeepSignedIn.setChecked(true);
            switchKeepSignedIn.setEnabled(false);
        }
        View registerLink = findViewById(R.id.textViewRegisterBayun);
        if (registerLink != null) {
            registerLink.setVisibility(View.VISIBLE);
            registerLink.setEnabled(true);
            registerLink.setClickable(true);
        }
        // Add-account must not auto-navigate home on an existing session.
        if (addingAccountMode) {
            return;
        }
        // Native init first, then biometric gate (Keep me signed in), then auto-login navigation.
        // Only auto-navigate when this login screen is still in the foreground — if the user
        // already opened Sign Up (CognitoRegisterUserActivity), stay there (do not bounce to login/home).
        BayunApplication.runWhenBayunSdkReady(() ->
                BayunApplication.runKeepMeSignedInGateThen(RegisterActivity.this, () -> {
                    if (isFinishing() || isDestroyed()) {
                        return;
                    }
                    if (!getLifecycle().getCurrentState().isAtLeast(
                            androidx.lifecycle.Lifecycle.State.RESUMED)) {
                        android.util.Log.i("RegisterActivity",
                                "Skip auto-login; login screen not resumed (e.g. registration on top)");
                        return;
                    }
                    findCurrent();
                }));
    }

    /**
     *  Initialize app views.
     */
    private void setUpViews() {
        editTextOrgName = findViewById(R.id.editTextOrgName);
        inEmail = findViewById(R.id.editTextLoginEmail);
        switchSetOrg = findViewById(R.id.switch_set_org);
        switchKeepSignedIn = findViewById(R.id.switch_keep_signed_in);
        switchBiometricLogin = findViewById(R.id.switch_biometric_login);
        switchLoginWithPassword = findViewById(R.id.switch_login_with_password);
        switchLoginWithPassword.setChecked(false);
        boolean keepDefault = BayunApplication.tinyDB.getBoolean(KEY_BAYUN_KEEP_SIGNED_IN, true);
        switchKeepSignedIn.setChecked(keepDefault);
        boolean bioDefault = BayunApplication.tinyDB.getBoolean(KEY_BAYUN_BIOMETRIC_LOGIN, false);
        switchBiometricLogin.setChecked(keepDefault && bioDefault);
        switchBiometricLogin.setEnabled(keepDefault);
        switchKeepSignedIn.setOnCheckedChangeListener((buttonView, isChecked) -> {
            switchBiometricLogin.setEnabled(isChecked);
            if (!isChecked) {
                switchBiometricLogin.setChecked(false);
            }
        });

        inEmail.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {
            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                TextView label = findViewById(R.id.textViewLoginEmailMessage);
                label.setText("");
            }

            @Override
            public void afterTextChanged(Editable s) {
                applyLoginEmailOrgMemberAutofill();
                syncSetOrgToggleEnabled();
            }
        });

        inUsername = findViewById(R.id.editTextUserId);
        inUsername.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {
                if(s.length() == 0) {
                    TextView label = findViewById(R.id.textViewUserIdLabel);
                    label.setText(R.string.Username);
                    inUsername.setBackground(ContextCompat.getDrawable(RegisterActivity.this,
                            R.drawable.text_border_selector));
                }
            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                TextView label = findViewById(R.id.textViewUserIdMessage);
                label.setText("");
            }

            @Override
            public void afterTextChanged(Editable s) {
                if(s.length() == 0) {
                    TextView label = findViewById(R.id.textViewUserIdLabel);
                    label.setText("");
                }
                syncSetOrgToggleEnabled();
            }
        });

        inPassword = (EditText) findViewById(R.id.editTextUserPassword);
        inPassword.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {
                if(s.length() == 0) {
                    TextView label = (TextView) findViewById(R.id.textViewUserPasswordLabel);
                    label.setText(R.string.Password);
                    inPassword.setBackground(ContextCompat.getDrawable(RegisterActivity.this,
                            R.drawable.text_border_selector));
                }
            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                TextView label = findViewById(R.id.textViewUserPasswordMessage);
                label.setText("");
            }

            @Override
            public void afterTextChanged(Editable s) {
                if(s.length() == 0) {
                    TextView label = findViewById(R.id.textViewUserPasswordLabel);
                    label.setText("");
                }
            }
        });

        switchSetOrg.setOnCheckedChangeListener((b, v) -> updateLoginChrome());
        switchLoginWithPassword.setOnCheckedChangeListener((b, v) -> updateLoginChrome());
        updateLoginChrome();
        syncSetOrgToggleEnabled();
    }

    /** True if login id / email is present in either the combined or explicit email field. */
    private boolean hasLoginEmailForSetOrgToggle() {
        String fromUser =
                inUsername != null && inUsername.getText() != null
                        ? inUsername.getText().toString().trim()
                        : "";
        String fromEmail =
                inEmail != null && inEmail.getText() != null
                        ? inEmail.getText().toString().trim()
                        : "";
        return !fromUser.isEmpty() || !fromEmail.isEmpty();
    }

    /** Toggle stays off/disabled until the user has entered a login id or email. */
    private void syncSetOrgToggleEnabled() {
        if (switchSetOrg == null) {
            return;
        }
        boolean hasEmail = hasLoginEmailForSetOrgToggle();
        switchSetOrg.setEnabled(hasEmail);
        TextView setOrgLabel = findViewById(R.id.textView_set_org_label);
        if (setOrgLabel != null) {
            setOrgLabel.setEnabled(hasEmail);
        }
        if (!hasEmail && switchSetOrg.isChecked()) {
            switchSetOrg.setOnCheckedChangeListener(null);
            switchSetOrg.setChecked(false);
            switchSetOrg.setOnCheckedChangeListener((b, v) -> updateLoginChrome());
            updateLoginChrome();
        }
    }

    /**
     * When "Set org name &amp; member ID" is on, derive org and member id fields from the email-style login id
     * (same rules as {@link BayunEmailOrgExtract} / register screen).
     */
    private void applyLoginEmailOrgMemberAutofill() {
        if (!switchSetOrg.isChecked() || inEmail == null) {
            return;
        }
        String em = inEmail.getText() != null ? inEmail.getText().toString().trim() : "";
        if (em.isEmpty()) {
            return;
        }
        BayunEmailOrgExtract.Result r = BayunEmailOrgExtract.fromEmail(em);
        if (r.orgName.isEmpty() || r.orgMemberId.isEmpty()) {
            return;
        }
        editTextOrgName.setText(r.orgName);
        inUsername.setText(r.orgMemberId);
    }

    private void updateLoginChrome() {
        boolean explicit = switchSetOrg.isChecked();
        int extraVisibility = explicit ? View.VISIBLE : View.GONE;
        inEmail.setVisibility(extraVisibility);
        findViewById(R.id.textViewLoginEmailMessage).setVisibility(extraVisibility);
        if (!explicit) {
            // Leaving explicit mode: keep what the user typed as "login id" in the single field.
            String emailField = inEmail.getText() != null ? inEmail.getText().toString().trim() : "";
            if (!emailField.isEmpty()) {
                inUsername.setText(emailField);
            }
            inEmail.setText("");
            ((TextView) findViewById(R.id.textViewLoginEmailMessage)).setText("");
        } else {
            // Entering explicit mode: the combined field held "Login Id / Email" while the switch was off.
            // Move an email-shaped value into the email row and derive org + member id (BayunEmailOrgExtract).
            String existingEmail = inEmail.getText() != null ? inEmail.getText().toString().trim() : "";
            String fromCombined = inUsername.getText() != null ? inUsername.getText().toString().trim() : "";
            if (existingEmail.isEmpty() && !fromCombined.isEmpty() && fromCombined.contains("@")) {
                // inEmail TextWatcher runs applyLoginEmailOrgMemberAutofill and fills org + member id.
                inEmail.setText(fromCombined);
            } else if (existingEmail.isEmpty() && !fromCombined.isEmpty()) {
                // Non-email text was in the combined field (e.g. member id only): keep it as member id.
                inUsername.setText(fromCombined);
            } else if (!existingEmail.isEmpty()) {
                applyLoginEmailOrgMemberAutofill();
            }
        }
        editTextOrgName.setVisibility(explicit ? View.VISIBLE : View.GONE);
        inEmail.setEnabled(!explicit);
        inEmail.setFocusable(!explicit);
        inEmail.setFocusableInTouchMode(!explicit);
        inEmail.setClickable(!explicit);

        inUsername.setHint(explicit ? getString(R.string.bayun_member_id_hint) : getString(R.string.bayun_login_email_hint));
        inUsername.setInputType(explicit ? android.text.InputType.TYPE_CLASS_TEXT
                : android.text.InputType.TYPE_TEXT_VARIATION_EMAIL_ADDRESS);
        boolean showPwd = switchLoginWithPassword.isChecked();
        inPassword.setVisibility(showPwd ? View.VISIBLE : View.GONE);
        findViewById(R.id.textViewUserPasswordLabel).setVisibility(showPwd ? View.VISIBLE : View.GONE);
        if (!showPwd) {
            inPassword.setText("");
            ((TextView) findViewById(R.id.textViewUserPasswordMessage)).setText("");
            findViewById(R.id.textViewUserPasswordMessage).setVisibility(View.GONE);
        } else {
            findViewById(R.id.textViewUserPasswordMessage).setVisibility(View.VISIBLE);
        }
    }

    private String friendlySignInError(String error) {
        if (error == null || error.trim().isEmpty()
                || "Internal Error".equalsIgnoreCase(error.trim())) {
            return getString(R.string.bayun_err_signin_generic);
        }
        String lower = error.toLowerCase();
        // C++ often prefixes LMS text: "Bayun Authentication Failed" + message
        String toMap = error;
        String authPrefix = "bayun authentication failed";
        if (lower.startsWith(authPrefix) && error.length() > authPrefix.length()) {
            String rest = error.substring(authPrefix.length()).trim();
            if (!rest.isEmpty()) {
                toMap = rest;
            }
        }
        String remapped = BayunErrorUserMessages.userFacingMessage(toMap);
        // Keep app-specific "user not found" when remapper leaves LMS existence text as-is
        if (remapped.equals(toMap.trim())
                && (lower.contains("invalid org or member") || lower.contains("no account found"))) {
            return getString(R.string.bayun_err_user_not_found);
        }
        if (BayunErrorUserMessages.AUTHENTICATION_FAILED.equals(remapped)
                && lower.contains("bayun authentication failed")
                && toMap.equals(error)) {
            return getString(R.string.bayun_err_signin_generic);
        }
        return remapped;
    }

    private boolean isPasscodeError(String error) {
        if (error == null) {
            return false;
        }
        String lower = error.toLowerCase();
        return lower.contains("passcode") || lower.contains("password") || lower.contains("passphrase");
    }

    /** Resolves {@link #companyName} and {@link #username} like iOS SignInViewController. */
    private String resolveBayunCredentials() {
        if (switchSetOrg.isChecked()) {
            String org = editTextOrgName.getText() != null ? editTextOrgName.getText().toString().trim() : "";
            String member = inUsername.getText() != null ? inUsername.getText().toString().trim() : "";
            if (!org.isEmpty() && !member.isEmpty()) {
                companyName = org;
                username = member;
                return null;
            }
            String em = inEmail.getText() != null ? inEmail.getText().toString().trim() : "";
            if (!em.isEmpty()) {
                BayunEmailOrgExtract.Result r = BayunEmailOrgExtract.fromEmail(em);
                if (!r.orgName.isEmpty() && !r.orgMemberId.isEmpty()) {
                    companyName = r.orgName;
                    username = r.orgMemberId;
                    editTextOrgName.setText(r.orgName);
                    inUsername.setText(r.orgMemberId);
                    return null;
                }
                TextView emailMsg = findViewById(R.id.textViewLoginEmailMessage);
                emailMsg.setText(getString(R.string.bayun_err_derive_org));
            }
            return getString(R.string.bayun_err_org_member_explicit);
        }
        String raw = inUsername.getText() != null ? inUsername.getText().toString().trim() : "";
        if (raw.isEmpty()) {
            return getString(R.string.bayun_err_login_email_empty);
        }
        BayunEmailOrgExtract.Result r = BayunEmailOrgExtract.fromEmail(raw);
        if (r.orgName.isEmpty() || r.orgMemberId.isEmpty()) {
            return getString(R.string.bayun_err_derive_org);
        }
        companyName = r.orgName;
        username = r.orgMemberId;
        return null;
    }

    /**
     * Get the current user
     */
    private void findCurrent() {
        // Set username from EditText so COMPANY_EMPLOYEE_ID is persisted for Admin/auth (otherwise it stays null)
        if (inUsername != null) {
            String text = inUsername.getText() != null ? inUsername.getText().toString().trim() : "";
            if (!TextUtils.isEmpty(text)) {
                username = text;
            }
        }
        authenticationHandler.onSuccess(null, null);
       /*  CognitoUser user = CognitoHelper.getPool().getCurrentUser();
        username = user.getUserId();
       if(username != null) {
            CognitoHelper.setUserId(username);
            inUsername.setText(user.getUserId());
            user.getSessionInBackground(authenticationHandler);
        }*/
    }

    /**
     * Get authentication details required for cognito to log a user in.
     *
     * @param continuation  AuthenticationContinuation object to continue with authentication once
     *                      it gets the auth details.
     * @param username      Username of the user to login.
     */
    private void getUserAuthentication(AuthenticationContinuation continuation, String username) {
        if(username != null) {
            this.username = username;
            CognitoHelper.setUserId(username);
        }
        if(this.password == null) {
            inUsername.setText(username);
            password = inPassword.getText().toString();
            if(password == null) {
                TextView label = (TextView) findViewById(R.id.textViewUserPasswordMessage);
                label.setText(inPassword.getHint()+" enter passcode");
                inPassword.setBackground(ContextCompat.getDrawable(RegisterActivity.this,
                        R.drawable.text_border_error));
                return;
            }

            if(password.length() < 1) {
                TextView label = (TextView) findViewById(R.id.textViewUserPasswordMessage);
                label.setText(inPassword.getHint()+" enter passcode");
                inPassword.setBackground(ContextCompat.getDrawable(RegisterActivity.this,
                        R.drawable.text_border_error));
                return;
            }
        }
        AuthenticationDetails authenticationDetails = new AuthenticationDetails(this.username, password, null);
        continuation.setAuthenticationDetails(authenticationDetails);
        continuation.continueTask();
    }

    /**
     * Persists S3 bucket name, Bayun logged-in flag, and employee id keys after any successful Bayun auth
     * (password, passphrase, or security questions). Passwordless flows that finish in SDK activities
     * do not run {@code bayunAuthSuccess}; they must call this from {@code onActivityResult} instead.
     * <p>
     * Keep Me Signed In ON = persist across restarts (localStorage / EXPLICIT_LOGOUT_MODE).
     * Keep Me Signed In OFF = usable for this process only; cold start clears via
     * {@link BayunApplication} session-mode discard.
     */
    private void persistBayunHostSessionAfterAuth() {
        boolean keepSignedIn = addingAccountMode
                || switchKeepSignedIn == null
                || switchKeepSignedIn.isChecked();
        boolean biometricLogin = keepSignedIn
                && switchBiometricLogin != null
                && switchBiometricLogin.isChecked();
        BayunApplication.tinyDB.putBoolean(KEY_BAYUN_KEEP_SIGNED_IN, keepSignedIn);
        BayunApplication.tinyDB.putBoolean(KEY_BAYUN_BIOMETRIC_LOGIN, biometricLogin);

        if (!TextUtils.isEmpty(companyName)) {
            String bucketName = Utility.s3BucketNameForOrg(companyName);
            BayunApplication.tinyDB.putString(Constants.S3_BUCKET_NAME, bucketName);
        }
        // Current process needs these flags to open home / Admin; OFF is cleared on next cold start.
        BayunApplication.tinyDB.putString(Constants.SHARED_PREFERENCES_IS_BAYUN_LOGGED_IN, Constants.YES);
        if (!TextUtils.isEmpty(username)) {
            BayunApplication.tinyDB.putString("COMPANY_EMPLOYEE_ID", username);
            BayunApplication.tinyDB.putString("companyEmployeeId", username);
            BayunApplication.tinyDB.putString("Username", username);
        }
        String sid = BayunSDK.Companion.getInstance().getSessionId();
        if (!TextUtils.isEmpty(sid)) {
            BayunApplication.tinyDB.putString("BayunSessionId", sid);
            BayunAccountRegistry.upsertAccount(sid, companyName, username, keepSignedIn);
        } else {
            BayunSessionCoordinator.prepareForAdminPortal();
        }
        android.util.Log.i("RegisterActivity",
                "persistBayunHostSessionAfterAuth keepSignedIn=" + keepSignedIn
                        + " biometricLogin=" + biometricLogin
                        + " addingAccount=" + addingAccountMode);
    }

    private void goHomeAfterAuth() {
        if (addingAccountMode) {
            setResult(Activity.RESULT_OK);
            finish();
            return;
        }
        Intent intent = new Intent(RegisterActivity.this, ListFilesActivity.class);
        startActivity(intent);
        finish();
    }

    /** Saves Keep Me Signed In + Biometric Login toggles (biometric requires keep-signed-in). */
    private void persistAuthPreferenceSwitches() {
        boolean keepSignedIn = switchKeepSignedIn == null || switchKeepSignedIn.isChecked();
        boolean biometricLogin = keepSignedIn
                && switchBiometricLogin != null
                && switchBiometricLogin.isChecked();
        BayunApplication.tinyDB.putBoolean(KEY_BAYUN_KEEP_SIGNED_IN, keepSignedIn);
        BayunApplication.tinyDB.putBoolean(KEY_BAYUN_BIOMETRIC_LOGIN, biometricLogin);
    }

    /**
     * Login if a user is already registered.
     *
     * @param view  Button whose click will trigger the function.
     */
    public void logIn(View view) {
        String resolveErr = resolveBayunCredentials();
        if (resolveErr != null) {
            Toast.makeText(this, resolveErr, Toast.LENGTH_LONG).show();
            return;
        }
        BayunApplication.secureAuthentication.setCompanyName(companyName);
        if (switchKeepSignedIn != null) {
            persistAuthPreferenceSwitches();
        }

        CognitoHelper.setUserId(username);

        runOnUiThread(() -> progressBar.setVisibility(View.VISIBLE));

        // Bayun login success Callback
        Handler.Callback bayunAuthSuccess = msg -> {
            persistBayunHostSessionAfterAuth();
            authenticationHandler.onSuccess(null, null);
            return false;
        };

        // Bayun login failure Callback
        Handler.Callback bayunAuthFailure = msg -> {
            Exception exception = new Exception(msg.getData().getString(Constants.ERROR));
            authenticationHandler.onFailure(exception);
            return false;
        };

        // Bayun login authorizeEmployeeCallback  Callback
        Handler.Callback authorizeEmployeeCallback = msg -> {
            String employeePublicKey = msg.getData().getString(Constants.EMPLOYEE_PUBLICKEY);
            Exception exception = new Exception("Employee Authorization is Pending");
            authenticationHandler.onFailure(exception);
            return false;
        };

        // Use Function1Helper to properly implement Function1 (Java lambdas don't implement Function1 when cast)
        final Activity activity = RegisterActivity.this;

        if (switchLoginWithPassword.isChecked()) {
            password = inPassword.getText().toString();
            if (TextUtils.isEmpty(password)) {
                TextView label = (TextView) findViewById(R.id.textViewUserPasswordMessage);
                label.setText(inPassword.getHint() + " cannot be empty");
                inPassword.setBackground(ContextCompat.getDrawable(RegisterActivity.this,
                        R.drawable.text_border_error));
                progressBar.setVisibility(View.GONE);
                return;
            }

            // Let loader paint before native login starts.
            progressBar.post(() -> BayunSDK.Companion.getInstance().signIn(
                    activity,
                    companyName,
                    username,
                    password,
                    Function1Helper.fromStringConsumer(employeePublicKey -> {
                        postAuthorizeCallback(activity, authorizeEmployeeCallback, employeePublicKey);
                    }),
                    Function1Helper.fromStringConsumer(sessionId -> {
                        postSuccessCallback(activity, bayunAuthSuccess, sessionId);
                    }),
                    Function1Helper.fromStringConsumer(error -> {
                        postFailureCallback(activity, bayunAuthFailure, error);
                    })
            ));
        } else {
            pendingLoginSecurityQuestions = null;
            // Let loader paint before native login starts.
            progressBar.post(() -> BayunSDK.Companion.getInstance().signIn(
                    activity,
                    companyName,
                    username,
                    Function1Helper.fromStringConsumer(employeePublicKey -> {
                        postAuthorizeCallback(activity, authorizeEmployeeCallback, employeePublicKey);
                    }),
                    Function1Helper.fromStringConsumer(sessionId -> {
                        postSuccessCallback(activity, bayunAuthSuccess, sessionId);
                    }),
                    Function1Helper.fromStringConsumer(error -> {
                        postFailureCallback(activity, bayunAuthFailure, error);
                    }),
                    Function1Helper.fromSecurityQuestionListConsumer(questions -> runOnUiThread(() -> {
                        progressBar.setVisibility(View.GONE);
                        ArrayList<SecurityQuestionAnswer> list = new ArrayList<>(questions);
                        pendingLoginSecurityQuestions = list;
                        pendingQuestionsNav = () -> {
                            Intent intent = new Intent(RegisterActivity.this, SecurityQuestionsActivity.class);
                            intent.putExtra(SecurityQuestionsActivity.EXTRA_QUESTIONS, list);
                            intent.putExtra(SecurityQuestionsActivity.EXTRA_COMPANY_NAME, companyName);
                            intent.putExtra(SecurityQuestionsActivity.EXTRA_EMPLOYEE_ID, username);
                            intent.putExtra(SecurityQuestionsActivity.EXTRA_IS_REGISTRATION, false);
                            String sid = BayunSDK.Companion.getInstance().getSessionId();
                            if (!TextUtils.isEmpty(sid)) {
                                intent.putExtra(SecurityQuestionsActivity.EXTRA_SESSION_ID, sid);
                            }
                            int minK = BayunSDK.Companion.getInstance().getMinimumCorrectQuestions();
                            if (minK <= 0) {
                                minK = 3;
                            }
                            intent.putExtra(SecurityQuestionsActivity.EXTRA_MINIMUM_CORRECT_QUESTIONS, minK);
                            startActivityForResult(intent, REQUEST_LOGIN_SECURITY);
                            pendingQuestionsNav = null;
                        };
                        mainHandler.postDelayed(pendingQuestionsNav, 100);
                    })),
                    Function1Helper.fromRunnable(() -> runOnUiThread(() -> {
                        progressBar.setVisibility(View.GONE);
                        if (pendingQuestionsNav != null) {
                            mainHandler.removeCallbacks(pendingQuestionsNav);
                            pendingQuestionsNav = null;
                        }
                        Intent i = new Intent(RegisterActivity.this, PassphraseActivity.class);
                        i.putExtra(PassphraseActivity.EXTRA_RETURN_RESULT, true);
                        i.putExtra(PassphraseActivity.EXTRA_OFFER_SECURITY_QUESTIONS,
                                pendingLoginSecurityQuestions != null && !pendingLoginSecurityQuestions.isEmpty());
                        startActivityForResult(i, REQUEST_LOGIN_PASSPHRASE);
                    }))
            ));
        }

    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == REQUEST_LOGIN_SECURITY && resultCode == RESULT_OK) {
            boolean switchPass = data != null && data.getBooleanExtra(SecurityQuestionsActivity.EXTRA_SWITCH_TO_PASSPHRASE, false);
            if (switchPass) {
                Intent i = new Intent(this, PassphraseActivity.class);
                i.putExtra(PassphraseActivity.EXTRA_RETURN_RESULT, true);
                i.putExtra(PassphraseActivity.EXTRA_OFFER_SECURITY_QUESTIONS,
                        pendingLoginSecurityQuestions != null && !pendingLoginSecurityQuestions.isEmpty());
                startActivityForResult(i, REQUEST_LOGIN_PASSPHRASE);
                return;
            }
            runOnUiThread(() -> progressBar.setVisibility(View.VISIBLE));
            persistBayunHostSessionAfterAuth();
            authenticationHandler.onSuccess(null, null);
            return;
        }
        if (requestCode == REQUEST_LOGIN_PASSPHRASE && resultCode == PassphraseActivity.RESULT_USE_SECURITY_QUESTIONS) {
            if (pendingLoginSecurityQuestions != null && !pendingLoginSecurityQuestions.isEmpty()) {
                Intent intent = new Intent(this, SecurityQuestionsActivity.class);
                intent.putExtra(SecurityQuestionsActivity.EXTRA_QUESTIONS, pendingLoginSecurityQuestions);
                intent.putExtra(SecurityQuestionsActivity.EXTRA_COMPANY_NAME, companyName);
                intent.putExtra(SecurityQuestionsActivity.EXTRA_EMPLOYEE_ID, username);
                intent.putExtra(SecurityQuestionsActivity.EXTRA_IS_REGISTRATION, false);
                String sid = BayunSDK.Companion.getInstance().getSessionId();
                if (!TextUtils.isEmpty(sid)) {
                    intent.putExtra(SecurityQuestionsActivity.EXTRA_SESSION_ID, sid);
                }
                int minK = BayunSDK.Companion.getInstance().getMinimumCorrectQuestions();
                if (minK <= 0) {
                    minK = 3;
                }
                intent.putExtra(SecurityQuestionsActivity.EXTRA_MINIMUM_CORRECT_QUESTIONS, minK);
                startActivityForResult(intent, REQUEST_LOGIN_SECURITY);
            }
            return;
        }
        if (requestCode == REQUEST_LOGIN_PASSPHRASE && resultCode == RESULT_OK) {
            runOnUiThread(() -> progressBar.setVisibility(View.VISIBLE));
            persistBayunHostSessionAfterAuth();
            authenticationHandler.onSuccess(null, null);
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    private void showDialogMessage(String title, String body, final boolean unusedExit) {
        runOnUiThread(() -> {
            new AlertDialog.Builder(RegisterActivity.this)
                    .setTitle(title)
                    .setMessage(body)
                    .setNeutralButton("OK", (dialog, which) -> dialog.dismiss())
                    .show();
        });
    }

    // Helper methods to post callbacks to UI thread (similar to SecureAuthentication)
    private void postAuthorizeCallback(Activity activity, Handler.Callback callback, String employeePublicKey) {
        activity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    Message msg = new Message();
                    Bundle bundle = new Bundle();
                    bundle.putString(Constants.EMPLOYEE_PUBLICKEY, employeePublicKey);
                    msg.setData(bundle);
                    callback.handleMessage(msg);
                } catch (Exception e) {
                    Log.e("RegisterActivity", "Error in authorize callback: " + e.getMessage(), e);
                    progressBar.setVisibility(View.GONE);
                    Utility.showErrorMessage("Authorization error: " + e.getMessage());
                }
            }
        });
    }

    private void postSuccessCallback(Activity activity, Handler.Callback callback, String sessionId) {
        activity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    // Save sessionId
                    BayunApplication.tinyDB.putString("BayunSessionId", sessionId);
                    callback.handleMessage(new Message());
                } catch (Exception e) {
                    Log.e("RegisterActivity", "Error in success callback: " + e.getMessage(), e);
                    progressBar.setVisibility(View.GONE);
                    Utility.showErrorMessage("Login success error: " + e.getMessage());
                }
            }
        });
    }

    private void postFailureCallback(Activity activity, Handler.Callback callback, String error) {
        activity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    Message msg = new Message();
                    Bundle bundle = new Bundle();
                    bundle.putString(Constants.ERROR, error != null ? error : "Unknown error");
                    msg.setData(bundle);
                    callback.handleMessage(msg);
                } catch (Exception e) {
                    Log.e("RegisterActivity", "Error in failure callback: " + e.getMessage(), e);
                    progressBar.setVisibility(View.GONE);
                    Utility.showErrorMessage("Login failed: " + (error != null ? error : "Unknown error"));
                }
            }
        });
    }

    /**
     * Register user - start process
     *
     * @param view Button whose click will trigger the function.
     */
    public void signUp(View view) {
        Intent registerActivity = new Intent(this, CognitoRegisterUserActivity.class);
        startActivityForResult(registerActivity, 1);
    }

    /**
     * Guest join (WebRTC-E2EE login parity): room id only → native call screen.
     */
    public void joinAsGuest(View view) {
        EditText roomField = findViewById(R.id.editTextGuestRoomId);
        String roomId = roomField != null ? roomField.getText().toString().trim() : "";
        if (TextUtils.isEmpty(roomId)) {
            Toast.makeText(this, R.string.meet_err_room_empty, Toast.LENGTH_SHORT).show();
            return;
        }
        startActivity(MeetCallActivity.guest(this, roomId));
    }

}
