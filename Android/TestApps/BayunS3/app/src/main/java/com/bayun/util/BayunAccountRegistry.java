package com.bayun.util;

import android.app.AlertDialog;
import android.content.Context;
import android.content.SharedPreferences;
import android.text.TextUtils;

import com.bayun.app.BayunApplication;
import com.bayunsystems.bayunsdk.BayunSDK;
import com.bayunsystems.bayunsdk.BayunSessionCoordinator;
import com.bayunsystems.bayunsdk.BayunSdkPrefs;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * Host-side multi-account list (web AccountSwitcher parity).
 * Crypto bags stay in the SDK under each sessionId.
 */
public final class BayunAccountRegistry {

    public static final int MAX_ACCOUNTS = 5;

    private static final String KEY_ACCOUNTS = "BayunSignedInAccounts";
    private static final String KEY_ACTIVE = "BayunActiveAccountSessionId";

    public static final class Account {
        public final String sessionId;
        public final String orgName;
        public final String orgMemberId;
        public final String label;

        public Account(String sessionId, String orgName, String orgMemberId, String label) {
            this.sessionId = sessionId;
            this.orgName = orgName != null ? orgName : "";
            this.orgMemberId = orgMemberId != null ? orgMemberId : "";
            this.label = label != null && !label.isEmpty()
                    ? label
                    : (!this.orgMemberId.isEmpty() ? this.orgMemberId
                    : (!this.orgName.isEmpty() ? this.orgName : sessionId));
        }
    }

    public interface SwitchCallback {
        void onSwitched(Account account);
    }

    private BayunAccountRegistry() {}

    private static SharedPreferences prefs() {
        return BayunSdkPrefs.get(BayunApplication.appContext);
    }

    public static List<Account> accounts() {
        List<Account> out = new ArrayList<>();
        try {
            String raw = prefs().getString(KEY_ACCOUNTS, "[]");
            JSONArray arr = new JSONArray(raw != null ? raw : "[]");
            for (int i = 0; i < arr.length(); i++) {
                JSONObject o = arr.optJSONObject(i);
                if (o == null) continue;
                String sid = o.optString("sessionId", "");
                if (TextUtils.isEmpty(sid)) continue;
                out.add(new Account(
                        sid,
                        o.optString("orgName", ""),
                        o.optString("orgMemberId", ""),
                        o.optString("label", "")));
            }
        } catch (Exception ignored) {
        }
        return out;
    }

    public static String activeSessionId() {
        String active = prefs().getString(KEY_ACTIVE, null);
        if (!TextUtils.isEmpty(active)) {
            return active;
        }
        String tiny = BayunApplication.tinyDB != null
                ? BayunApplication.tinyDB.getString("BayunSessionId") : null;
        if (!TextUtils.isEmpty(tiny)) {
            return tiny;
        }
        return prefs().getString("BayunSessionId", null);
    }

    private static void save(List<Account> accounts, String activeSessionId) {
        try {
            JSONArray arr = new JSONArray();
            for (Account a : accounts) {
                JSONObject o = new JSONObject();
                o.put("sessionId", a.sessionId);
                o.put("orgName", a.orgName);
                o.put("orgMemberId", a.orgMemberId);
                o.put("label", a.label);
                arr.put(o);
            }
            SharedPreferences.Editor ed = prefs().edit()
                    .putString(KEY_ACCOUNTS, arr.toString());
            if (!TextUtils.isEmpty(activeSessionId)) {
                ed.putString(KEY_ACTIVE, activeSessionId)
                        .putString("BayunSessionId", activeSessionId);
                if (BayunApplication.tinyDB != null) {
                    BayunApplication.tinyDB.putString("BayunSessionId", activeSessionId);
                }
            } else {
                ed.remove(KEY_ACTIVE);
            }
            ed.apply();
        } catch (Exception ignored) {
        }
    }

    public static void migrateLegacySingleSessionIfNeeded() {
        if (!accounts().isEmpty()) {
            return;
        }
        boolean keep = BayunApplication.tinyDB == null
                || BayunApplication.tinyDB.getBoolean(Constants.SHARED_PREFERENCES_KEEP_SIGNED_IN, true);
        if (!keep) {
            return;
        }
        String sid = activeSessionId();
        if (TextUtils.isEmpty(sid)) {
            return;
        }
        String orgName = prefs().getString("orgName", "");
        String orgMemberId = prefs().getString("orgMemberId", "");
        List<Account> list = new ArrayList<>();
        list.add(new Account(sid, orgName, orgMemberId, null));
        save(list, sid);
    }

    public static void upsertAccount(String sessionId, String orgName, String orgMemberId, boolean staySignedIn) {
        if (TextUtils.isEmpty(sessionId) || !staySignedIn) {
            if (!TextUtils.isEmpty(sessionId)) {
                BayunSDK.Companion.getInstance().setSessionId(sessionId);
            }
            return;
        }
        migrateLegacySingleSessionIfNeeded();

        String resolvedOrg = orgName;
        String resolvedMember = orgMemberId;
        try {
            if (TextUtils.isEmpty(resolvedOrg)) {
                resolvedOrg = BayunSDK.Companion.getInstance().getValueFromStorage("orgName", sessionId);
            }
            if (TextUtils.isEmpty(resolvedMember)) {
                resolvedMember = BayunSDK.Companion.getInstance().getValueFromStorage("orgMemberId", sessionId);
            }
        } catch (Throwable ignored) {
        }

        List<Account> next = new ArrayList<>();
        for (Account a : accounts()) {
            boolean sameIdentity = !TextUtils.isEmpty(resolvedOrg) && !TextUtils.isEmpty(resolvedMember)
                    && a.orgName.toLowerCase(Locale.US).equals(resolvedOrg.toLowerCase(Locale.US))
                    && a.orgMemberId.toLowerCase(Locale.US).equals(resolvedMember.toLowerCase(Locale.US));
            if (sameIdentity || a.sessionId.equals(sessionId)) {
                continue;
            }
            next.add(a);
        }
        next.add(0, new Account(sessionId, resolvedOrg, resolvedMember, null));
        while (next.size() > MAX_ACCOUNTS) {
            next.remove(next.size() - 1);
        }
        save(next, sessionId);
        applyActive(sessionId);
        if (BayunApplication.tinyDB != null) {
            BayunApplication.tinyDB.putString(Constants.SHARED_PREFERENCES_IS_BAYUN_LOGGED_IN, Constants.YES);
        }
    }

