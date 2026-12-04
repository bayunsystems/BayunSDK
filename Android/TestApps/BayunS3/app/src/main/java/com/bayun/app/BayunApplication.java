package com.bayun.app;

import android.app.Application;
import android.content.Context;
import android.content.pm.ApplicationInfo;
import android.content.SharedPreferences;
import android.text.TextUtils;
import android.webkit.WebView;
import android.os.Handler;
import android.os.StrictMode;

import androidx.fragment.app.FragmentActivity;

import com.bayun.R;
import com.bayun.S3wrapper.SecureAuthentication;
import com.bayun.thirdParty.TinyDB;
import com.bayun.util.Constants;
import com.bayunsystems.bayunsdk.BayunSDK;
import com.bayunsystems.bayunsdk.BayunSdkPrefs;
import com.bayunsystems.bayunsdk.BayunSessionCoordinator;
import com.bayunsystems.bayunsdk.CompletionHandler;

import java.util.ArrayList;
import java.util.List;

/**
 * Created by Gagan on 02/06/15.
 */
public class BayunApplication extends Application {
    public static Context appContext;
    public static SharedPreferences settings;
    public static volatile Handler applicationHandler = null;
    // BayunSDK is accessed via BayunSDK.getInstance() - no need for static instance
    public static TinyDB tinyDB;
    public static SecureAuthentication secureAuthentication;
    public static boolean isDeviceLock = false;

    private static final Object SDK_READY_LOCK = new Object();
    private static volatile boolean bayunSdkInitialized = false;
    private static final List<Runnable> pendingAfterSdkInit = new ArrayList<>();

    /**
     * Runs on the main thread after native Bayun init completes (success or failure).
     * Hosts that restore a Keep-me-signed-in session should call
     * {@link #runKeepMeSignedInGateThen(FragmentActivity, Runnable)} before auto-navigation
     * so LMS tokens are not read from Keystore until device-owner auth succeeds.
     */
    /**
     * If native lost {@code currentSessionId} but TinyDB/BayunSDKPrefs still hold BayunSessionId, restore it
     * so {@link BayunSessionCoordinator#prepareForAdminPortal()}, lockbox reads, and Admin member list work (matches WebView fallback).
     */
    public static void ensureNativeSessionIdForAdmin() {
        String nativeSid = BayunSDK.Companion.getInstance().getSessionId();
        if (!TextUtils.isEmpty(nativeSid)) {
            return;
        }
        String sid = tinyDB.getString("BayunSessionId");
        if (TextUtils.isEmpty(sid)) {
            sid = BayunSdkPrefs.get(appContext).getString("BayunSessionId", null);
        }
        if (!TextUtils.isEmpty(sid)) {
            BayunSDK.Companion.getInstance().setSessionId(sid);
            BayunSdkPrefs.get(appContext).edit()
                    .putString("BayunSessionId", sid)
                    .apply();
            android.util.Log.i("BayunApplication", "ensureNativeSessionIdForAdmin: set native + BayunSDKPrefs session from persisted id");
        }
    }

    public static void runWhenBayunSdkReady(Runnable r) {
        if (r == null) return;
        if (bayunSdkInitialized) {
            if (applicationHandler != null) {
                applicationHandler.post(r);
            } else {
                r.run();
            }
            return;
        }
        synchronized (SDK_READY_LOCK) {
            if (bayunSdkInitialized) {
                if (applicationHandler != null) {
                    applicationHandler.post(r);
                } else {
                    r.run();
                }
            } else {
                pendingAfterSdkInit.add(r);
            }
        }
    }

    private static void flushPendingAfterSdkInit() {
        List<Runnable> copy;
        synchronized (SDK_READY_LOCK) {
            bayunSdkInitialized = true;
            copy = new ArrayList<>(pendingAfterSdkInit);
            pendingAfterSdkInit.clear();
        }
        if (applicationHandler != null) {
            for (Runnable r : copy) {
                applicationHandler.post(r);
            }
        }
    }

