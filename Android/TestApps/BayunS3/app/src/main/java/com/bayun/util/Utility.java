package com.bayun.util;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.os.Handler;
import android.os.Looper;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.view.inputmethod.InputMethodManager;
import android.widget.EditText;
import android.widget.RelativeLayout;
import android.widget.TextView;
import android.widget.Toast;

import com.bayun.R;
import com.bayun.S3wrapper.SecureAuthentication;
import com.bayun.app.BayunApplication;
import com.bayun.aws.AWSS3Manager;
import com.bayun.screens.activity.RegisterActivity;
import com.bayun.util.BayunErrorConstants;

import static com.bayun.aws.AWSS3Manager.getInstance;

/**
 * Created by Gagan on 01-06-2015.
 */
public class Utility {

    private static AlertDialog.Builder builder;
    private static AlertDialog alertDialog;

    /**
     * get common failure callback for api calls
     *
     * @return failure callback, dismissing the progress dialog and showing error message
     */
    public static Handler.Callback getDefaultFailureCallback(Activity activity, RelativeLayout progressBar) {
        return message -> {
            new Handler(Looper.getMainLooper()).post(() -> hideLoadingOverlay(progressBar));
            String response = message.getData().getString(Constants.ERROR, "");
            showErrorMessage(response);
            return false;
        };
    }

    /** Shows native loading overlay and starts rotating spinner animation. */
    public static void showLoadingOverlay(RelativeLayout overlay) {
        if (overlay == null) {
            return;
        }
        overlay.bringToFront();
        overlay.setVisibility(View.VISIBLE);
        View indicator = overlay.findViewById(R.id.loading_indicator);
        if (indicator != null) {
            indicator.setVisibility(View.VISIBLE);
            indicator.clearAnimation();
            android.view.animation.Animation spin =
                    android.view.animation.AnimationUtils.loadAnimation(
                            overlay.getContext(), R.anim.bayun_loading_rotate);
            indicator.startAnimation(spin);
        }
    }

    /** Hides native loading overlay and stops spinner animation. */
    public static void hideLoadingOverlay(RelativeLayout overlay) {
        if (overlay == null) {
            return;
        }
        View indicator = overlay.findViewById(R.id.loading_indicator);
        if (indicator != null) {
            indicator.clearAnimation();
        }
        overlay.setVisibility(View.GONE);
    }

    /**
     * AWS S3 bucket names: lowercase letters, numbers, hyphens only (no underscores).
     * Org names from cross-platform tests often contain underscores (e.g. cpp_org_…).
     */
    public static String sanitizeS3BucketName(String raw) {
        if (raw == null) {
            return "";
        }
        String name = raw.trim().toLowerCase().replace('_', '-');
        name = name.replaceAll("[^a-z0-9.-]", "-");
        name = name.replaceAll("-+", "-");
        name = name.replaceAll("^-+|-+$", "");
        if (name.length() > 63) {
            name = name.substring(0, 63).replaceAll("-+$", "");
        }
        return name;
    }

    /** Host S3 bucket for an org: {@code bayun-test-<sanitizedOrg>}. */
    public static String s3BucketNameForOrg(String orgName) {
        return sanitizeS3BucketName("bayun-test-" + (orgName == null ? "" : orgName.trim()));
    }

    /**
     * Show user information by toast.
     *
     * @param message       message to be displayed
     * @param toastLength   display duration for the toast
     */
    public static void displayToast(String message, int toastLength) {
        new Handler(Looper.getMainLooper()).post(() -> {
            Toast toast = Toast.makeText(BayunApplication.appContext, message, toastLength);
            toast.show();
        });
    }

    /**
     * Check if network is available or not
     *
     * @return True/False.
     */
    public static boolean isNetworkAvailable() {
        ConnectivityManager connectivity = (ConnectivityManager) BayunApplication.appContext
                .getSystemService(Context.CONNECTIVITY_SERVICE);
        if (connectivity != null) {
            NetworkInfo activeNetwork = connectivity.getActiveNetworkInfo();
            if (null != activeNetwork && activeNetwork.isConnected()) {
                return true;
            }
        }
        return false;
    }