    public static boolean switchToSessionId(String sessionId) {
        if (TextUtils.isEmpty(sessionId)) {
            return false;
        }
        Account selected = null;
        List<Account> rest = new ArrayList<>();
        for (Account a : accounts()) {
            if (a.sessionId.equals(sessionId)) {
                selected = a;
            } else {
                rest.add(a);
            }
        }
        if (selected == null) {
            return false;
        }
        rest.add(0, selected);
        save(rest, sessionId);
        applyActive(sessionId);
        return true;
    }

    public static void removeAccount(String sessionId) {
        if (TextUtils.isEmpty(sessionId)) {
            return;
        }
        List<Account> kept = new ArrayList<>();
        for (Account a : accounts()) {
            if (!a.sessionId.equals(sessionId)) {
                kept.add(a);
            }
        }
        String active = activeSessionId();
        String next = sessionId.equals(active)
                ? (kept.isEmpty() ? null : kept.get(0).sessionId)
                : active;
        save(kept, next);
        if (!TextUtils.isEmpty(next)) {
            applyActive(next);
        }
    }

    public static void removeAllAccounts() {
        save(new ArrayList<>(), null);
        prefs().edit().remove("BayunSessionId").apply();
        if (BayunApplication.tinyDB != null) {
            BayunApplication.tinyDB.putString("BayunSessionId", null);
        }
    }

    private static void applyActive(String sessionId) {
        BayunSDK.Companion.getInstance().setSessionId(sessionId);
        prefs().edit()
                .putString("BayunSessionId", sessionId)
                .putString(KEY_ACTIVE, sessionId)
                .apply();
        if (BayunApplication.tinyDB != null) {
            BayunApplication.tinyDB.putString("BayunSessionId", sessionId);
        }
        try {
            String orgName = BayunSDK.Companion.getInstance().getValueFromStorage("orgName", sessionId);
            String orgMemberId = BayunSDK.Companion.getInstance().getValueFromStorage("orgMemberId", sessionId);
            SharedPreferences.Editor ed = prefs().edit();
            if (!TextUtils.isEmpty(orgName)) {
                ed.putString("orgName", orgName).putString("ORG_NAME", orgName).putString("companyName", orgName);
            }
            if (!TextUtils.isEmpty(orgMemberId)) {
                ed.putString("orgMemberId", orgMemberId)
                        .putString("ORG_MEMBER_ID", orgMemberId)
                        .putString("companyEmployeeId", orgMemberId);
            }
            ed.apply();
        } catch (Throwable ignored) {
        }
        try {
            BayunSessionCoordinator.prepareForAdminPortal();
        } catch (Throwable ignored) {
        }
    }

    public static void presentSwitcher(Context context,
                                       Runnable onAddAccount,
                                       Runnable onLogoutAll,
                                       SwitchCallback onDidSwitch) {
        migrateLegacySingleSessionIfNeeded();
        List<Account> list = accounts();
        String active = activeSessionId();
        if (list.isEmpty()) {
            new AlertDialog.Builder(context)
                    .setTitle("Accounts")
                    .setMessage("Turn on “Keep Me Signed In” when you sign in to switch between accounts.")
                    .setPositiveButton(android.R.string.ok, null)
                    .show();
            return;
        }

        CharSequence[] items = new CharSequence[list.size()];
        for (int i = 0; i < list.size(); i++) {
            Account a = list.get(i);
            String title = TextUtils.isEmpty(a.orgName) ? a.label : (a.label + " · " + a.orgName);
            if (a.sessionId.equals(active)) {
                title = title + " ✓";
            }
            items[i] = title;
        }

        AlertDialog.Builder builder = new AlertDialog.Builder(context).setTitle("Accounts");
        builder.setItems(items, (dialog, which) -> {
            Account a = list.get(which);
            if (a.sessionId.equals(active)) {
                return;
            }
            if (switchToSessionId(a.sessionId) && onDidSwitch != null) {
                onDidSwitch.onSwitched(a);
            }
        });

        boolean atCapacity = list.size() >= MAX_ACCOUNTS;
        builder.setNeutralButton(
                atCapacity ? ("Add account (max " + MAX_ACCOUNTS + ")") : "Add account",
                (d, w) -> {
                    if (!atCapacity && onAddAccount != null) {
                        onAddAccount.run();
                    }
                });
        if (list.size() > 1 && onLogoutAll != null) {
            builder.setNegativeButton("Log out of all accounts", (d, w) -> onLogoutAll.run());
        }
        builder.setPositiveButton(android.R.string.cancel, null);
        builder.show();
    }
}
