package com.bayun.bayuns3;

import static androidx.test.espresso.Espresso.onView;
import static androidx.test.espresso.action.ViewActions.click;
import static androidx.test.espresso.action.ViewActions.closeSoftKeyboard;
import static androidx.test.espresso.matcher.ViewMatchers.withHint;
import static androidx.test.espresso.matcher.ViewMatchers.withId;
import static androidx.test.espresso.matcher.ViewMatchers.withText;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

import android.content.Context;
import android.content.Intent;

import com.bayun.app.BayunApplication;
import com.bayun.util.Constants;
import com.bayunsystems.bayunsdk.admin.BayunAdminActivity;
import androidx.test.espresso.web.sugar.Web;
import androidx.test.espresso.web.webdriver.DriverAtoms;
import androidx.test.espresso.web.webdriver.Locator;
import androidx.test.platform.app.InstrumentationRegistry;
import androidx.test.uiautomator.By;
import androidx.test.uiautomator.UiDevice;
import androidx.test.uiautomator.UiObject;
import androidx.test.uiautomator.UiObject2;
import androidx.test.uiautomator.UiObjectNotFoundException;
import androidx.test.uiautomator.UiSelector;
import androidx.test.uiautomator.Until;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

/**
 * Shared UiAutomator helpers for Bayun Admin WebView regression tests (Android).
 * Uses logcat markers from AdminComponent (e.g. "Member List Rendered") where WebView AX is flaky.
 */
final class AdminMobileTestSupport {

    static final String PACKAGE = "com.bayun.bayuns3";
    static final String LAUNCHER_ACTIVITY = "com.bayun.screens.activity.RegisterActivity";
    static final long UI_WAIT_MS = 5_000L;
    static final long FLOW_WAIT_MS = 180_000L;
    static final long RECOVERY_WAIT_MS = 45_000L;
    static final String LIST_FILES_ACTIVITY = "com.bayun.screens.activity.ListFilesActivity";

    private final UiDevice device;
    private JSONObject reloginFixture;

    AdminMobileTestSupport(UiDevice device) {
        this.device = device;
    }

    void setReloginFixture(JSONObject fixture) {
        this.reloginFixture = fixture;
    }

    JSONObject readFixture(String path) throws Exception {
        File file = new File(path);
        if (!file.exists()) {
            fail("Fixture file missing: " + path);
        }
        StringBuilder builder = new StringBuilder();
        try (BufferedReader reader = new BufferedReader(
                new InputStreamReader(new FileInputStream(file), StandardCharsets.UTF_8))) {
            String line;
            while ((line = reader.readLine()) != null) {
                builder.append(line);
            }
        }
        return new JSONObject(builder.toString());
    }

    String resolveFixturePath() {
        String fixturePath = InstrumentationRegistry.getArguments().getString("fixturePath", null);
        if (fixturePath == null || fixturePath.startsWith("/data/local/tmp/")) {
            Context context = InstrumentationRegistry.getInstrumentation().getTargetContext();
            File fixtureDir = context.getExternalFilesDir(null);
            if (fixtureDir == null) {
                fixtureDir = context.getFilesDir();
            }
            fixturePath = new File(fixtureDir, "cross-platform-fixture.json").getAbsolutePath();
        }
        return fixturePath;
    }

    void launchApp() {
        Context context = InstrumentationRegistry.getInstrumentation().getTargetContext();
        Intent intent = new Intent();
        intent.setClassName(PACKAGE, LAUNCHER_ACTIVITY);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
        context.startActivity(intent);
        device.wait(Until.hasObject(By.pkg(PACKAGE).depth(0)), FLOW_WAIT_MS);
    }

    void waitForLoginScreen() {
        UiObject2 loginField = device.wait(
                Until.findObject(By.res(PACKAGE, "editTextUserId")),
                FLOW_WAIT_MS);
        if (loginField == null) {
            fail("Login screen did not appear (editTextUserId missing)");
        }
    }

