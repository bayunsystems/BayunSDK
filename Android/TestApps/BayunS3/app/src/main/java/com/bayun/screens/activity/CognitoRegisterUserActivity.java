package com.bayun.screens.activity;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.os.Bundle;
import android.os.Message;

import androidx.appcompat.app.AlertDialog;
import androidx.core.content.ContextCompat;

import android.os.Handler;
import android.text.Editable;
import android.text.TextUtils;
import android.text.TextWatcher;
import android.view.View;
import android.widget.CompoundButton;
import android.widget.Button;
import android.widget.EditText;
import android.widget.ImageButton;
import android.widget.RelativeLayout;
import android.widget.TextView;
import android.widget.Toast;

import java.util.concurrent.atomic.AtomicBoolean;

import com.amazonaws.mobileconnectors.cognitoidentityprovider.CognitoUser;
import com.amazonaws.mobileconnectors.cognitoidentityprovider.CognitoUserAttributes;
import com.amazonaws.mobileconnectors.cognitoidentityprovider.CognitoUserCodeDeliveryDetails;
import com.amazonaws.mobileconnectors.cognitoidentityprovider.handlers.SignUpHandler;
import com.amazonaws.services.cognitoidentityprovider.model.CodeDeliveryDetailsType;
import com.amazonaws.services.cognitoidentityprovider.model.SignUpResult;
import com.bayun.BuildConfig;
import com.bayun.app.BayunApplication;
import com.bayun.util.BayunAppCredentialsSettings;
import com.bayun.util.BayunEmailOrgExtract;
import com.bayun.util.CognitoHelper;
import com.bayun.R;
import com.bayun.util.Constants;
import com.bayun.util.Utility;
import com.bayun.util.Function1Helper;
import com.bayunsystems.bayunsdk.BayunSDK;
import com.bayunsystems.bayunsdk.BayunSessionCoordinator;
import com.bayunsystems.bayunsdk.SecurityQuestionAnswer;
import com.bayunsystems.bayunsdk.ui.PassphraseActivity;
import com.bayunsystems.bayunsdk.ui.SecurityQuestionsActivity;

import java.io.Serializable;
import java.util.ArrayList;

public class CognitoRegisterUserActivity extends AbstractActivity {

    private static final int REQUEST_REG_SECURITY_STEP1 = 200;
    private static final int REQUEST_REG_VERIFY_Q = 201;
    private static final int REQUEST_REG_PASSPHRASE = 202;
    /** Must match {@code PassphraseActivity.MIN_REGISTRATION_PASSPHRASE_LENGTH} in Bayun SDK after AAR refresh. */
    private static final int MIN_REGISTRATION_PASSPHRASE_LEN = 1;
    private static final String JS_MEMBER_NOT_APPROVED_YET_MESSAGE = "Member is NOT Approved yet.";

    private static final String KEY_BAYUN_KEEP_SIGNED_IN = Constants.SHARED_PREFERENCES_KEEP_SIGNED_IN;
    private static final String KEY_BAYUN_BIOMETRIC_LOGIN = Constants.SHARED_PREFERENCES_BIOMETRIC_LOGIN;

    /**
     * Code-only: when true, Debug builds require email OTP (so {@code #skip} can be tested).
     * Set false to keep the old Debug shortcut that skips the OTP step entirely. Release always requires OTP.
     */
    private static final boolean FORCE_EMAIL_OTP_IN_DEBUG = true;

    private EditText editTextRegOrgName;
    private EditText username;
    private EditText password;
    private EditText passwordConfirm;
    private EditText givenName;
    private EditText email;
    private EditText phone;
    private CompoundButton chb_reg_type;
    private CompoundButton switchRegSetOrg;
    private CompoundButton switchRegKeepSignedIn;
    private CompoundButton switchRegBiometricLogin;
    private TextView textViewRegUserPasswordLabel;
    private TextView textViewUserRegPasswordMessage;
    private TextView textViewRegEmailLabel;
    private TextView textViewRegEmailMessage;


    private AlertDialog userDialog;
    private String usernameInput;
    private String userPasswd;
    private RelativeLayout progressBar;

    private String companyName = Constants.COMPANY_NAME;

    /** Email / org-owned flag for passwordless Bayun registration (carried across EnableTwoFA steps). */
    private String pendingEmail;
    private boolean pendingOrgOwnedEmail = true;