    /**
     * Restore LMS tokens + session when Keep me signed in is on and a prior session exists.
     * Biometric / device credential runs only when Biometric Login is also on.
     * Call from the first Activity after native init.
     */
    public static void runKeepMeSignedInGateThen(FragmentActivity activity, Runnable after) {
        if (activity == null) {
            if (after != null) {
                after.run();
            }
            return;
        }
        boolean keepSignedIn = tinyDB.getBoolean(Constants.SHARED_PREFERENCES_KEEP_SIGNED_IN, true);
        boolean biometricLogin = tinyDB.getBoolean(Constants.SHARED_PREFERENCES_BIOMETRIC_LOGIN, false);
        String cognitoLoggedIn = tinyDB.getString(Constants.SHARED_PREFERENCES_LOGGED_IN);
        String bayunLoggedIn = tinyDB.getString(Constants.SHARED_PREFERENCES_IS_BAYUN_LOGGED_IN);
        boolean loginFlagsSet = Constants.YES.equalsIgnoreCase(cognitoLoggedIn)
                || Constants.YES.equalsIgnoreCase(bayunLoggedIn);
        boolean hasRestorableSession = hasPersistedSessionToRestore();
        // Restore only when Keep-me-signed-in is on AND there is a real session.
        // Biometric prompt only when Biometric Login is also on.
        // Stale logged_in flags alone (e.g. set by cold-start findCurrent stub) must not show biometrics.
        boolean isLoggedIn = loginFlagsSet && hasRestorableSession;

        if (!keepSignedIn) {
            discardPersistedSessionForSessionMode();
            if (after != null) {
                after.run();
            }
            return;
        }

        if (!isLoggedIn) {
            if (loginFlagsSet && !hasRestorableSession) {
                android.util.Log.i("BayunApplication",
                        "Keep-me-signed-in: clearing stale login flags (no session/tokens to restore)");
                tinyDB.remove(Constants.SHARED_PREFERENCES_LOGGED_IN);
                tinyDB.remove(Constants.SHARED_PREFERENCES_IS_BAYUN_LOGGED_IN);
                tinyDB.remove("BayunSessionId");
            }
            if (after != null) {
                after.run();
            }
            return;
        }

        BayunSDK.authorizeAndRestorePersistedLmsSession(
                activity,
                keepSignedIn,
                biometricLogin,
                true,
                null,
                authorized -> {
                    if (authorized) {
                        restoreBayunSessionAfterNativeInit();
                    } else {
                        android.util.Log.i("BayunApplication", "Biometric Login device auth failed — clearing persisted login");
                        tinyDB.remove(Constants.SHARED_PREFERENCES_LOGGED_IN);
                        tinyDB.remove(Constants.SHARED_PREFERENCES_IS_BAYUN_LOGGED_IN);
                        tinyDB.remove("BayunSessionId");
                    }
                    if (after != null) {
                        after.run();
                    }
                }
        );
    }

    /** True when TinyDB/BayunSDKPrefs hold a session id or LMS tokens worth unlocking. */
    private static boolean hasPersistedSessionToRestore() {
        if (tinyDB != null) {
            String sid = tinyDB.getString("BayunSessionId");
            if (!TextUtils.isEmpty(sid)) {
                return true;
            }
        }
        if (appContext == null) {
            return false;
        }
        try {
            SharedPreferences sdkPrefs = BayunSdkPrefs.get(appContext);
            String sid = sdkPrefs.getString("BayunSessionId", null);
            if (!TextUtils.isEmpty(sid)) {
                return true;
            }
            String auth = sdkPrefs.getString("auth_token", null);
            String refresh = sdkPrefs.getString("refresh_token", null);
            return !TextUtils.isEmpty(auth) || !TextUtils.isEmpty(refresh);
        } catch (Throwable t) {
            return false;
        }
    }