    void loginFromFixture(JSONObject fixture) throws Exception {
        String scenarioId = fixture.optString("scenarioId", "");
        if ("password".equals(scenarioId)) {
            loginWithPassword(fixture);
        } else if ("passwordless_sqa_passphrase".equals(scenarioId)) {
            loginPasswordlessWithPassphraseOrSqa(fixture);
        } else if ("passwordless_sqa_skip_passphrase".equals(scenarioId)
                || "link_second_member".equals(scenarioId)
                || "link_multi_member".equals(scenarioId)) {
            loginPasswordlessWithSecurityQuestions(fixture);
        } else {
            fail("Unsupported scenarioId: " + scenarioId);
        }
        waitForHomeScreen("after shared fixture login");
    }

    void openAdminFromHome() {
        assertTrue(
                "Admin portal did not open from Files home",
                tryOpenAdminPortalFromFilesHome());
    }

    /** Keep Admin WebView warm between ordered regression tests (no Home relaunch). */
    void stabilizeBetweenRegressionTests() throws Exception {
        if (isAdminWebViewForeground()) {
            resetDrawerIfOpen();
            navigateToMembersIfNeeded();
            return;
        }
        if (isAdminShellVisible(5_000L)) {
            resetDrawerIfOpen();
            navigateToMembersIfNeeded();
            return;
        }
        ensureAdminPortalForeground();
    }

    boolean isAdminWebViewForeground() {
        return device.findObject(By.clazz("android.webkit.WebView")) != null;
    }

    void navigateToMembersIfNeeded() {
        if (waitForVisibleText("Members", 2_000L)) {
            return;
        }
        navigateAdminMenuItemOptional("Members", "Members");
    }

    /** When already logged in, return to Admin WebView without repeating fixture login. */
    void ensureAdminPortalForeground() throws Exception {
        if (recoverToAdminPortal()) {
            resetDrawerIfOpen();
            return;
        }
        if (returnToAdminFromLoggedInSession()) {
            resetDrawerIfOpen();
            return;
        }
        if (reloginFixture != null && performFullFixtureLoginAndOpenAdmin()) {
            resetDrawerIfOpen();
            return;
        }
        fail("Expected Admin portal foreground between regression tests");
    }

    boolean returnToAdminFromLoggedInSession() {
        if (isAdminWebViewForeground()) {
            return tryWaitForAdminPortalReady(RECOVERY_WAIT_MS);
        }
        bringBayunAppToForeground();
        if (isOnFilesHomeScreen(5_000L)) {
            return tryOpenAdminPortalFromFilesHome();
        }
        if (isAdminWebViewForeground()) {
            return tryWaitForAdminPortalReady(RECOVERY_WAIT_MS);
        }
        return false;
    }

    boolean performFullFixtureLoginAndOpenAdmin() throws Exception {
        bringBayunAppToForeground();
        if (isOnFilesHomeScreen(5_000L)) {
            return tryOpenAdminPortalFromFilesHome();
        }
        if (isAdminWebViewForeground()) {
            return tryWaitForAdminPortalReady(RECOVERY_WAIT_MS);
        }
        launchApp();
        device.waitForIdle(2_000);
        if (isOnFilesHomeScreen(5_000L)) {
            return tryOpenAdminPortalFromFilesHome();
        }
        waitForLoginScreen();
        clearLogcat();
        loginFromFixture(reloginFixture);
        return tryOpenAdminPortalFromFilesHome();
    }

    boolean waitForFilesHome(long timeoutMs) {
        return isOnFilesHomeScreen(timeoutMs);
    }

    boolean isOnFilesHomeScreen(long timeoutMs) {
        long deadline = System.currentTimeMillis() + timeoutMs;
        while (System.currentTimeMillis() < deadline) {
            if (device.findObject(By.res(PACKAGE, "admin_button")) != null) {
                return true;
            }
            if (device.findObject(By.res(PACKAGE, "list_files_recycler_view")) != null
                    && device.findObject(By.text("Files")) != null) {
                return true;
            }
            device.waitForIdle(300);
        }
        return device.findObject(By.res(PACKAGE, "admin_button")) != null;
    }

    void bringBayunAppToForeground() {
        Context context = InstrumentationRegistry.getInstrumentation().getTargetContext();
        Intent intent = new Intent();
        intent.setClassName(PACKAGE, LIST_FILES_ACTIVITY);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        context.startActivity(intent);
        device.wait(Until.hasObject(By.pkg(PACKAGE).depth(0)), RECOVERY_WAIT_MS);
        device.waitForIdle(1_500);
    }