    /**
     * After security questions (registration), Bayun expects Q&amp;A and passphrase in one follow-up call
     * (same as {@code BayunRegisterActivity}: collect Q&amp;A, then passphrase, then native).
     */
    private ArrayList<SecurityQuestionAnswer> pendingRegSecurityAnswers;
    private int pendingRegTotalQuestions = 5;
    private int pendingRegMinimumCorrectQuestions = 3;
    private final AtomicBoolean passwordlessRegistrationInFlight = new AtomicBoolean(false);


    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_cognito_register_user);
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
        BayunAppCredentialsSettings.bindSettingsButton(
                findViewById(R.id.button_bayun_app_settings), this);
        Bundle extras = getIntent().getExtras();
        if (extras != null) {
            // get back to main screen
            String value = extras.getString("TODO");
            if ("exit".equals(value)) {
                onBackPressed();
            }
        }

        setUpViews();
    }


    // This will create the list/form for registration
    private void setUpViews() {
        editTextRegOrgName = findViewById(R.id.editTextRegOrgName);
        switchRegSetOrg = findViewById(R.id.switch_reg_set_org);
        switchRegKeepSignedIn = findViewById(R.id.switch_reg_keep_signed_in);
        switchRegBiometricLogin = findViewById(R.id.switch_reg_biometric_login);
        boolean keepDefault = BayunApplication.tinyDB.getBoolean(KEY_BAYUN_KEEP_SIGNED_IN, true);
        switchRegKeepSignedIn.setChecked(keepDefault);
        boolean bioDefault = BayunApplication.tinyDB.getBoolean(KEY_BAYUN_BIOMETRIC_LOGIN, false);
        switchRegBiometricLogin.setChecked(keepDefault && bioDefault);
        switchRegBiometricLogin.setEnabled(keepDefault);
        switchRegKeepSignedIn.setOnCheckedChangeListener((buttonView, isChecked) -> {
            switchRegBiometricLogin.setEnabled(isChecked);
            if (!isChecked) {
                switchRegBiometricLogin.setChecked(false);
            }
        });
        chb_reg_type = findViewById(R.id.chb_reg_type);
        textViewRegUserPasswordLabel = findViewById(R.id.textViewRegUserPasswordLabel);
        textViewUserRegPasswordMessage = findViewById(R.id.textViewUserRegPasswordMessage);
        textViewRegEmailLabel = findViewById(R.id.textViewRegEmailLabel);
        textViewRegEmailMessage = findViewById(R.id.textViewRegEmailMessage);
        progressBar = findViewById(R.id.progressBar);
        username = findViewById(R.id.editTextRegUserId);
        password = findViewById(R.id.editTextRegUserPassword);
        passwordConfirm = findViewById(R.id.editTextRegUserPasswordConfirm);


        username.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {
                if (s.length() == 0) {
                    TextView label = findViewById(R.id.textViewRegUserIdLabel);
                    label.setText(username.getHint());
                    username.setBackground(ContextCompat.getDrawable(CognitoRegisterUserActivity.this,
                            R.drawable.text_border_selector));
                }
            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                TextView label = findViewById(R.id.textViewRegUserIdMessage);
                label.setText("");
            }

            @Override
            public void afterTextChanged(Editable s) {
                if (s.length() == 0) {
                    TextView label = findViewById(R.id.textViewRegUserIdLabel);
                    label.setText("");
                }
            }
        });


        password.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {
                if (s.length() == 0) {
                    TextView label = findViewById(R.id.textViewRegUserPasswordLabel);
                    label.setText(password.getHint());
                    password.setBackground(ContextCompat.getDrawable(CognitoRegisterUserActivity.this,
                            R.drawable.text_border_selector));
                }
            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                TextView label = findViewById(R.id.textViewUserRegPasswordMessage);
                label.setText("");

            }

            @Override
            public void afterTextChanged(Editable s) {
                if (s.length() == 0) {
                    TextView label = findViewById(R.id.textViewRegUserPasswordLabel);
                    label.setText("");
                }
            }
        });

        givenName = findViewById(R.id.editTextRegGivenName);
        givenName.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {
                if (s.length() == 0) {
                    TextView label = findViewById(R.id.textViewRegGivenNameLabel);
                    label.setText(givenName.getHint());
                    givenName.setBackground(ContextCompat.getDrawable(CognitoRegisterUserActivity.this,
                            R.drawable.text_border_selector));
                }
            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                TextView label = findViewById(R.id.textViewRegGivenNameMessage);
                label.setText("");
            }

            @Override
            public void afterTextChanged(Editable s) {
                if (s.length() == 0) {
                    TextView label = findViewById(R.id.textViewRegGivenNameLabel);
                    label.setText("");
                }
            }
        });

        email = (EditText) findViewById(R.id.editTextRegEmail);
        email.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {
                if (s.length() == 0) {
                    TextView label = findViewById(R.id.textViewRegEmailLabel);
                    label.setText(email.getHint());
                    email.setBackground(ContextCompat.getDrawable(CognitoRegisterUserActivity.this,
                            R.drawable.text_border_selector));
                }
            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                TextView label = findViewById(R.id.textViewRegEmailMessage);
                label.setText("");

            }

            @Override
            public void afterTextChanged(Editable s) {
                if (s.length() == 0) {
                    TextView label = findViewById(R.id.textViewRegEmailLabel);
                    label.setText("");
                }
                if (switchRegSetOrg != null && switchRegSetOrg.isChecked()) {
                    applyRegisterEmailOrgMemberAutofill();
                }
                syncRegSetOrgToggleEnabled();
            }
        });

        phone = (EditText) findViewById(R.id.editTextRegPhone);
        phone.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {
                if (s.length() == 0) {
                    TextView label = findViewById(R.id.textViewRegPhoneLabel);
                    label.setText(phone.getHint() + " with country code and no seperators");
                    phone.setBackground(ContextCompat.getDrawable(CognitoRegisterUserActivity.this,
                            R.drawable.text_border_selector));
                }
            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                TextView label = findViewById(R.id.textViewRegPhoneMessage);
                label.setText("");
            }

            @Override
            public void afterTextChanged(Editable s) {
                if (s.length() == 0) {
                    TextView label = findViewById(R.id.textViewRegPhoneLabel);
                    label.setText("");
                }
            }
        });

        switchRegSetOrg.setOnCheckedChangeListener((buttonView, isChecked) -> updateRegisterChrome());
        chb_reg_type.setOnCheckedChangeListener((buttonView, isChecked) -> updateRegisterChrome());
        updateRegisterChrome();
        syncRegSetOrgToggleEnabled();

        Button signUp = (Button) findViewById(R.id.signUp);
        signUp.setOnClickListener(v -> {
            // Read user data and register
            CognitoUserAttributes userAttributes = new CognitoUserAttributes();

            String emailInput = email.getText() != null ? email.getText().toString().trim() : "";
            String resolveErr = resolveBayunRegistration(emailInput);
            if (resolveErr != null) {
                Toast.makeText(CognitoRegisterUserActivity.this, resolveErr, Toast.LENGTH_LONG).show();
                return;
            }
            BayunApplication.secureAuthentication.setCompanyName(companyName);
            persistRegAuthPreferenceSwitches();

            userPasswd = null;
            String userpasswordInput = password.getText() != null ? password.getText().toString() : "";
            String userpasswordConfirmInput =
                    passwordConfirm != null && passwordConfirm.getText() != null
                            ? passwordConfirm.getText().toString()
                            : "";
            if (password.getVisibility() == View.VISIBLE) {
                userPasswd = userpasswordInput;
                if (userpasswordInput.isEmpty()) {
                    TextView view = findViewById(R.id.textViewUserRegPasswordMessage);
                    view.setText(password.getHint() + " cannot be empty");
                    password.setBackground(ContextCompat.getDrawable(CognitoRegisterUserActivity.this,
                            R.drawable.text_border_error));
                    return;
                }
                if (!userpasswordInput.equals(userpasswordConfirmInput)) {
                    TextView view = findViewById(R.id.textViewUserRegPasswordMessage);
                    view.setText("Passcode and confirm passcode do not match");
                    password.setBackground(ContextCompat.getDrawable(CognitoRegisterUserActivity.this,
                            R.drawable.text_border_error));
                    if (passwordConfirm != null) {
                        passwordConfirm.setBackground(ContextCompat.getDrawable(
                                CognitoRegisterUserActivity.this, R.drawable.text_border_error));
                    }
                    return;
                }
            }

            String emailCognitoAttr = cognitoAttrForEmailHint(email.getHint());
            if (password.getVisibility() == View.VISIBLE) {
                String userInput = email.getText() != null ? email.getText().toString().trim() : "";
                if (userInput.length() > 0) {
                    userAttributes.addAttribute(emailCognitoAttr, userInput);
                }
            } else if (!TextUtils.isEmpty(emailInput)) {
                userAttributes.addAttribute(emailCognitoAttr, emailInput);
            }

            if (chb_reg_type.isChecked() && userPasswd != null && !userPasswd.isEmpty()) {
                showWaitDialog();

                Handler.Callback bayunAuthSuccess = msg -> {
                    // Only open home for active LMS roles (Approved/Admin/SA/AutoApproved).
                    // Registered/Cancelled/Unknown must show pending approval (JS inactive parity).
                    if (!BayunSDK.Companion.getInstance().isEmployeeActive()) {
                        handleRegistrationPendingApproval();
                        return false;
                    }
                    completeBayunRegistrationLoginAndOpenHome();
                    return false;
                };

                Handler.Callback bayunAuthFailure = msg -> {
                    Exception exception =
                            new Exception(msg.getData().getString(Constants.ERROR));
                    signUpHandler.onFailure(exception);
                    return false;
                };

                Handler.Callback authorizeEmployeeCallback = msg -> {
                    handleRegistrationPendingApproval();
                    return false;
                };

                // Let the progress overlay render first; native registration can start immediately
                // and otherwise block UI before the loader becomes visible.
                progressBar.post(() -> BayunSDK.Companion.getInstance().register(
                        CognitoRegisterUserActivity.this,
                        companyName,
                        usernameInput,
                        userPasswd,
                        Function1Helper.fromStringConsumer(employeePublicKey -> {
                            postAuthorizeCallback(CognitoRegisterUserActivity.this, authorizeEmployeeCallback, employeePublicKey);
                        }),
                        Function1Helper.fromStringConsumer(sessionId -> {
                            postSuccessCallback(CognitoRegisterUserActivity.this, bayunAuthSuccess);
                        }),
                        Function1Helper.fromStringConsumer(error -> {
                            postFailureCallback(CognitoRegisterUserActivity.this, bayunAuthFailure, error);
                        })
                ));
            } else if (!TextUtils.isEmpty(pendingEmail)) {
                pendingOrgOwnedEmail = true;
                showWaitDialog();
                new Thread(() -> invokeRegisterPasswordless(null, null)).start();
            } else {
                closeWaitDialog();
                showDialogMessage("Registration failed", getString(R.string.bayun_err_reg_email), false);
            }
        });
    }

    /** Maps the email field hint to a Cognito sign-up attribute name; never null. */
    private static String cognitoAttrForEmailHint(CharSequence hint) {
        if (hint == null) {
            return "email";
        }
        String mapped = CognitoHelper.getSignUpFieldsC2O().get(hint.toString());
        return mapped != null ? mapped : "email";
    }

    /** Resolves {@link #companyName} and {@link #usernameInput} from email + optional explicit org (iOS SignUp rules). */
    private String resolveBayunRegistration(String emailInput) {
        if (TextUtils.isEmpty(emailInput)) {
            return getString(R.string.bayun_err_reg_email);
        }
        pendingEmail = emailInput;
        if (switchRegSetOrg.isChecked()) {
            String org = editTextRegOrgName.getText() != null ? editTextRegOrgName.getText().toString().trim() : "";
            String member = username.getText() != null ? username.getText().toString().trim() : "";
            if (org.isEmpty() || member.isEmpty()) {
                return getString(R.string.bayun_err_reg_org_member_short);
            }
            companyName = org;
            usernameInput = member;
            return null;
        }
        BayunEmailOrgExtract.Result r = BayunEmailOrgExtract.fromEmail(emailInput);
        if (r.orgName.isEmpty() || r.orgMemberId.isEmpty()) {
            return getString(R.string.bayun_err_derive_org);
        }
        companyName = r.orgName;
        usernameInput = r.orgMemberId;
        return null;
    }

    /**
     * Passwordless Bayun registration. Native code calls EnableTwoFA / verify / passphrase callbacks; those must start UI (see BayunSDK JNI).
     */
    private void invokeRegisterPasswordless(ArrayList<SecurityQuestionAnswer> questionsAnswers, String passphrase) {
        if (!passwordlessRegistrationInFlight.compareAndSet(false, true)) {
            android.util.Log.w("CognitoRegisterUser", "Ignoring duplicate passwordless registration invoke");
            return;
        }

        Handler.Callback bayunAuthSuccess = msg -> {
            passwordlessRegistrationInFlight.set(false);
            completeBayunRegistrationLoginAndOpenHome();
            return false;
        };

        Handler.Callback bayunAuthFailure = msg -> {
            passwordlessRegistrationInFlight.set(false);
            Exception exception =
                    new Exception(msg.getData().getString(Constants.ERROR));
            signUpHandler.onFailure(exception);
            return false;
        };

        Handler.Callback authorizeEmployeeCallback = msg -> {
            handleRegistrationPendingApproval();
            return false;
        };

        BayunSDK.Companion.getInstance().register(
                CognitoRegisterUserActivity.this,
                companyName,
                usernameInput,
                pendingEmail,
                pendingOrgOwnedEmail,
                questionsAnswers,
                passphrase,
                Function1Helper.fromStringConsumer(employeePublicKey -> {
                    postAuthorizeCallback(CognitoRegisterUserActivity.this, authorizeEmployeeCallback, employeePublicKey);
                }),
                Function1Helper.fromStringConsumer(sessionId -> {
                    postSuccessCallback(CognitoRegisterUserActivity.this, bayunAuthSuccess);
                }),
                Function1Helper.fromStringConsumer(error -> {
                    postFailureCallback(CognitoRegisterUserActivity.this, bayunAuthFailure, error);
                }),
                Function1Helper.fromStringListConsumer(questions -> runOnUiThread(() -> {
                    passwordlessRegistrationInFlight.set(false);
                    closeWaitDialog();
                    ArrayList<SecurityQuestionAnswer> list = new ArrayList<>();
                    for (int i = 0; i < questions.size(); i++) {
                        list.add(new SecurityQuestionAnswer(String.valueOf(i + 1), questions.get(i), ""));
                    }
                    Intent intent = new Intent(CognitoRegisterUserActivity.this, SecurityQuestionsActivity.class);
                    intent.putExtra("questions", list);
                    intent.putExtra("companyName", companyName);
                    intent.putExtra("employeeId", usernameInput);
                    intent.putExtra("email", pendingEmail);
                    intent.putExtra("isCompanyOwnedEmail", pendingOrgOwnedEmail);
                    intent.putExtra("isRegistration", true);
                    startActivityForResult(intent, REQUEST_REG_SECURITY_STEP1);
                })),
                Function1Helper.fromSecurityQuestionListConsumer(questions -> runOnUiThread(() -> {
                    passwordlessRegistrationInFlight.set(false);
                    closeWaitDialog();
                    ArrayList<SecurityQuestionAnswer> list = new ArrayList<>(questions);
                    Intent intent = new Intent(CognitoRegisterUserActivity.this, SecurityQuestionsActivity.class);
                    intent.putExtra(SecurityQuestionsActivity.EXTRA_QUESTIONS, list);
                    intent.putExtra(SecurityQuestionsActivity.EXTRA_COMPANY_NAME, companyName);
                    intent.putExtra(SecurityQuestionsActivity.EXTRA_EMPLOYEE_ID, usernameInput);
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
                    intent.putExtra(SecurityQuestionsActivity.EXTRA_REGISTER_ADD_MEMBER_VERIFY, true);
                    startActivityForResult(intent, REQUEST_REG_VERIFY_Q);
                })),
                Function1Helper.fromRunnable(() -> runOnUiThread(() -> {
                    passwordlessRegistrationInFlight.set(false);
                    closeWaitDialog();
                    Intent i = new Intent(CognitoRegisterUserActivity.this, PassphraseActivity.class);
                    i.putExtra(PassphraseActivity.EXTRA_RETURN_RESULT, true);
                    // Same-email add-member: enter existing passphrase; validated by registerUserMember.
                    i.putExtra(PassphraseActivity.EXTRA_REGISTER_ADD_MEMBER_VERIFY, true);
                    startActivityForResult(i, REQUEST_REG_PASSPHRASE);
                })),
                pendingRegTotalQuestions,
                pendingRegMinimumCorrectQuestions,
                // Release always requires OTP. Debug skips OTP unless FORCE_EMAIL_OTP_IN_DEBUG.
                questionsAnswers == null && passphrase == null
                        && (!BuildConfig.DEBUG || FORCE_EMAIL_OTP_IN_DEBUG)
        );
    }

    /** Toggle stays off/disabled until the email field has text. */
    private void syncRegSetOrgToggleEnabled() {
        if (switchRegSetOrg == null || email == null) {
            return;
        }
        String em = email.getText() != null ? email.getText().toString().trim() : "";
        boolean hasEmail = !em.isEmpty();
        switchRegSetOrg.setEnabled(hasEmail);
        TextView setOrgLabel = findViewById(R.id.textView_reg_set_org_label);
        if (setOrgLabel != null) {
            setOrgLabel.setEnabled(hasEmail);
        }
        if (!hasEmail && switchRegSetOrg.isChecked()) {
            switchRegSetOrg.setOnCheckedChangeListener(null);
            switchRegSetOrg.setChecked(false);
            switchRegSetOrg.setOnCheckedChangeListener(
                    (buttonView, isChecked) -> updateRegisterChrome());
            updateRegisterChrome();
        }
    }

    /**
     * When "Set org name &amp; member ID" is on, derive org and member id from the email field
     * (same rules as login / {@link BayunEmailOrgExtract}).
     */
    private void applyRegisterEmailOrgMemberAutofill() {
        if (!switchRegSetOrg.isChecked() || email == null) {
            return;
        }
        String em = email.getText() != null ? email.getText().toString().trim() : "";
        if (em.isEmpty()) {
            return;
        }
        BayunEmailOrgExtract.Result r = BayunEmailOrgExtract.fromEmail(em);
        if (r.orgName.isEmpty() || r.orgMemberId.isEmpty()) {
            return;
        }
        editTextRegOrgName.setText(r.orgName);
        username.setText(r.orgMemberId);
    }

    /**
     * Matches login card behavior: optional org + member, email always visible, password only when "Register with password" is on.
     * When enabling org/member fields, migrate an email typed only into the (previously hidden) member field and autofill like login.
     */
    private void updateRegisterChrome() {
        boolean explicitOrg = switchRegSetOrg.isChecked();
        if (!explicitOrg) {
            editTextRegOrgName.setText("");
            username.setText("");
        } else {
            String existingEmail = email.getText() != null ? email.getText().toString().trim() : "";
            String fromMember = username.getText() != null ? username.getText().toString().trim() : "";
            if (existingEmail.isEmpty() && !fromMember.isEmpty() && fromMember.contains("@")) {
                email.setText(fromMember);
            } else if (!existingEmail.isEmpty()) {
                textViewRegEmailMessage.setText("");
                applyRegisterEmailOrgMemberAutofill();
            }
        }

        editTextRegOrgName.setVisibility(explicitOrg ? View.VISIBLE : View.GONE);
        username.setVisibility(explicitOrg ? View.VISIBLE : View.GONE);

        // When org/member are derived from email, keep email fixed — except passwordless registration
        // where the user may need to correct the email after toggling "Set org name & member ID".
        boolean passwordlessRegister = !chb_reg_type.isChecked();
        boolean emailEditable = !explicitOrg || passwordlessRegister;
        email.setEnabled(emailEditable);
        email.setFocusable(emailEditable);
        email.setFocusableInTouchMode(emailEditable);
        email.setClickable(emailEditable);

        boolean passwordMode = chb_reg_type.isChecked();
        int pwdVis = passwordMode ? View.VISIBLE : View.GONE;
        password.setVisibility(pwdVis);
        if (passwordConfirm != null) {
            passwordConfirm.setVisibility(pwdVis);
        }
        textViewRegUserPasswordLabel.setVisibility(pwdVis);
        textViewUserRegPasswordMessage.setVisibility(pwdVis);

        email.setVisibility(View.VISIBLE);
        textViewRegEmailLabel.setVisibility(View.GONE);
        textViewRegEmailMessage.setVisibility(View.VISIBLE);

        if (!passwordMode) {
            password.setText("");
            if (passwordConfirm != null) {
                passwordConfirm.setText("");
            }
            textViewUserRegPasswordMessage.setText("");
        }
    }

    // Handler to maintain the signup process
    SignUpHandler signUpHandler = new SignUpHandler() {
        @Override
        public void onSuccess(CognitoUser user,
                              SignUpResult signUpResult) {
            // Check signUpConfirmationState to see if the user is already confirmed
            closeWaitDialog();
            showDialogMessage("Sign up successful!", usernameInput + " has been Confirmed", true);

        }

        @Override
        public void onFailure(Exception exception) {
            closeWaitDialog();
            TextView label = (TextView) findViewById(R.id.textViewRegUserIdMessage);
            label.setText("Sign up failed");
            username.setBackground(ContextCompat.getDrawable(CognitoRegisterUserActivity.this,
                    R.drawable.text_border_error));

            String error = CognitoHelper.formatException(exception);
            String alertBody = friendlyRegisterError(error);
            // Always show a dialog — Toast-only Bayun errors are easy to miss.
            showDialogMessage("Sign up failed", alertBody, false);
        }
    };

    /**
     * Pending SA approval: registration may have issued LMS cookies — clear them so the user
     * cannot reach home or log in until approved. Return to the login screen after the dialog.
     */
    private void handleRegistrationPendingApproval() {
        passwordlessRegistrationInFlight.set(false);
        closeWaitDialog();
        String baseUrl = null;
        try {
            baseUrl = getString(R.string.base_url);
        } catch (Exception ignored) {
        }
        BayunSDK.Companion.getInstance().clearSessionForLogout(baseUrl);
        BayunApplication.tinyDB.putString(Constants.SHARED_PREFERENCES_LOGGED_IN, null);
        BayunApplication.tinyDB.putString(Constants.SHARED_PREFERENCES_IS_BAYUN_LOGGED_IN, null);
        BayunApplication.tinyDB.putString("BayunSessionId", null);
        showDialogMessage("Registration successful", JS_MEMBER_NOT_APPROVED_YET_MESSAGE, true);
    }

    private void persistRegAuthPreferenceSwitches() {
        boolean keepSignedIn = switchRegKeepSignedIn == null || switchRegKeepSignedIn.isChecked();
        boolean biometricLogin = keepSignedIn
                && switchRegBiometricLogin != null
                && switchRegBiometricLogin.isChecked();
        BayunApplication.tinyDB.putBoolean(KEY_BAYUN_KEEP_SIGNED_IN, keepSignedIn);
        BayunApplication.tinyDB.putBoolean(KEY_BAYUN_BIOMETRIC_LOGIN, biometricLogin);
    }

    private void completeBayunRegistrationLoginAndOpenHome() {
        persistRegAuthPreferenceSwitches();
        boolean keepSignedIn = switchRegKeepSignedIn == null || switchRegKeepSignedIn.isChecked();

        String bucketName = Utility.s3BucketNameForOrg(companyName);
        BayunApplication.tinyDB.putString(Constants.S3_BUCKET_NAME, bucketName);
        BayunApplication.tinyDB.putString(Constants.SHARED_PREFERENCES_COMPANY_NAME, companyName);
        BayunApplication.tinyDB.putString(Constants.SHARED_PREFERENCES_LOGGED_IN, Constants.YES);
        BayunApplication.tinyDB.putString(Constants.SHARED_PREFERENCES_IS_BAYUN_LOGGED_IN, Constants.YES);
        if (!TextUtils.isEmpty(usernameInput)) {
            BayunApplication.tinyDB.putString("COMPANY_EMPLOYEE_ID", usernameInput);
            BayunApplication.tinyDB.putString("companyEmployeeId", usernameInput);
            BayunApplication.tinyDB.putString("Username", usernameInput);
        }
        String sid = BayunSDK.Companion.getInstance().getSessionId();
        if (!TextUtils.isEmpty(sid)) {
            BayunApplication.tinyDB.putString("BayunSessionId", sid);
        }
        BayunSessionCoordinator.prepareForAdminPortal();
        closeWaitDialog();
        Intent intent = new Intent(CognitoRegisterUserActivity.this, ListFilesActivity.class);
        startActivity(intent);
        finish();
    }

    /**
     * Sends to Sign up confirmation activity for further operations.
     *
     * @param cognitoUserCodeDeliveryDetails details for the sign up confirmation.
     */
    private void confirmSignUp(CodeDeliveryDetailsType cognitoUserCodeDeliveryDetails) {
        Intent intent = new Intent(this, SignUpConfirmActivity.class);
        intent.putExtra("source", "signup");
        intent.putExtra("name", usernameInput);
        intent.putExtra("destination", cognitoUserCodeDeliveryDetails.getDestination());
        intent.putExtra("deliveryMed", cognitoUserCodeDeliveryDetails.getDeliveryMedium());
        intent.putExtra("attribute", cognitoUserCodeDeliveryDetails.getAttributeName());
        startActivityForResult(intent, 10);
    }

    public void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == REQUEST_REG_PASSPHRASE && resultCode != RESULT_OK) {
            pendingRegSecurityAnswers = null;
        }
        if (requestCode == REQUEST_REG_SECURITY_STEP1 && resultCode == RESULT_OK && data != null
                && data.hasExtra(SecurityQuestionsActivity.EXTRA_QUESTIONS_ANSWERS)) {
            @SuppressWarnings("deprecation")
            Serializable ser = data.getSerializableExtra(SecurityQuestionsActivity.EXTRA_QUESTIONS_ANSWERS);
            if (ser instanceof ArrayList) {
                @SuppressWarnings("unchecked")
                ArrayList<SecurityQuestionAnswer> qa = (ArrayList<SecurityQuestionAnswer>) ser;
                if (data.hasExtra(SecurityQuestionsActivity.EXTRA_EMAIL)) {
                    pendingEmail = data.getStringExtra(SecurityQuestionsActivity.EXTRA_EMAIL);
                }
                pendingOrgOwnedEmail = data.getBooleanExtra(
                        SecurityQuestionsActivity.EXTRA_IS_COMPANY_OWNED_EMAIL, pendingOrgOwnedEmail);
                pendingRegTotalQuestions = data.getIntExtra(
                        SecurityQuestionsActivity.EXTRA_TOTAL_QUESTIONS, 5);
                pendingRegMinimumCorrectQuestions = data.getIntExtra(
                        SecurityQuestionsActivity.EXTRA_MINIMUM_CORRECT_QUESTIONS, 3);
                pendingRegSecurityAnswers = qa;
                Intent i = new Intent(this, PassphraseActivity.class);
                i.putExtra(PassphraseActivity.EXTRA_RETURN_RESULT, true);
                i.putExtra(PassphraseActivity.EXTRA_REGISTRATION_SET_PASSPHRASE, true);
                startActivityForResult(i, REQUEST_REG_PASSPHRASE);
                return;
            }
        }
        if (requestCode == REQUEST_REG_VERIFY_Q && resultCode == RESULT_OK && data != null
                && data.hasExtra(SecurityQuestionsActivity.EXTRA_QUESTIONS_ANSWERS)) {
            @SuppressWarnings("deprecation")
            Serializable ser = data.getSerializableExtra(SecurityQuestionsActivity.EXTRA_QUESTIONS_ANSWERS);
            if (ser instanceof ArrayList) {
                @SuppressWarnings("unchecked")
                ArrayList<SecurityQuestionAnswer> qa = (ArrayList<SecurityQuestionAnswer>) ser;
                // Verify flow answers minimum k questions (e.g. 3), not all n (e.g. 5).
                pendingRegTotalQuestions = qa.size();
                int minK = data.getIntExtra(
                        SecurityQuestionsActivity.EXTRA_MINIMUM_CORRECT_QUESTIONS,
                        BayunSDK.Companion.getInstance().getMinimumCorrectQuestions());
                if (minK <= 0) {
                    minK = 3;
                }
                pendingRegMinimumCorrectQuestions = Math.min(minK, qa.size());
                showWaitDialog();
                new Thread(() -> invokeRegisterPasswordless(qa, null)).start();
                return;
            }
        }
        if (requestCode == REQUEST_REG_PASSPHRASE && resultCode == RESULT_OK) {
            if (data != null) {
                boolean skipped = data.getBooleanExtra(PassphraseActivity.EXTRA_SKIP_PASSPHRASE, false);
                String pin = data.getStringExtra("passphrase");
                if (skipped || (pin != null && pin.length() >= MIN_REGISTRATION_PASSPHRASE_LEN)) {
                    showWaitDialog();
                    ArrayList<SecurityQuestionAnswer> qa = pendingRegSecurityAnswers;
                    pendingRegSecurityAnswers = null;
                    String passphraseToUse = skipped ? "" : pin;
                    new Thread(() -> invokeRegisterPasswordless(qa, passphraseToUse)).start();
                    return;
                }
            }
            pendingRegSecurityAnswers = null;
            signUpHandler.onSuccess(null, null);
            return;
        }
        if (requestCode == 10) {
            if (resultCode == RESULT_OK) {
                String name = null;
                if (data != null && data.hasExtra("name")) {
                    name = data.getStringExtra("name");
                }
                exit(name, userPasswd);
            }
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    /** Maps SDK/LMS error text to WebSDK BayunErrorUserMessages (CF-34). */
    private String friendlyRegisterError(String error) {
        if (error == null || error.trim().isEmpty()
                || "Internal Error".equalsIgnoreCase(error.trim())) {
            return "Sign up failed. Please try again.";
        }
        String lower = error.toLowerCase();
        // C++ often prefixes LMS text: "Bayun Authentication Failed" + message (no space).
        String prefix = "bayun authentication failed";
        String toMap = error;
        if (lower.startsWith(prefix) && error.length() > prefix.length()) {
            String rest = error.substring(prefix.length()).trim();
            if (!rest.isEmpty()) {
                toMap = rest;
            }
        }
        return com.bayun.util.BayunErrorUserMessages.userFacingMessage(toMap);
    }

    /**
     * Show a dialog box with message.
     *
     * @param title Title of the dialog box.
     * @param body  Body of the dialog box.
     * @param exit  Boolean if app should exit after the dialog dismisses.
     */
    private void showDialogMessage(String title, String body, final boolean exit) {
        runOnUiThread(() -> {
            final AlertDialog.Builder builder = new AlertDialog.Builder(this);
            builder.setTitle(title).setMessage(body).setNeutralButton("OK", (dialog, which) -> {
                try {
                    userDialog.dismiss();
                    if (exit) {
                        exit(usernameInput);
                    }
                } catch (Exception e) {
                    if (exit) {
                        exit(usernameInput);
                    }
                }
            });
            userDialog = builder.create();
            userDialog.show();
        });
    }

    /**
     * Show progress dialog.
     */
    private void showWaitDialog() {
        closeWaitDialog();
        runOnUiThread(() -> progressBar.setVisibility(View.VISIBLE));
    }

    /**
     * Dismiss progress dialog.
     */
    private void closeWaitDialog() {
        runOnUiThread(() -> progressBar.setVisibility(View.GONE));
    }

    /**
     * Exit the particular user.
     *
     * @param uname Username of the user to exit.
     */
    private void exit(String uname) {
        exit(uname, null);
    }

    private void exit(String uname, String password) {
        Intent intent = new Intent();
        if (uname == null) {
            uname = "";
        }
        if (password == null) {
            password = "";
        }
        intent.putExtra("name", uname);
        intent.putExtra("password", password);
        setResult(RESULT_OK, intent);
        finish();
    }


    // Helper methods to post callbacks to UI thread (similar to RegisterActivity)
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
                    android.util.Log.e("CognitoRegisterUserActivity", "Error in authorize callback: " + e.getMessage(), e);
                    closeWaitDialog();
                    Utility.showErrorMessage("Authorization error: " + e.getMessage());
                }
            }
        });
    }

    private void postSuccessCallback(Activity activity, Handler.Callback callback) {
        activity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    callback.handleMessage(new Message());
                } catch (Exception e) {
                    android.util.Log.e("CognitoRegisterUserActivity", "Error in success callback: " + e.getMessage(), e);
                    closeWaitDialog();
                    Utility.showErrorMessage("Registration success error: " + e.getMessage());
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
                    android.util.Log.e("CognitoRegisterUserActivity", "Error in failure callback: " + e.getMessage(), e);
                    closeWaitDialog();
                    Utility.showErrorMessage("Registration failed: " + (error != null ? error : "Unknown error"));
                }
            }
        });
    }
}
