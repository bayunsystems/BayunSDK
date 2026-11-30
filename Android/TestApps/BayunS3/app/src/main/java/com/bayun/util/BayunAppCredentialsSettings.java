package com.bayun.util;

import android.app.Activity;
import android.app.AlertDialog;
import android.text.InputType;
import android.text.TextUtils;
import android.view.View;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.Toast;

import com.bayun.app.BayunApplication;

/**
 * Pre-login App Id / App Secret settings (WebRTC settings popup parity).
 * Save / Reset only re-inits the SDK in place — does not finish the host Activity
 * or navigate from registration back to login.
 */
public final class BayunAppCredentialsSettings {

    private BayunAppCredentialsSettings() {
    }

    /** Wire the login/register settings gear. */
    public static void bindSettingsButton(View settingsButton, Activity activity) {
        if (settingsButton == null) {
            return;
        }
        settingsButton.setVisibility(View.VISIBLE);
        settingsButton.setOnClickListener(v -> show(activity));
    }

    public static void show(Activity activity) {
        if (activity == null || activity.isFinishing()) {
            return;
        }
        LinearLayout layout = new LinearLayout(activity);
        layout.setOrientation(LinearLayout.VERTICAL);
        int pad = (int) (16 * activity.getResources().getDisplayMetrics().density);
        layout.setPadding(pad, pad, pad, pad);

        final EditText appIdField = new EditText(activity);
        appIdField.setHint("App Id");
        appIdField.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS);
        appIdField.setSingleLine(true);
        appIdField.setHorizontallyScrolling(true);
        appIdField.setText(BayunApplication.resolveAppId());
        appIdField.setSelection(appIdField.getText() != null ? appIdField.getText().length() : 0);
        appIdField.setContentDescription("bayun_settings_app_id");
        layout.addView(appIdField);

        final EditText appSecretField = new EditText(activity);
        appSecretField.setHint("App Secret");
        appSecretField.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS);
        appSecretField.setSingleLine(true);
        appSecretField.setHorizontallyScrolling(true);
        appSecretField.setText(BayunApplication.resolveAppSecret());
        appSecretField.setSelection(appSecretField.getText() != null ? appSecretField.getText().length() : 0);
        appSecretField.setContentDescription("bayun_settings_app_secret");
        layout.addView(appSecretField);

        new AlertDialog.Builder(activity)
                .setTitle("Bayun App Credentials")
                .setMessage("Used before login/register. Changing App Id requires matching App Secret.")
                .setView(layout)
                .setPositiveButton("Save", (dialog, which) -> {
                    if (activity.isFinishing()) {
                        return;
                    }
                    String appId = appIdField.getText() != null
                            ? appIdField.getText().toString().trim() : "";
                    String appSecret = appSecretField.getText() != null
                            ? appSecretField.getText().toString().trim() : "";
                    if (TextUtils.isEmpty(appId) || TextUtils.isEmpty(appSecret)) {
                        Toast.makeText(activity, "Both App Id and App Secret are required.", Toast.LENGTH_LONG).show();
                        return;
                    }
                    BayunApplication.saveAppCredentialOverrides(appId, appSecret);
                    BayunApplication.reinitializeBayunSdkWithResolvedCredentials();
                    // Stay on current screen (login or registration) — no navigation.
                    if (!activity.isFinishing()) {
                        Toast.makeText(activity, "App credentials saved.", Toast.LENGTH_SHORT).show();
                    }
                })
                .setNeutralButton("Reset defaults", (dialog, which) -> {
                    if (activity.isFinishing()) {
                        return;
                    }
                    BayunApplication.resetAppCredentialOverrides();
                    BayunApplication.reinitializeBayunSdkWithResolvedCredentials();
                    if (!activity.isFinishing()) {
                        Toast.makeText(activity, "Reset to default App Id / Secret.", Toast.LENGTH_SHORT).show();
                    }
                })
                .setNegativeButton("Cancel", null)
                .show();
    }
}