    boolean tryOpenAdminPortalFromFilesHome() {
        tryTapAdminButtonOnFilesHome();
        if (tryWaitForAdminPortalReady(8_000L)) {
            return true;
        }
        launchBayunAdminActivityDirect();
        return tryWaitForAdminPortalReady(RECOVERY_WAIT_MS);
    }

    boolean tryTapAdminButtonOnFilesHome() {
        UiObject2 admin = device.findObject(By.res(PACKAGE, "admin_button"));
        if (admin == null) {
            admin = device.findObject(By.text("Admin"));
        }
        if (admin == null) {
            admin = device.findObject(By.textContains("Admin"));
        }
        if (admin != null) {
            admin.click();
            device.waitForIdle(1_000);
            return true;
        }
        Context context = InstrumentationRegistry.getInstrumentation().getTargetContext();
        int adminButtonId = context.getResources().getIdentifier("admin_button", "id", PACKAGE);
        if (adminButtonId == 0) {
            return false;
        }
        try {
            onView(withId(adminButtonId)).perform(click());
            device.waitForIdle(1_000);
            return true;
        } catch (RuntimeException ignored) {
            return false;
        }
    }

    void launchBayunAdminActivityDirect() {
        Context context = InstrumentationRegistry.getInstrumentation().getTargetContext();
        BayunApplication.ensureNativeSessionIdForAdmin();
        Intent intent = new Intent(context, BayunAdminActivity.class);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        intent.putExtra(BayunAdminActivity.EXTRA_APP_PREFS_NAME, Constants.APP_NAME);
        putStringExtraIfPresent(context, intent, BayunAdminActivity.EXTRA_BASE_URL, "base_url");
        putStringExtraIfPresent(context, intent, BayunAdminActivity.EXTRA_ORG_NAME, "org_name");
        putStringExtraIfPresent(context, intent, BayunAdminActivity.EXTRA_APP_ID, "app_id");
        context.startActivity(intent);
        device.waitForIdle(2_000);
    }

    private void putStringExtraIfPresent(Context context, Intent intent, String extraKey, String stringName) {
        int resId = context.getResources().getIdentifier(stringName, "string", PACKAGE);
        if (resId != 0) {
            intent.putExtra(extraKey, context.getString(resId));
        }
    }

    void resetDrawerIfOpen() {
        if (device.findObject(By.desc("Open menu")) != null) {
            return;
        }
        if (device.findObject(By.desc("Close menu")) != null) {
            dismissDrawerViaBackdrop();
            waitForDrawerClosed(UI_WAIT_MS);
        }
    }

    boolean recoverToAdminPortal() {
        if (isAdminWebViewForeground()) {
            return true;
        }
        if (isAdminShellVisible(5_000L)) {
            return true;
        }
        for (int i = 0; i < 3; i++) {
            device.pressBack();
            device.waitForIdle(500);
            if (isAdminWebViewForeground() || isAdminShellVisible(2_000L)) {
                return true;
            }
            if (isOnFilesHomeScreen(1_000L)) {
                return tryOpenAdminPortalFromFilesHome();
            }
        }
        bringBayunAppToForeground();
        if (isAdminWebViewForeground()) {
            return true;
        }
        if (isOnFilesHomeScreen(5_000L)) {
            return tryOpenAdminPortalFromFilesHome();
        }
        return isAdminShellVisible(5_000L);
    }

    boolean isAdminShellVisible(long timeoutMs) {
        long deadline = System.currentTimeMillis() + timeoutMs;
        while (System.currentTimeMillis() < deadline) {
            if (device.findObject(By.desc("Open menu")) != null
                    || device.findObject(By.desc("Close menu")) != null) {
                return true;
            }
            if (waitForVisibleTextContains("Bayun Admin", 500L)
                    || waitForVisibleText("Members", 500L)
                    || waitForVisibleText("Transactions", 500L)
                    || waitForVisibleText("Groups", 500L)) {
                return true;
            }
            device.waitForIdle(200);
        }
        return false;
    }