    /**
     * Show message alert for certain duration.
     *
     * @param context
     * @param message
     */
    public static void messageAlertForCertainDuration(Context context, String message) {
        new Handler(Looper.getMainLooper()).post(() -> {
            alertDialog = new AlertDialog.Builder(context, AlertDialog.THEME_HOLO_LIGHT).create();
            alertDialog.setMessage(message);
            alertDialog.show();
            TextView messageText = (TextView) alertDialog.findViewById(android.R.id.message);
            messageText.setGravity(Gravity.CENTER);
            // Hide after some seconds
            final Handler handler = new Handler();
            final Runnable runnable = () -> {
                if (alertDialog != null) {
                    if (alertDialog.isShowing()) {
                        alertDialog.dismiss();
                    }
                }
            };
            handler.postDelayed(runnable, 5000);
        });
    }

    public static void RunOnUIThread(Runnable runnable) {
        BayunApplication.applicationHandler.post(runnable);
    }

    /**
     * Hide soft keyboard.
     *
     * @param editText View.
     */
    public static void hideKeyboard(View editText) {
        new Handler(Looper.getMainLooper()).post(() -> {
            InputMethodManager imm = (InputMethodManager) BayunApplication.appContext.getSystemService(
                    Context.INPUT_METHOD_SERVICE);
            imm.hideSoftInputFromWindow(editText.getWindowToken(), 0);
        });
    }

    /**
     * Show soft keyboard.
     *
     * @param editText
     */
    public static void showKeyboard(EditText editText) {
        new Handler(Looper.getMainLooper()).post(() -> {
            InputMethodManager inputMethodManager = (InputMethodManager) BayunApplication.appContext.getSystemService(Context.INPUT_METHOD_SERVICE);
            inputMethodManager.toggleSoftInputFromWindow(editText.getApplicationWindowToken(), InputMethodManager.SHOW_FORCED, 0);
        });
    }