    /**
     * Restore Bayun session id into native + BayunSDKPrefs, then flush Admin-facing prefs.
     * Call only after {@link BayunSDK#authorizeAndRestorePersistedLmsSession} succeeds.
     */
    private static void restoreBayunSessionAfterNativeInit() {
        boolean keepSignedIn = tinyDB.getBoolean(Constants.SHARED_PREFERENCES_KEEP_SIGNED_IN, true);
        if (!keepSignedIn) {
            discardPersistedSessionForSessionMode();
            return;
        }

        String cognitoLoggedIn = tinyDB.getString(Constants.SHARED_PREFERENCES_LOGGED_IN);
        String bayunLoggedIn = tinyDB.getString(Constants.SHARED_PREFERENCES_IS_BAYUN_LOGGED_IN);
        boolean shouldRestore = Constants.YES.equalsIgnoreCase(cognitoLoggedIn)
                || Constants.YES.equalsIgnoreCase(bayunLoggedIn);
        if (!shouldRestore) {
            return;
        }

        SharedPreferences sdkPrefs = BayunSdkPrefs.get(appContext);
        String savedSessionId = tinyDB.getString("BayunSessionId");
        if (TextUtils.isEmpty(savedSessionId)) {
            savedSessionId = sdkPrefs.getString("BayunSessionId", null);
            if (!TextUtils.isEmpty(savedSessionId)) {
                tinyDB.putString("BayunSessionId", savedSessionId);
            }
        }

        if (!TextUtils.isEmpty(savedSessionId)) {
            try {
                com.bayun.util.BayunAccountRegistry.migrateLegacySingleSessionIfNeeded();
                String active = com.bayun.util.BayunAccountRegistry.activeSessionId();
                if (!TextUtils.isEmpty(active)) {
                    savedSessionId = active;
                }
            } catch (Throwable ignored) {
            }
            BayunSDK.Companion.getInstance().setSessionId(savedSessionId);
            sdkPrefs.edit().putString("BayunSessionId", savedSessionId).apply();
            android.util.Log.i("BayunApplication", "Restored sessionId (TinyDB/BayunSDKPrefs): " + savedSessionId);
            try {
                BayunSessionCoordinator.prepareForAdminPortal();
            } catch (Throwable t) {
                android.util.Log.w("BayunApplication", "prepareForAdminPortal after cold start: " + t.getMessage());
            }
        } else {
            android.util.Log.w("BayunApplication", "Logged in flags set but no BayunSessionId in TinyDB or BayunSDKPrefs");
        }
    }

    /**
     * Keep Me Signed In OFF (session mode): drop any persisted login so the next launch shows login.
     * Current in-process session is unaffected until the process dies.
     */
    private static void discardPersistedSessionForSessionMode() {
        android.util.Log.i("BayunApplication", "Keep Me Signed In is OFF — clearing persisted session (session mode)");
        tinyDB.putString(Constants.SHARED_PREFERENCES_LOGGED_IN, null);
        tinyDB.putString(Constants.SHARED_PREFERENCES_IS_BAYUN_LOGGED_IN, null);
        tinyDB.putString("BayunSessionId", null);
        String baseUrl = null;
        try {
            if (appContext != null) {
                baseUrl = appContext.getResources().getString(R.string.base_url);
            }
        } catch (Exception ignored) {
        }
        try {
            BayunSDK.Companion.getInstance().clearSessionForLogout(baseUrl);
        } catch (Throwable t) {
            android.util.Log.w("BayunApplication", "clearSessionForLogout (session mode): " + t.getMessage());
        }
    }

    @Override
    public void onCreate() {
        super.onCreate();
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) {
            WebView.setWebContentsDebuggingEnabled(true);
        }
        appContext = getApplicationContext();
        settings = getSharedPreferences(Constants.APP_NAME, MODE_PRIVATE);
        tinyDB = new TinyDB(settings);

        applicationHandler = new Handler(appContext.getMainLooper());

        // Initialize BayunSDK (app_id / app_secret from strings or TinyDB overrides)
        initializeBayunSdkWithResolvedCredentials();
        secureAuthentication = SecureAuthentication.getInstance();
        secureAuthentication.setContext(appContext);
        secureAuthentication.setAppId(resolveAppId());
        secureAuthentication.setAppSecret(resolveAppSecret());