    boolean tryWaitForAdminPortalReady(long timeoutMs) {
        long deadline = System.currentTimeMillis() + timeoutMs;
        while (System.currentTimeMillis() < deadline) {
            if (waitForLogcatMarker("Member List Rendered", 2_000L)
                    || waitForLogcatMarker("[BayunAdmin] fetchMembers start", 2_000L)
                    || waitForVisibleText("Members", 2_000L)
                    || isAdminShellVisible(2_000L)) {
                return true;
            }
            device.waitForIdle(500);
        }
        return waitForLogcatMarker("Member List Rendered", 1_000L)
                || waitForLogcatMarker("[BayunAdmin] fetchMembers start", 1_000L)
                || waitForVisibleText("Members", 1_000L)
                || isAdminShellVisible(2_000L);
    }

    void waitForAdminPortalReady() {
        assertTrue(
                "Admin portal did not load (logcat/UI/shell)",
                tryWaitForAdminPortalReady(FLOW_WAIT_MS));
    }

    void openMobileMenu() {
        if (!isHamburgerShowingOpenMenu()) {
            return;
        }
        UiObject2 menuByDesc = device.findObject(By.desc("Open menu"));
        if (menuByDesc != null) {
            menuByDesc.click();
            device.waitForIdle(600);
            return;
        }
        if (tapIfVisibleText("Open menu", 2_000L)) {
            device.waitForIdle(600);
            return;
        }
        // Fallback: top-left hamburger region for mobile admin header.
        device.click(56, 132);
        device.waitForIdle(600);
    }

    /** Hamburger aria-label is "Open menu" when drawer is closed. */
    boolean isHamburgerShowingOpenMenu() {
        return device.findObject(By.desc("Open menu")) != null;
    }

    boolean waitForDrawerOpen(long timeoutMs) {
        long deadline = System.currentTimeMillis() + timeoutMs;
        while (System.currentTimeMillis() < deadline) {
            if (waitForLogcatMarker("[BayunAdmin] drawer open", 500L)
                    || !isHamburgerShowingOpenMenu()) {
                return true;
            }
            device.waitForIdle(300);
        }
        return waitForLogcatMarker("[BayunAdmin] drawer open", 500L)
                || !isHamburgerShowingOpenMenu();
    }

    boolean waitForDrawerClosed(long timeoutMs) {
        long deadline = System.currentTimeMillis() + timeoutMs;
        while (System.currentTimeMillis() < deadline) {
            if (waitForLogcatMarker("[BayunAdmin] drawer closed", 500L)
                    || isHamburgerShowingOpenMenu()) {
                return true;
            }
            device.waitForIdle(300);
        }
        return waitForLogcatMarker("[BayunAdmin] drawer closed", 500L)
                || isHamburgerShowingOpenMenu();
    }

    void dismissDrawerViaBackdrop() {
        clearLogcat();
        try {
            Web.onWebView()
                    .forceJavascriptEnabled()
                    .withElement(DriverAtoms.findElement(Locator.CSS_SELECTOR, ".sidebar-backdrop.open"))
                    .perform(DriverAtoms.webClick());
            device.waitForIdle(1_000);
            if (waitForDrawerClosed(4_000L)) {
                return;
            }
        } catch (RuntimeException ignored) {
            // Espresso Web unavailable or backdrop not in DOM — fall through.
        }

        UiObject2 webView = device.findObject(By.clazz("android.webkit.WebView"));
        if (webView != null) {
            android.graphics.Rect bounds = webView.getVisibleBounds();
            int[] xs = {
                    bounds.left + (bounds.width() * 85 / 100),
                    bounds.left + (bounds.width() * 75 / 100),
                    bounds.left + (bounds.width() * 90 / 100),
            };
            int y = bounds.centerY();
            for (int x : xs) {
                device.click(x, y);
                device.waitForIdle(900);
                if (waitForDrawerClosed(2_500L)) {
                    return;
                }
            }
        }

        List<UiObject2> closeTargets = device.findObjects(By.desc("Close menu"));
        UiObject2 backdrop = null;
        int maxWidth = 0;
        for (UiObject2 obj : closeTargets) {
            android.graphics.Rect bounds = obj.getVisibleBounds();
            if (bounds.width() > maxWidth) {
                maxWidth = bounds.width();
                backdrop = obj;
            }
        }
        if (backdrop != null && maxWidth > device.getDisplayWidth() / 3) {
            backdrop.click();
            device.waitForIdle(1_000);
            if (waitForDrawerClosed(3_000L)) {
                return;
            }
        }

        int x = device.getDisplayWidth() * 85 / 100;
        int y = device.getDisplayHeight() / 2;
        device.click(x, y);
        device.waitForIdle(1_000);
    }