    /**
     * Show message alert with single button ok.
     *
     * @param activity
     * @param message
     * @param positiveString
     * @param view
     * @param onClickListener
     */
    public static void showAlertDialog(Activity activity, String message, String positiveString, View view,
                                       DialogInterface.OnClickListener onClickListener) {
        new Handler(Looper.getMainLooper()).post(() -> {
            builder = new AlertDialog.Builder(activity, AlertDialog.THEME_HOLO_LIGHT);
            builder.setMessage(message);
            builder.setPositiveButton(positiveString, onClickListener);
            builder.setView(view);
            alertDialog = builder.create();
            alertDialog.getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_STATE_VISIBLE);
            alertDialog.show();
            TextView messageView = alertDialog.findViewById(android.R.id.message);
            messageView.setGravity(Gravity.CENTER);
        });
    }

    /**
     * Show message alert with two buttons.
     *
     * @param activity
     * @param title
     * @param message
     * @param positiveString
     * @param negativeString
     * @param posCallback
     * @param negCallback
     */
    public static void decisionAlert(Activity activity, String title, String message, String positiveString,
                                     String negativeString, DialogInterface.OnClickListener posCallback,
                                     DialogInterface.OnClickListener negCallback) {
        new Handler(Looper.getMainLooper()).post(() -> {
            builder = new AlertDialog.Builder(activity, AlertDialog.THEME_HOLO_LIGHT);
            if (title != null && !Constants.EMPTY_STRING.equals(title)) {
                builder.setTitle(title);
            }
            builder.setMessage(message);
            builder.setPositiveButton(positiveString, posCallback);
            builder.setNegativeButton(negativeString, negCallback);

            alertDialog = builder.create();
            alertDialog.show();
            TextView titleView = (TextView) alertDialog.findViewById(alertDialog.getContext().getResources()
                    .getIdentifier("alertTitle", "id", "android"));
            if (titleView != null) {
                titleView.setGravity(Gravity.CENTER);
            }
        });
    }

    /**
     * Show error message as toast.
     *
     * @param error the response string obtained from api callback.
     */
    public static void showErrorMessage(String error) {
        String errorMessage = null;
        //  WebSDK BayunErrorUserMessages (S3-local remapper; mirrors Android SDK)
        if (error != null) {
            error = BayunErrorUserMessages.userFacingMessage(error);
        }
        if (error != null) {
            if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_INVALID_CREDENTIALS)) {
                errorMessage = "Invalid credentials";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_INVALID_PASSWORD)) {
                errorMessage = "Incorrect passcode";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_INVALID_PASSCODE)
                    || error.equalsIgnoreCase(BayunErrorConstants.BAYUN_ERROR_INVALID_PASSCODE)) {
                errorMessage = "Incorrect passcode";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_INVALID_PASSPHRASE)) {
                errorMessage = "Incorrect passphrase";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_USER_INACTIVE)) {
                errorMessage = "Please contact your admin to activate your account";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_APP_NOT_LINKED)) {
                errorMessage = "App not linked with Member account. Please link the app through admin panel.";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_INVALID_APP_ID)) {
                errorMessage = "App doesn't exist for given App Id.";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_INVALID_COMPANY_NAME)) {
                errorMessage = "Org doesn't exist for given Org Name.";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_INVALID_GROUP_ID)) {
                errorMessage = "Group does not exist for the given group id.";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_EMPLOYEE_DOESNT_EXIST)) {
                errorMessage = "Member does not exists for given org member id and/or org name.";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_EMPLOYEE_DOESNT_BELONG_TO_GROUP)) {
                errorMessage = "User is not a member of the specified group.";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_MEMBER_EXISTS_IN_GROUP)) {
                errorMessage = "Given member id already exist in the group.";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_CANNOT_JOIN_PRIVATE_GROUP)) {
                errorMessage = "Given group is not public group. You cannot join this group.";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_INTERNET_CONNECTION)) {
                errorMessage = Constants.ERROR_INTERNET_OFFLINE;
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_REQUEST_TIMEOUT)) {
                errorMessage = "Request timed out. Please try again.";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_ACCESS_DENIED)) {
                errorMessage = "Access denied.";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_COULD_NOT_CONNECT_TO_SERVER)) {
                errorMessage = "Could not connect to server.";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_AUTHENTICATION_FAILED)) {
                errorMessage = "Authentication failed.";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_PASSPHRASE_CANNOT_BE_NULL)) {
                errorMessage = "Please enter passphrase.";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_CREDENTIALS_CANNOT_BE_NULL)) {
                errorMessage = "Credentials cannot be null";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_COMPANY_EMPLOYEE_ID_CANNOT_BE_NULL)) {
                errorMessage = "Employee Id cannot be null";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_COMPANY_CANNOT_BE_NULL)) {
                errorMessage = "Company name cannot be null";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_GROUP_ID_CANNOT_BE_NULL)) {
                errorMessage = "Group Id cannot be null";
            }
            else if (error.equalsIgnoreCase(BayunErrorConstants.ERROR_GROUP_TYPE_CANNOT_BE_NULL)) {
                errorMessage = "Group type cannot be null";
            }
            else if ((error.equalsIgnoreCase(BayunErrorConstants.ERROR_DEVICE_PASSCODE_NOT_SET))) {
                errorMessage = "Device Passcode Is Not Set.";
            }
            else if ((error.equalsIgnoreCase(BayunErrorConstants.ERROR_ENCRYPTION_FAILED))) {
                errorMessage = "Encryption failed.";
            }
            else if ((error.equalsIgnoreCase(BayunErrorConstants.ERROR_DECRYPTION_FAILED))) {
                errorMessage = "Decryption failed.";
            }
            else if ((error.equalsIgnoreCase(BayunErrorConstants.ERROR_REAUTHENTICATION_NEEDED))
                    || (error != null && error.toLowerCase().contains("token not found"))
                    || (error != null && error.toLowerCase().contains("session is expired"))) {
                errorMessage = "Bayun session is expired. Please login again to continue.";

                // logout the user and clear stale LMS tokens from BayunSdkPrefs
                SecureAuthentication.getInstance().signOut(CognitoHelper.getPool().getUser(CognitoHelper.getUserId()));
                Intent intent = new Intent(BayunApplication.appContext, RegisterActivity.class);
                intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
                BayunApplication.appContext.startActivity(intent);
                BayunApplication.tinyDB.clear();
                AWSS3Manager.getInstance().resetPoliciesOnDevice();
                if (getInstance().fileList() != null && getInstance().fileList().size() != 0)
                    getInstance().fileList().clear();
            }
            else if ((error.equalsIgnoreCase(BayunErrorConstants.ERROR_DEVICE_AUTHENTICATION_REQUIRED))) {
                if (BayunApplication.tinyDB.getString(Constants.SHARED_PREFERENCES_IS_BAYUN_LOGGED_IN)
                        .equalsIgnoreCase(Constants.YES)) {
                    errorMessage = "Passcode Authentication Canceled By User. Please login again to continue.";

                    // logout the user
                    Intent intent = new Intent(BayunApplication.appContext, RegisterActivity.class);
                    intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
                    BayunApplication.appContext.startActivity(intent);
                    BayunApplication.tinyDB.clear();
                    AWSS3Manager.getInstance().resetPoliciesOnDevice();
                    SecureAuthentication.getInstance().signOut(CognitoHelper.getPool().getUser(CognitoHelper.getUserId()));
                    if (getInstance().fileList() != null && getInstance().fileList().size() != 0)
                        getInstance().fileList().clear();
                }
                else {
                    errorMessage = "Passcode Authentication Canceled By User.";
                }
            }
            else if ((error.equalsIgnoreCase(BayunErrorConstants.ERROR_AT_LEAST_THREE_ANSWERS_REQUIRED))) {
                errorMessage = "Please answer at least 3 questions.";
            }
            else if ((error.equalsIgnoreCase(BayunErrorConstants.ERROR_INCORRECT_ANSWERS))) {
                errorMessage = "One or more wrong answers entered.";
            }
            else if ((error.equalsIgnoreCase(BayunErrorConstants.ERROR_COMBINING_PARTS))) {
                errorMessage = "Error occurred while combining user private key parts.";
            }
            else if ((error.equalsIgnoreCase(BayunErrorConstants.ERROR_DUPLICATE_ENTRY_CREATED))) {
                errorMessage = "Tried to create duplicate entry.";
            } else if ((error.equalsIgnoreCase(BayunErrorConstants.ERROR_LINK_USER_ACCOUNT))) {
                errorMessage = "Login to Admin Panel to link this User Account with an existing Member Account to continue using the SDK APIs.";
            }else if ((error.equalsIgnoreCase(BayunErrorConstants.ERROR_NO_USER_ACCOUNT_WITHOUT_PASSWORD))) {
                errorMessage = "There is no User Account to login without password.";
            }else if ((error.equalsIgnoreCase(BayunErrorConstants.ERROR_USER_PASSWORD_VERIFICATION_ENABLED))
                    || (error.toLowerCase().contains("password verification enabled"))
                    || (error.toLowerCase().contains("passcode verification enabled"))) {
                errorMessage = "User passcode verification is enabled for this account.";
            }else if ((error.equalsIgnoreCase(BayunErrorConstants.ERROR_EMPLOYEE_ALREADY_EXISTS))) {
                errorMessage = "Member Already Exist";
            }else if ((error.equalsIgnoreCase(BayunErrorConstants.ERROR_USER_ALREADY_EXISTS))) {
                errorMessage = "User Already Exist";
            }else if ((error.equalsIgnoreCase(BayunErrorConstants.ERROR_EMPLOYEE_APP_NOT_REGISTERED))) {
                errorMessage = "Member Account is not registered to use the App, first Register and then try again";
            }else if ((error.equalsIgnoreCase(BayunErrorConstants.BAYUN_ERROR_REGISTRATION_FAILED_EMPLOYEE_APP_IS_NOT_APPROVED))
                    || (error.toLowerCase().contains("org app approval"))
                    || (error.toLowerCase().contains("application is not approved"))) {
                errorMessage = "This application is not approved. Please contact your admin to approve the application.";
            }
            else if((error.equalsIgnoreCase(BayunErrorConstants.ERROR_INVALID_APP_SECRET))) {
                if (BayunApplication.tinyDB.getString(Constants.SHARED_PREFERENCES_IS_BAYUN_LOGGED_IN)
                        .equalsIgnoreCase(Constants.YES)) {
                    errorMessage = "Bayun session is expired. Please login again to continue.";

                    // logout the user
                    Intent intent = new Intent(BayunApplication.appContext, RegisterActivity.class);
                    intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
                    BayunApplication.appContext.startActivity(intent);
                    BayunApplication.tinyDB.clear();
                    AWSS3Manager.getInstance().resetPoliciesOnDevice();
                    SecureAuthentication.getInstance().signOut(CognitoHelper.getPool().getUser(CognitoHelper.getUserId()));
                    if (getInstance().fileList() != null && getInstance().fileList().size() != 0)
                        getInstance().fileList().clear();
                }
                else {
                    errorMessage = "Invalid credentials entered.";
                }
            }
            else {
                // Already remapped via BayunErrorUserMessages above
                errorMessage = error;
            }
        }
        displayToast(errorMessage, Toast.LENGTH_SHORT);
    }
}