        StrictMode.VmPolicy.Builder builder = new StrictMode.VmPolicy.Builder();
        StrictMode.setVmPolicy(builder.build());
    }

    public static String resolveAppId() {
        // Prefer values saved from the login/register App Id gear; else bundled default.
        if (tinyDB != null) {
            String override = tinyDB.getString(Constants.SHARED_PREFERENCES_BAYUN_APP_ID);
            if (!TextUtils.isEmpty(override)) {
                return override;
            }
        }
        return appContext.getResources().getString(R.string.app_id);
    }

    public static String resolveAppSecret() {
        if (tinyDB != null) {
            String override = tinyDB.getString(Constants.SHARED_PREFERENCES_BAYUN_APP_SECRET);
            if (!TextUtils.isEmpty(override)) {
                return override;
            }
        }
        return appContext.getResources().getString(R.string.app_secret);
    }

    public static String defaultAppId() {
        return appContext.getResources().getString(R.string.app_id);
    }

    public static String defaultAppSecret() {
        return appContext.getResources().getString(R.string.app_secret);
    }

    public static void saveAppCredentialOverrides(String appId, String appSecret) {
        if (tinyDB == null) {
            return;
        }
        tinyDB.putString(Constants.SHARED_PREFERENCES_BAYUN_APP_ID, appId);
        tinyDB.putString(Constants.SHARED_PREFERENCES_BAYUN_APP_SECRET, appSecret);
    }

    public static void resetAppCredentialOverrides() {
        if (tinyDB == null) {
            return;
        }
        tinyDB.remove(Constants.SHARED_PREFERENCES_BAYUN_APP_ID);
        tinyDB.remove(Constants.SHARED_PREFERENCES_BAYUN_APP_SECRET);
    }

    /** Re-init native SDK after pre-login App Id / Secret change (WebRTC parity).
     * Does not navigate — caller stays on login or registration screen. */
    public static void reinitializeBayunSdkWithResolvedCredentials() {
        if (appContext == null) {
            return;
        }
        // New App Id invalidates any prior host session; clear flags without launching login.
        discardPersistedSessionFlagsOnly();
        initializeBayunSdkWithResolvedCredentials();
        if (secureAuthentication != null) {
            secureAuthentication.setAppId(resolveAppId());
            secureAuthentication.setAppSecret(resolveAppSecret());
        }
    }

    /**
     * Drop host login / session id prefs only (keep App Id/Secret overrides).
     * Does not start activities — used when credentials change on login/register.
     */
    private static void discardPersistedSessionFlagsOnly() {
        if (tinyDB == null) {
            return;
        }
        tinyDB.putString(Constants.SHARED_PREFERENCES_LOGGED_IN, null);
        tinyDB.putString(Constants.SHARED_PREFERENCES_IS_BAYUN_LOGGED_IN, null);
        tinyDB.putString("BayunSessionId", null);
        try {
            if (appContext != null) {
                BayunSdkPrefs.get(appContext).edit().remove("BayunSessionId").apply();
            }
        } catch (Throwable t) {
            android.util.Log.w("BayunApplication", "discard session prefs: " + t.getMessage());
        }
        String baseUrl = null;
        try {
            if (appContext != null) {
                baseUrl = appContext.getResources().getString(R.string.base_url);
            }
        } catch (Exception ignored) {
        }
        try {
            BayunSDK.Companion.getInstance().clearSessionForLogout(baseUrl);
        } catch (Throwable t) {
            android.util.Log.w("BayunApplication", "clearSessionForLogout (credential change): " + t.getMessage());
        }
    }

    private static void initializeBayunSdkWithResolvedCredentials() {
        final String resolvedAppId = resolveAppId();
        final String resolvedAppSecret = resolveAppSecret();
        android.util.Log.i("BayunApplication",
                "Initializing BayunSDK with appId=" + resolvedAppId
                        + " appSecretLen=" + (resolvedAppSecret != null ? resolvedAppSecret.length() : 0));
        // Wall time for website "SDK load" claims: call start → native ready (excludes login).
        final long initStartNs = System.nanoTime();
        BayunSDK.initialize(
                appContext,
                appContext.getResources().getString(R.string.base_url),
                resolvedAppId,
                resolvedAppSecret,
                // Use filesDir so Bayun DB persists across app restarts.
                appContext.getFilesDir().getAbsolutePath(),
                appContext.getResources().getString(R.string.bayun_server_public_key),
                new CompletionHandler() {
                    @Override
                    public void onSuccess(long nativePtr) {
                        double initMs = (System.nanoTime() - initStartNs) / 1_000_000.0;
                        android.util.Log.i("BayunSDKLatency",
                                String.format(java.util.Locale.US,
                                        "initialize_ms=%.2f (local getInstance; excludes auth)", initMs));
                        android.util.Log.i("BayunApplication",
                                "BayunSDK initialized successfully appId=" + resolvedAppId
                                        + " initialize_ms=" + String.format(java.util.Locale.US, "%.2f", initMs));
                        // Session/token restore runs later via runKeepMeSignedInGateThen (needs Activity for BiometricPrompt).
                        if (applicationHandler != null) {
                            applicationHandler.post(BayunApplication::flushPendingAfterSdkInit);
                        } else {
                            flushPendingAfterSdkInit();
                        }
                    }

                    @Override
                    public void onFailure(String error) {
                        double initMs = (System.nanoTime() - initStartNs) / 1_000_000.0;
                        android.util.Log.e("BayunSDKLatency",
                                String.format(java.util.Locale.US,
                                        "initialize_failed_ms=%.2f error=%s", initMs, error));
                        android.util.Log.e("BayunApplication", "BayunSDK initialization failed: " + error);
                        if (applicationHandler != null) {
                            applicationHandler.post(BayunApplication::flushPendingAfterSdkInit);
                        } else {
                            flushPendingAfterSdkInit();
                        }
                    }
                }
        );
    }

}