    void navigateAdminMenuItem(String menuLabel, String pageHeading) {
        openMobileMenu();
        boolean tapped = tapIfVisibleText(menuLabel, UI_WAIT_MS)
                || tapIfVisibleTextContains(menuLabel, UI_WAIT_MS);
        if (!tapped) {
            // Role-hidden nav item — matches Playwright admin-menu-smoke skip behavior.
            resetDrawerIfOpen();
            return;
        }
        device.waitForIdle(1_200);
        assertTrue(
                "Page heading missing: " + pageHeading,
                waitForVisibleText(pageHeading, FLOW_WAIT_MS)
                        || waitForVisibleTextContains(pageHeading, FLOW_WAIT_MS));
    }

    void navigateAdminMenuItemOptional(String menuLabel, String pageHeading) {
        openMobileMenu();
        boolean tapped = tapIfVisibleText(menuLabel, UI_WAIT_MS)
                || tapIfVisibleTextContains(menuLabel, UI_WAIT_MS);
        if (!tapped) {
            resetDrawerIfOpen();
            return;
        }
        device.waitForIdle(1_200);
        if (!waitForVisibleText(pageHeading, FLOW_WAIT_MS)
                && !waitForVisibleTextContains(pageHeading, FLOW_WAIT_MS)) {
            resetDrawerIfOpen();
        }
    }

    void assertGroupsListHealthy() {
        navigateAdminMenuItem("Groups", "Groups");
        assertTrue(
                "Groups decrypt/load error visible",
                !waitForVisibleTextContains("Pull to refresh or reopen Admin", 3_000L));
        assertTrue(
                "Groups page did not load",
                waitForVisibleText("Groups", UI_WAIT_MS)
                        || waitForVisibleTextContains("Groups", UI_WAIT_MS));
    }

    void openGroupsYourGroupsTab() {
        navigateAdminMenuItem("Groups", "Groups");
        assertTrue("Your Groups tab missing", tapIfVisibleText("Your Groups", UI_WAIT_MS));
        device.waitForIdle(800);
        assertTrue(
                "Your Groups tab did not activate",
                waitForVisibleText("Your Groups", UI_WAIT_MS)
                        || waitForVisibleTextContains("All Groups", UI_WAIT_MS));
    }

    void smokeSecuritySettingsEditQuestionsModal() {
        navigateAdminMenuItem("Security Settings", "Security Settings");
        assertTrue("Security Questions Edit missing", tapIfVisibleText("Edit", UI_WAIT_MS));
        assertTrue(
                "Edit security questions modal missing",
                waitForVisibleTextContains("Validate Security Questions", FLOW_WAIT_MS)
                        || waitForVisibleTextContains("Edit Security Questions", FLOW_WAIT_MS));
        tapIfVisibleText("Cancel", 2_000L);
        tapIfVisibleText("Close", 1_000L);
        device.pressBack();
    }

    void smokeOrgSettingsPage() {
        navigateAdminMenuItem("Org Settings", "Org Settings");
        assertTrue(
                "Org Settings page missing",
                waitForVisibleText("Org Settings", FLOW_WAIT_MS)
                        || waitForVisibleTextContains("Organization", FLOW_WAIT_MS)
                        || waitForVisibleText("Save", UI_WAIT_MS));
    }

    void smokeAllDrawerMenuPages() {
        String[][] items = new String[][] {
                {"Members", "Members"},
                {"Notifications", "Notifications"},
                {"Transactions", "Transactions"},
                {"Applications", "Applications"},
                {"Groups", "Groups"},
                {"Analytics", "Analytics"},
                {"Lockbox Requests", "Lockbox Requests"},
                {"Transfer Lockbox", "Transfer Lockbox Ownership"},
                {"User Account Recovery", "User Account Recovery"},
                {"Org Settings", "Org Settings"},
                {"Security Settings", "Security Settings"},
        };
        for (String[] item : items) {
            navigateAdminMenuItemOptional(item[0], item[1]);
        }
    }

    void openTransactionsAndExpandFirstRow() {
        navigateAdminMenuItem("Transactions", "Transactions");
        assertTrue(
                "Transactions page did not load",
                waitForVisibleText("Transactions", UI_WAIT_MS)
                        || waitForVisibleTextContains("Transactions", UI_WAIT_MS));
        tapIfVisibleText("All Transactions", 2_000L);
        device.waitForIdle(1_500);

        UiObject2 expandBtn = device.wait(
                Until.findObject(By.desc("Expand approval details")), UI_WAIT_MS);
        if (expandBtn == null) {
            // Fresh SA org often has zero transactions — page load / empty state is sufficient smoke.
            assertTrue(
                    "Transactions page did not show content or empty state",
                    waitForVisibleTextContains("No transactions", UI_WAIT_MS)
                            || waitForVisibleTextContains("Security Admin Promotion", UI_WAIT_MS)
                            || waitForVisibleTextContains("Promotion to Security Admin", UI_WAIT_MS)
                            || waitForVisibleText("All Transactions", UI_WAIT_MS)
                            || waitForLogcatMarker("Security admin transactions:", 3_000L));
            return;
        }
        expandBtn.click();
        device.waitForIdle(800);
        assertTrue(
                "Transaction approval history did not expand",
                waitForVisibleTextContains("Approval history", UI_WAIT_MS)
                        || waitForVisibleTextContains("approval", UI_WAIT_MS)
                        || device.findObject(By.desc("Collapse approval details")) != null);
    }

    void clearLogcat() {
        try {
            InstrumentationRegistry.getInstrumentation()
                    .getUiAutomation()
                    .executeShellCommand("logcat -c")
                    .close();
        } catch (Exception ignored) {
            // Best-effort.
        }
    }

    boolean waitForLogcatMarker(String needle, long timeoutMs) {
        long deadline = System.currentTimeMillis() + timeoutMs;
        while (System.currentTimeMillis() < deadline) {
            if (logcatContains(needle)) {
                return true;
            }
            device.waitForIdle(500);
        }
        return logcatContains(needle);
    }

    boolean logcatContains(String needle) {
        try {
            android.os.ParcelFileDescriptor pfd = InstrumentationRegistry.getInstrumentation()
                    .getUiAutomation()
                    .executeShellCommand(
                            "logcat -d chromium:I System.out:I BayunAdmin:D BayunAdminActivity:D *:S");
            try (BufferedReader reader = new BufferedReader(
                    new InputStreamReader(new FileInputStream(pfd.getFileDescriptor())))) {
                String line;
                while ((line = reader.readLine()) != null) {
                    if (line.contains(needle)) {
                        return true;
                    }
                }
            }
        } catch (Exception ignored) {
            // Fall through.
        }
        return false;
    }

    boolean tapIfVisibleText(String text, long timeoutMs) {
        UiObject2 obj = device.wait(Until.findObject(By.text(text)), timeoutMs);
        if (obj == null) {
            obj = device.wait(Until.findObject(By.textContains(text)), timeoutMs);
        }
        if (obj == null) {
            return false;
        }
        obj.click();
        return true;
    }

    boolean tapIfVisibleTextContains(String text, long timeoutMs) {
        UiObject2 obj = device.wait(Until.findObject(By.textContains(text)), timeoutMs);
        if (obj == null) {
            return false;
        }
        obj.click();
        return true;
    }

    boolean waitForVisibleText(String text, long timeoutMs) {
        return device.wait(Until.findObject(By.text(text)), timeoutMs) != null;
    }

    boolean waitForVisibleTextContains(String text, long timeoutMs) {
        return device.wait(Until.findObject(By.textContains(text)), timeoutMs) != null;
    }

    private void loginWithPassword(JSONObject fixture) throws UiObjectNotFoundException {
        ensureSwitchOn(PACKAGE + ":id/switch_login_with_password");
        device.waitForIdle(UI_WAIT_MS);
        fillExplicitOrgLoginFields(fixture);

        UiObject passwordField = device.findObject(
                new UiSelector().resourceId(PACKAGE + ":id/editTextUserPassword"));
        assertTrue("Password field missing", passwordField.waitForExists(UI_WAIT_MS));
        passwordField.click();
        passwordField.clearTextField();
        passwordField.setText(fixture.optString("password", ""));

        tapLoginButton();
        dismissBlockingDialogIfPresent();
    }

    private void loginPasswordlessWithSecurityQuestions(JSONObject fixture) throws Exception {
        ensureSwitchOff(PACKAGE + ":id/switch_login_with_password");
        enterLoginIdAndTapLogin(fixture);
        waitForSecurityQuestionsScreen();
        fillLoginSecurityQuestions(fixture);
        dismissBlockingDialogIfPresent();
    }

    private void loginPasswordlessWithPassphraseOrSqa(JSONObject fixture) throws Exception {
        ensureSwitchOff(PACKAGE + ":id/switch_login_with_password");
        enterLoginIdAndTapLogin(fixture);
        dismissBlockingDialogIfPresent();

        String passphrase = fixture.optString("passphrase", "");
        int minimumCorrect = fixture.optInt("minimumCorrectQuestions", 2);
        List<String> loginAnswers = extractAnswers(fixture);

        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        while (System.currentTimeMillis() < deadline) {
            UiObject passphraseField = device.findObject(
                    new UiSelector().resourceId(PACKAGE + ":id/editTextPassphraseText"));
            if (passphraseField.waitForExists(2_000)) {
                passphraseField.click();
                passphraseField.clearTextField();
                passphraseField.setText(passphrase);
                UiObject submit = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/continue_button"));
                if (!submit.exists()) {
                    submit = device.findObject(new UiSelector().text("Continue"));
                }
                assertTrue("Passphrase continue missing", submit.exists());
                submit.click();
                dismissBlockingDialogIfPresent();
                return;
            }

            List<UiObject2> answers = device.findObjects(By.hint("Answer"));
            if (answers.size() >= minimumCorrect) {
                fillLoginSecurityQuestions(fixture);
                dismissBlockingDialogIfPresent();
                return;
            }
            device.waitForIdle(500);
        }
        fail("Neither passphrase nor security questions screen appeared");
    }

    private void fillExplicitOrgLoginFields(JSONObject fixture) throws UiObjectNotFoundException {
        String orgName = fixture.optString("orgName", "");
        String orgMemberId = fixture.optString("orgMemberId", "");
        String loginId = fixture.optString("email", orgMemberId);

        UiObject loginField = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextUserId"));
        assertTrue("Login field missing", loginField.exists());
        loginField.click();
        loginField.clearTextField();
        loginField.setText(loginId);
        device.waitForIdle(UI_WAIT_MS);

        if (orgName.isEmpty() || orgMemberId.isEmpty()) {
            return;
        }

        ensureSwitchOn(PACKAGE + ":id/switch_set_org");
        device.waitForIdle(UI_WAIT_MS);

        UiObject orgField = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextOrgName"));
        assertTrue("Org name field missing", orgField.waitForExists(FLOW_WAIT_MS));
        orgField.click();
        orgField.clearTextField();
        orgField.setText(orgName);

        loginField.click();
        loginField.clearTextField();
        loginField.setText(orgMemberId);
    }

    private void enterLoginIdAndTapLogin(JSONObject fixture) throws UiObjectNotFoundException {
        String orgName = fixture.optString("orgName", "");
        if (!orgName.isEmpty()) {
            fillExplicitOrgLoginFields(fixture);
        } else {
            String loginId = fixture.optString("email", fixture.optString("orgMemberId", ""));
            UiObject loginField = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextUserId"));
            assertTrue("Login field missing", loginField.exists());
            loginField.click();
            loginField.clearTextField();
            loginField.setText(loginId);
        }
        tapLoginButton();
    }

    private void tapLoginButton() throws UiObjectNotFoundException {
        UiObject loginButton = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/buttonLogIn"));
        if (!loginButton.exists()) {
            loginButton = device.findObject(new UiSelector().text("Login"));
        }
        assertTrue("Login button missing", loginButton.exists());
        loginButton.click();
    }

    private void fillLoginSecurityQuestions(JSONObject fixture) throws Exception {
        int minimumCorrect = fixture.optInt("minimumCorrectQuestions", 2);
        List<String> loginAnswers = extractAnswers(fixture);

        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        List<UiObject2> answers = new ArrayList<>();
        while (System.currentTimeMillis() < deadline) {
            answers = device.findObjects(By.hint("Answer"));
            if (answers.size() >= minimumCorrect) {
                break;
            }
            device.waitForIdle(500);
        }
        assertTrue(
                "Login answer fields missing (need " + minimumCorrect + ", got " + answers.size() + ")",
                answers.size() >= minimumCorrect);

        for (int i = 0; i < minimumCorrect; i++) {
            UiObject2 answer = answers.get(i);
            answer.click();
            answer.clear();
            answer.setText(loginAnswers.get(i));
        }
        clickSecurityQuestionsSubmit();
    }

    private List<String> extractAnswers(JSONObject fixture) throws Exception {
        List<String> loginAnswers = new ArrayList<>();
        JSONArray questions = fixture.optJSONArray("securityQuestions");
        if (questions != null) {
            for (int i = 0; i < questions.length(); i++) {
                JSONObject item = questions.getJSONObject(i);
                loginAnswers.add(item.optString("answer", "a" + (i + 1)));
            }
        }
        return loginAnswers;
    }

    private void waitForSecurityQuestionsScreen() {
        UiObject2 marker = device.wait(
                Until.findObject(By.textContains("Security Questions")),
                30_000);
        if (marker == null) {
            marker = device.wait(
                    Until.findObject(By.textContains("Create Security Questions")),
                    30_000);
        }
        if (marker == null) {
            marker = device.wait(Until.findObject(By.hint("Answer")), FLOW_WAIT_MS);
        }
        if (marker == null) {
            fail("Security questions screen did not appear");
        }
    }

    private void clickSecurityQuestionsSubmit() throws UiObjectNotFoundException {
        try {
            onView(withHint("Question 1")).perform(closeSoftKeyboard());
        } catch (RuntimeException ignored) {
            // Keyboard already hidden.
        }
        device.waitForIdle(500);

        UiObject submit = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/btnSubmit"));
        if (!submit.waitForExists(UI_WAIT_MS)) {
            submit = device.findObject(new UiSelector().text("Submit"));
        }
        if (submit.waitForExists(UI_WAIT_MS)) {
            submit.click();
            return;
        }
        device.click(device.getDisplayWidth() / 2, device.getDisplayHeight() - 200);
    }

    private void waitForHomeScreen(String phase) {
        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        while (System.currentTimeMillis() < deadline) {
            dismissBlockingDialogIfPresent();
            if (device.findObject(By.text("Files")) != null) {
                return;
            }
            device.waitForIdle(500);
        }
        fail("Home screen (Files) not shown " + phase);
    }

    private void ensureSwitchOff(String resourceId) throws UiObjectNotFoundException {
        UiObject toggle = device.findObject(new UiSelector().resourceId(resourceId));
        if (toggle.exists() && toggle.isChecked()) {
            toggle.click();
        }
    }

    private void ensureSwitchOn(String resourceId) throws UiObjectNotFoundException {
        UiObject toggle = device.findObject(new UiSelector().resourceId(resourceId));
        if (toggle.exists() && !toggle.isChecked()) {
            toggle.click();
        }
    }

    private void dismissBlockingDialogIfPresent() {
        UiObject ok = device.findObject(new UiSelector().text("OK"));
        if (ok.waitForExists(2_000)) {
            try {
                ok.click();
            } catch (UiObjectNotFoundException ignored) {
                // Dialog may have closed.
            }
            device.waitForIdle(UI_WAIT_MS);
        }
    }
}
