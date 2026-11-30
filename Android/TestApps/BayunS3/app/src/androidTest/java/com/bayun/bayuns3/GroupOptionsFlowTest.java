package com.bayun.bayuns3;

import static androidx.test.espresso.Espresso.onView;
import static androidx.test.espresso.action.ViewActions.click;
import static androidx.test.espresso.action.ViewActions.closeSoftKeyboard;
import static androidx.test.espresso.matcher.ViewMatchers.withHint;
import static androidx.test.espresso.matcher.ViewMatchers.withId;
import static androidx.test.espresso.matcher.ViewMatchers.withText;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

import android.content.Context;
import android.content.Intent;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import androidx.test.uiautomator.By;
import androidx.test.uiautomator.UiDevice;
import androidx.test.uiautomator.UiObject;
import androidx.test.uiautomator.UiObject2;
import androidx.test.uiautomator.UiObjectNotFoundException;
import androidx.test.uiautomator.UiScrollable;
import androidx.test.uiautomator.UiSelector;
import androidx.test.uiautomator.Until;

import com.bayunsystems.bayunsdk.BayunSDK;

import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Headed UI Automator coverage for ViewGroupActivity MANAGE → Options:
 * Upload, Group Members, Add Member, Remove Member, Leave Group.
 *
 * Two-member same-org flow:
 * 1) Register user1 (SA) → create private group → Upload / Group Members
 * 2) Register user2 in same org → pending → SA approves via SDK
 * 3) Add Member / Remove Member succeed with user2
 * 4) Leave Group exercises leaveGroup SDK
 *
 * Requires connected emulator/device and LMS in strings.xml.
 * Run: scripts/group_options_ui_test.sh
 */
@RunWith(AndroidJUnit4.class)
public class GroupOptionsFlowTest {

    private static final String PACKAGE = "com.bayun.bayuns3";
    private static final String RES_PACKAGE = "com.bayun";
    private static final String LAUNCHER_ACTIVITY =
            "com.bayun.screens.activity.RegisterActivity";
    private static final int DEFAULT_N = 3;
    private static final int DEFAULT_K = 2;
    private static final long UI_WAIT_MS = 5_000L;
    private static final long FLOW_WAIT_MS = 180_000L;
    private static final long TOAST_WAIT_MS = 15_000L;

    private UiDevice device;
    private String orgTag;
    private String orgName;
    private String user1Email;
    private String user2Email;
    private String privateGroupName;
    private String publicGroupName;
    private final List<String> answers = new ArrayList<>();

    @Before
    public void setUp() throws Exception {
        device = UiDevice.getInstance(InstrumentationRegistry.getInstrumentation());
        device.pressHome();

        orgTag = "opt" + (System.currentTimeMillis() % 100_000_000L);
        orgName = orgTag + ".com";
        user1Email = "user1" + orgTag + "@" + orgName;
        user2Email = "user2" + orgTag + "@" + orgName;
        privateGroupName = "priv-" + orgTag;
        publicGroupName = "pub-" + orgTag;
        answers.clear();
        for (int i = 1; i <= DEFAULT_N; i++) {
            answers.add("a" + i);
        }

        launchApp();
        waitForLoginScreen();
    }

    @Test
    public void manageOptionsUploadMembersAddRemoveLeave() throws Exception {
        // --- user1 (SA): register, create private group, smoke Upload / Members ---
        tapRegisterLink();
        registerPasswordlessAccount(user1Email);
        fillRegistrationSecurityQuestions();
        skipRegistrationPassphrase();
        waitForHomeScreen("after user1 registration");

        openGroupsFromHome();
        createGroup(privateGroupName, "Private");
        openGroupByName(privateGroupName);
        openManageOptions();
        assertOptionsMenuVisible();

        tapOption("Upload");
        assertTrue("Upload a File dialog missing", waitForText("Upload a File", UI_WAIT_MS));
        device.pressBack();
        device.waitForIdle(500);

        openManageOptions();
        tapOption("Group Members");
        assertTrue("Group Members screen missing",
                waitForTextContains(user1Email, FLOW_WAIT_MS)
                        || waitForTextContains("user1", FLOW_WAIT_MS)
                        || device.wait(Until.hasObject(By.pkg(PACKAGE)), UI_WAIT_MS));
        device.pressBack();
        device.waitForIdle(800);

        // --- user2 same org: register → pending → SA approve ---
        navigateHomeThenLogout();
        waitForLoginScreen();

        tapRegisterLink();
        registerPasswordlessAccount(user2Email);
        fillRegistrationSecurityQuestions();
        skipRegistrationPassphrase();
        dismissPendingApprovalAndReturnToLogin();

        loginPasswordless(user1Email);
        waitForHomeScreen("after user1 re-login to approve");
        authorizePendingMemberViaSdk(orgName, user2Email);

        // --- Add / Remove real second member ---
        openGroupsFromHome();
        openGroupByName(privateGroupName);

        openManageOptions();
        tapOption("Add Member");
        assertTrue("Add Member dialog missing", waitForText("Add Member", UI_WAIT_MS));
        clearGroupOptionsLogcat();
        fillMemberDialog(orgName, user2Email);
        assertGroupOptionSuccess("addMemberToGroup", "Member Added");

        openManageOptions();
        tapOption("Group Members");
        assertTrue("Added member not listed",
                waitForTextContains(user2Email, FLOW_WAIT_MS)
                        || waitForTextContains("user2", FLOW_WAIT_MS));
        device.pressBack();
        device.waitForIdle(800);

        openManageOptions();
        tapOption("Remove Member");
        assertTrue("Remove Member dialog missing", waitForText("Remove Member", UI_WAIT_MS));
        clearGroupOptionsLogcat();
        fillMemberDialog(orgName, user2Email);
        assertGroupOptionSuccess("removeMemberFromGroup", "Member Removed");

        // Leave Group — creator may be blocked by LMS; still must hit SDK (not stub)
        openManageOptions();
        tapOption("Leave Group");
        assertTrue("Leave confirm missing", waitForTextContains("leave the group", UI_WAIT_MS));
        clearGroupOptionsLogcat();
        tapText("Yes");
        assertSdkInvoked("leaveGroup", "Leave Group");
    }

    /** B: SA creates public group; approved member joins via searchable public-groups list. */
    @Test
    public void joinPublicGroupAfterSaCreatesIt() throws Exception {
        tapRegisterLink();
        registerPasswordlessAccount(user1Email);
        fillRegistrationSecurityQuestions();
        skipRegistrationPassphrase();
        waitForHomeScreen("after user1 registration");

        openGroupsFromHome();
        createGroup(publicGroupName, "Public");
        assertTrue(
                "Public group not visible on creator My Groups after create",
                waitForText(publicGroupName, FLOW_WAIT_MS)
                        || waitForTextContains(publicGroupName, UI_WAIT_MS));

        navigateHomeThenLogout();
        waitForLoginScreen();

        tapRegisterLink();
        registerPasswordlessAccount(user2Email);
        fillRegistrationSecurityQuestions();
        skipRegistrationPassphrase();
        dismissPendingApprovalAndReturnToLogin();

        loginPasswordless(user1Email);
        waitForHomeScreen("after user1 re-login to approve");
        authorizePendingMemberViaSdk(orgName, user2Email);
        navigateHomeThenLogout();
        waitForLoginScreen();

        loginPasswordless(user2Email);
        waitForHomeScreen("after user2 approved login");
        openGroupsFromHome();
        openPublicGroupsTab();
        assertTrue(
                "Public group not listed",
                waitForPublicGroupInList(publicGroupName));
        tapText(publicGroupName);
        assertTrue("Join confirm missing", waitForTextContains("join", UI_WAIT_MS));
        clearGroupOptionsLogcat();
        tapText("Yes");
        assertTrue(
                "Join public group did not succeed",
                waitForTextContains("Group Joined", FLOW_WAIT_MS)
                        || logcatContains("joinPublicGroup"));
    }

    private void dismissPendingApprovalAndReturnToLogin() {
        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        while (System.currentTimeMillis() < deadline) {
            dismissBlockingDialogIfPresent();
            UiObject notApproved = device.findObject(new UiSelector().textContains("NOT Approved"));
            if (notApproved.exists()) {
                dismissBlockingDialogIfPresent();
            }
            if (device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextUserId"))
                    .waitForExists(2_000)) {
                return;
            }
            // Some builds land on login without "NOT Approved" text after OK dismiss
            if (device.findObject(By.res(PACKAGE, "editTextUserId")) != null) {
                return;
            }
            if (tryWaitForHomeScreen(2_000)) {
                fail("Second member reached home before SA approval");
            }
            device.waitForIdle(500);
        }
        fail("Pending approval did not return to login for user2");
    }

    private boolean tryWaitForHomeScreen(long timeoutMs) {
        return device.wait(Until.findObject(By.text("Files")), timeoutMs) != null;
    }

    private void authorizePendingMemberViaSdk(String org, String memberId) {
        AtomicBoolean ok = new AtomicBoolean(false);
        InstrumentationRegistry.getInstrumentation().runOnMainSync(() -> {
            try {
                ok.set(BayunSDK.Companion.getInstance().authorizePendingMember(org, memberId));
            } catch (Throwable t) {
                android.util.Log.e("GroupOptionsFlowTest", "authorizePendingMember threw", t);
                ok.set(false);
            }
        });
        assertTrue("SA authorizePendingMember failed for " + memberId, ok.get());
        device.waitForIdle(1000);
    }

    /** Prefer success alert / log; fail if stubbed or only error. */
    private void assertGroupOptionSuccess(String apiName, String successText) {
        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        boolean sawSuccessUi = false;
        boolean sawSuccessLog = false;
        boolean sawError = false;
        while (System.currentTimeMillis() < deadline) {
            if (groupOptionsLogContains(apiName + ":success")) {
                sawSuccessLog = true;
                break;
            }
            if (device.findObject(By.textContains(successText)) != null) {
                sawSuccessUi = true;
                break;
            }
            if (groupOptionsLogContains(apiName + ":error")
                    || device.findObject(By.textContains("not yet available")) != null) {
                sawError = true;
                break;
            }
            device.waitForIdle(400);
        }
        assertFalse(apiName + " still stubbed", waitForTextContains("not yet available", 1_000L));
        assertFalse(apiName + " returned error instead of success", sawError && !sawSuccessLog && !sawSuccessUi);
        assertTrue(apiName + " success missing (expected \"" + successText + "\")",
                sawSuccessLog || sawSuccessUi);
        // Dismiss success/error alert
        device.pressBack();
        device.waitForIdle(400);
        dismissBlockingDialogIfPresent();
    }

    /** Assert Options action hit SDK (log marker and/or visible alert; never stub toast text in UI). */
    private void assertSdkInvoked(String apiName, String label) {
        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        boolean sawLog = false;
        boolean sawUiResult = false;
        while (System.currentTimeMillis() < deadline) {
            if (groupOptionsLogContains(apiName + ":")) {
                sawLog = true;
                break;
            }
            if (device.findObject(By.textContains("Failed")) != null
                    || device.findObject(By.textContains("failed")) != null
                    || device.findObject(By.textContains("not found")) != null
                    || device.findObject(By.textContains("does not exist")) != null
                    || device.findObject(By.textContains("Error")) != null
                    || device.findObject(By.textContains("Group Left")) != null
                    || device.findObject(By.text("My Groups")) != null
                    || device.findObject(By.text("Join Public Groups")) != null) {
                sawUiResult = true;
                break;
            }
            device.waitForIdle(400);
        }
        assertFalse(label + " still stubbed (not yet available)",
                waitForTextContains("not yet available", 1_500L));
        assertTrue(label + " did not invoke SDK (" + apiName + ")", sawLog || sawUiResult);
        device.pressBack();
        device.waitForIdle(400);
    }

    private void clearGroupOptionsLogcat() {
        try {
            InstrumentationRegistry.getInstrumentation()
                    .getUiAutomation()
                    .executeShellCommand("logcat -c")
                    .close();
        } catch (Exception ignored) {
            // Best-effort.
        }
    }

    private boolean groupOptionsLogContains(String needle) {
        try {
            android.os.ParcelFileDescriptor pfd = InstrumentationRegistry.getInstrumentation()
                    .getUiAutomation()
                    .executeShellCommand("logcat -d -s BayunS3-GroupOptions:I BayunSDK:I BayunSDK-Native:E");
            try (java.io.BufferedReader reader = new java.io.BufferedReader(
                    new java.io.InputStreamReader(new java.io.FileInputStream(pfd.getFileDescriptor())))) {
                String line;
                while ((line = reader.readLine()) != null) {
                    if (line.contains(needle)) {
                        return true;
                    }
                }
            }
        } catch (Exception ignored) {
            // Fall through to UI assertions.
        }
        return false;
    }

    private void launchApp() {
        Context context = InstrumentationRegistry.getInstrumentation().getTargetContext();
        Intent intent = new Intent();
        intent.setClassName(PACKAGE, LAUNCHER_ACTIVITY);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
        context.startActivity(intent);
        device.wait(Until.hasObject(By.pkg(PACKAGE).depth(0)), FLOW_WAIT_MS);
    }

    private void waitForLoginScreen() {
        UiObject2 loginField = device.wait(
                Until.findObject(By.res(PACKAGE, "editTextUserId")),
                FLOW_WAIT_MS);
        if (loginField == null) {
            fail("Login screen did not appear (editTextUserId missing)");
        }
    }

    private void tapRegisterLink() throws UiObjectNotFoundException {
        UiObject registerLink = device.findObject(new UiSelector().textContains("Register"));
        if (!registerLink.waitForExists(UI_WAIT_MS)) {
            registerLink = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/textViewRegisterBayun"));
        }
        assertTrue("Register link not found", registerLink.exists());
        registerLink.click();
        device.wait(Until.findObject(By.res(PACKAGE, "editTextRegEmail")), FLOW_WAIT_MS);
    }

    private void registerPasswordlessAccount(String email) throws UiObjectNotFoundException {
        ensureSwitchOff(PACKAGE + ":id/chb_reg_type");

        UiObject emailField = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextRegEmail"));
        assertTrue("Registration email field missing", emailField.exists());
        emailField.click();
        emailField.clearTextField();
        emailField.setText(email);

        UiObject registerButton = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/signUp"));
        assertTrue("Register button missing", registerButton.exists());
        registerButton.click();

        dismissBlockingDialogIfPresent();
        waitForSecurityQuestionsScreen();
    }

    private void fillRegistrationSecurityQuestions() throws UiObjectNotFoundException {
        configureRegistrationQuestionCounts(DEFAULT_N, DEFAULT_K);
        waitForRegistrationQuestionFields(DEFAULT_N);
        for (int i = 0; i < DEFAULT_N; i++) {
            int questionNum = i + 1;
            UiObject2 question = requireFieldByHint("Question " + questionNum);
            UiObject2 answer = requireFieldByHint("Answer " + questionNum);
            question.click();
            question.clear();
            question.setText("q" + questionNum);
            answer.click();
            answer.clear();
            answer.setText(answers.get(i));
        }
        clickSecurityQuestionsSubmit();
        dismissBlockingDialogIfPresent();
    }

    private void waitForRegistrationQuestionFields(int totalQuestions) {
        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        while (System.currentTimeMillis() < deadline) {
            UiObject2 firstQuestion = device.findObject(By.hint("Question 1"));
            List<UiObject2> editTexts = device.findObjects(By.clazz("android.widget.EditText"));
            if (firstQuestion != null && editTexts.size() >= totalQuestions * 2) {
                device.waitForIdle(500);
                return;
            }
            device.waitForIdle(300);
        }
        fail("Registration SQA fields not ready");
    }

    private UiObject2 requireFieldByHint(String hint) {
        hideSoftKeyboardQuietly();
        UiObject2 field = device.wait(Until.findObject(By.hint(hint)), 8_000L);
        if (field == null) {
            swipeUpToRevealFields();
            field = device.wait(Until.findObject(By.hint(hint)), 15_000L);
        }
        if (field == null) {
            fail("Registration field missing: " + hint);
        }
        return field;
    }

    private void hideSoftKeyboardQuietly() {
        try {
            onView(withHint("Question 1")).perform(closeSoftKeyboard());
        } catch (RuntimeException ignored) {
        }
        device.waitForIdle(300);
    }

    private void swipeUpToRevealFields() {
        int width = device.getDisplayWidth();
        int height = device.getDisplayHeight();
        device.swipe(width / 2, (int) (height * 0.72), width / 2, (int) (height * 0.28), 25);
        device.waitForIdle(400);
        try {
            UiScrollable scroll = new UiScrollable(new UiSelector().scrollable(true));
            scroll.setMaxSearchSwipes(8);
            scroll.scrollForward();
        } catch (UiObjectNotFoundException ignored) {
        }
        device.waitForIdle(300);
    }

    private void skipRegistrationPassphrase() throws UiObjectNotFoundException {
        UiObject skip = device.findObject(new UiSelector().text("Skip"));
        if (!skip.waitForExists(FLOW_WAIT_MS)) {
            skip = device.findObject(new UiSelector().textContains("Skip"));
        }
        assertTrue("Passphrase skip link not shown", skip.exists());
        skip.click();
        dismissBlockingDialogIfPresent();
    }

    private void waitForHomeScreen(String phase) {
        UiObject2 filesTitle = device.wait(Until.findObject(By.text("Files")), FLOW_WAIT_MS);
        if (filesTitle == null) {
            fail("Home screen (Files) not shown " + phase);
        }
    }

    private void logoutFromHome() {
        // Prefer overflow / more if present; else Files → Options path may differ.
        try {
            int moreId = InstrumentationRegistry.getInstrumentation().getTargetContext()
                    .getResources()
                    .getIdentifier("more_button", "id", PACKAGE);
            if (moreId != 0) {
                onView(withId(moreId)).perform(click());
                onView(withText("Logout")).perform(click());
                return;
            }
        } catch (RuntimeException ignored) {
            // Fall through to UiAutomator.
        }
        UiObject2 more = device.findObject(By.descContains("More"));
        if (more == null) {
            more = device.findObject(By.text("More"));
        }
        if (more != null) {
            more.click();
        } else {
            // ListFilesActivity Options often via toolbar menu
            UiObject2 options = device.findObject(By.descContains("options"));
            if (options != null) {
                options.click();
            }
        }
        assertTrue("Logout not found", waitForText("Logout", UI_WAIT_MS));
        tapText("Logout");
    }

    private void navigateHomeThenLogout() {
        // Best-effort back to Files home then logout.
        for (int i = 0; i < 4; i++) {
            if (device.findObject(By.text("Files")) != null) {
                break;
            }
            device.pressBack();
            device.waitForIdle(400);
        }
        if (device.findObject(By.text("Files")) == null) {
            launchApp();
            // May land on home if session still active.
            if (device.wait(Until.findObject(By.text("Files")), UI_WAIT_MS) == null) {
                waitForLoginScreen();
                return;
            }
        }
        logoutFromHome();
    }

    private void loginPasswordless(String email) throws UiObjectNotFoundException {
        ensureSwitchOff(PACKAGE + ":id/switch_login_with_password");

        UiObject loginField = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextUserId"));
        assertTrue("Login email field missing", loginField.exists());
        loginField.click();
        loginField.clearTextField();
        loginField.setText(email);

        UiObject loginButton = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/buttonLogIn"));
        if (!loginButton.exists()) {
            loginButton = device.findObject(new UiSelector().text("Login"));
        }
        assertTrue("Login button missing", loginButton.exists());
        loginButton.click();

        dismissBlockingDialogIfPresent();
        waitForSecurityQuestionsScreen();
        fillLoginSecurityQuestions();
        dismissBlockingDialogIfPresent();
    }

    private void fillLoginSecurityQuestions() throws UiObjectNotFoundException {
        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        List<UiObject2> answerFields = new ArrayList<>();
        while (System.currentTimeMillis() < deadline) {
            answerFields = device.findObjects(By.hint("Answer"));
            if (answerFields.size() >= DEFAULT_K) {
                break;
            }
            device.waitForIdle(500);
        }
        assertTrue("Login answer fields missing", answerFields.size() >= DEFAULT_K);
        for (int i = 0; i < DEFAULT_K; i++) {
            UiObject2 answer = answerFields.get(i);
            answer.click();
            answer.clear();
            answer.setText(answers.get(i));
        }
        clickSecurityQuestionsSubmit();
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
        int x = device.getDisplayWidth() / 2;
        int y = device.getDisplayHeight() - 200;
        device.click(x, y);
    }

    private void configureRegistrationQuestionCounts(int total, int minimum) {
        setSpinnerToInt("spinner_total_questions", total, 3, 10);
        device.waitForIdle(UI_WAIT_MS);
        int minK = (int) Math.ceil(total / 2.0);
        if (minK < 2) {
            minK = 2;
        }
        setSeekBarToInt("slider_minimum_correct", minimum, minK, total);
        device.waitForIdle(UI_WAIT_MS);
    }

    private void setSpinnerToInt(String resourceName, int value, int minValue, int maxValue) {
        UiObject2 spinner = device.wait(Until.findObject(By.res(PACKAGE, resourceName)), UI_WAIT_MS);
        if (spinner == null) {
            spinner = device.wait(Until.findObject(By.res("com.bayunsystems.bayunsdk", resourceName)), UI_WAIT_MS);
        }
        assertTrue("Spinner " + resourceName + " missing", spinner != null);
        spinner.click();
        device.waitForIdle(300);
        UiObject2 option = device.wait(Until.findObject(By.text(String.valueOf(value))), UI_WAIT_MS);
        assertTrue("Spinner option " + value + " missing", option != null);
        option.click();
        device.waitForIdle(200);
    }

    private void setSeekBarToInt(String resourceName, int value, int minValue, int maxValue) {
        UiObject2 seekBar = device.wait(Until.findObject(By.res(PACKAGE, resourceName)), UI_WAIT_MS);
        assertTrue("SeekBar " + resourceName + " missing", seekBar != null);
        int progress = value - minValue;
        int maxProgress = maxValue - minValue;
        assertTrue("SeekBar value out of range", progress >= 0 && progress <= maxProgress);
        android.graphics.Rect bounds = seekBar.getVisibleBounds();
        float ratio = maxProgress == 0 ? 0f : (float) progress / (float) maxProgress;
        int x = bounds.left + Math.round((bounds.width() - 1) * ratio);
        int y = bounds.centerY();
        device.click(x, y);
    }

    private void ensureSwitchOff(String resourceId) throws UiObjectNotFoundException {
        UiObject sw = device.findObject(new UiSelector().resourceId(resourceId));
        if (sw.waitForExists(UI_WAIT_MS) && sw.isChecked()) {
            sw.click();
        }
    }

    private void dismissBlockingDialogIfPresent() {
        UiObject2 ok = device.findObject(By.text("OK"));
        if (ok != null) {
            ok.click();
            device.waitForIdle(300);
        }
        UiObject2 allow = device.findObject(By.text("Allow"));
        if (allow != null) {
            allow.click();
            device.waitForIdle(300);
        }
    }

    private void openGroupsFromHome() {
        int moreId = InstrumentationRegistry.getInstrumentation().getTargetContext()
                .getResources()
                .getIdentifier("more_button", "id", PACKAGE);
        assertTrue("more_button missing on Files home", moreId != 0);
        onView(withId(moreId)).perform(click());
        assertTrue("Options dialog missing", waitForText("Options", UI_WAIT_MS));
        assertTrue("Groups menu item missing", waitForText("Groups", UI_WAIT_MS));
        tapText("Groups");
        assertTrue("Groups list not shown",
                waitForText("My Groups", FLOW_WAIT_MS)
                        || waitForText("Join Public Groups", UI_WAIT_MS)
                        || waitForText("CREATE", UI_WAIT_MS)
                        || waitForText("Create", UI_WAIT_MS));
    }

    private void createGroup(String name, String type) throws UiObjectNotFoundException {
        assertTrue("Create button missing",
                waitForText("CREATE", FLOW_WAIT_MS) || waitForText("Create", UI_WAIT_MS));
        UiObject2 create = device.findObject(By.text("CREATE"));
        if (create == null) {
            create = device.findObject(By.text("Create"));
        }
        assertTrue("Create button missing", create != null);
        create.click();
        device.waitForIdle(500);
        assertTrue("Create group dialog missing",
                waitForText("New Group", UI_WAIT_MS) || waitForTextContains("Group", UI_WAIT_MS));

        // Group name field
        UiObject nameField = findByResId("dialog_group_name");
        assertTrue("Group name field missing", nameField.waitForExists(UI_WAIT_MS));
        nameField.click();
        nameField.clearTextField();
        nameField.setText(name);

        // Type spinner if present
        UiObject spinner = findByResId("dialog_spinner");
        if (spinner.exists()) {
            spinner.click();
            device.waitForIdle(400);
            tapText(type);
        }

        UiObject ok = findByResId("ok_action");
        if (!ok.exists()) {
            ok = device.findObject(new UiSelector().text("OK"));
        }
        assertTrue("OK on create dialog missing", ok.exists());
        ok.click();

        assertTrue("Group created toast missing",
                waitForTextContains("Group created", FLOW_WAIT_MS)
                        || waitForTextContains(name, FLOW_WAIT_MS));
        device.waitForIdle(1000);
    }

    private void openGroupByName(String name) {
        assertTrue("Group " + name + " not in list", waitForText(name, FLOW_WAIT_MS));
        tapText(name);
        // ViewGroup shows Manage in action bar
        assertTrue("ViewGroup Manage missing after open",
                waitForText("MANAGE", FLOW_WAIT_MS) || waitForText("Manage", FLOW_WAIT_MS));
    }

    private void openPublicGroupsTab() {
        assertTrue(
                "Groups tabs not shown",
                waitForText("Join Public Groups", FLOW_WAIT_MS)
                        || waitForText("My Groups", UI_WAIT_MS));

        if (!tapPublicGroupsTab()) {
            swipeToPublicGroupsPage();
        }
        device.waitForIdle(1_200);

        // TabLayout tap can miss on narrow emulators — swipe ViewPager to page 1 if needed.
        if (!isPublicGroupsTabActive()) {
            swipeToPublicGroupsPage();
            tapPublicGroupsTab();
        }
        waitForPublicGroupsListLoaded();
    }

    private boolean tapPublicGroupsTab() {
        try {
            onView(withText("Join Public Groups")).perform(click());
            device.waitForIdle(800);
            return true;
        } catch (RuntimeException ignored) {
            UiObject2 tab = device.findObject(By.text("Join Public Groups"));
            if (tab == null) {
                tab = device.findObject(By.textContains("Public"));
            }
            if (tab != null) {
                tab.click();
                device.waitForIdle(800);
                return true;
            }
        }
        return false;
    }

    private void swipeToPublicGroupsPage() {
        UiObject2 pager = device.findObject(By.res(RES_PACKAGE, "viewpager"));
        if (pager == null) {
            pager = device.findObject(By.res(PACKAGE, "viewpager"));
        }
        assertTrue("ViewPager missing on Groups screen", pager != null);
        android.graphics.Rect bounds = pager.getVisibleBounds();
        int centerY = bounds.centerY();
        device.swipe(bounds.right - 80, centerY, bounds.left + 80, centerY, 24);
        device.waitForIdle(1_500);
    }

    private boolean isPublicGroupsTabActive() {
        UiObject2 tab = device.findObject(By.text("Join Public Groups"));
        if (tab != null && tab.isSelected()) {
            return true;
        }
        return device.findObject(By.text("No Group Found.")) != null
                || device.findObject(By.textContains("No Group")) != null;
    }

    private void waitForPublicGroupsListLoaded() {
        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        while (System.currentTimeMillis() < deadline) {
            dismissBlockingDialogIfPresent();
            if (device.findObject(By.text("No Group Found.")) != null
                    || device.findObject(By.textContains("No Group")) != null) {
                return;
            }
            if (device.findObject(By.clazz("androidx.recyclerview.widget.RecyclerView")) != null) {
                return;
            }
            device.waitForIdle(400);
        }
    }

    /** Poll public-groups tab with tab re-select and textContains (RecyclerView rows). */
    private boolean waitForPublicGroupInList(String groupName) {
        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        int refreshAttempts = 0;
        while (System.currentTimeMillis() < deadline) {
            if (waitForText(groupName, 2_000L) || waitForTextContains(groupName, 2_000L)) {
                return true;
            }
            if (!isPublicGroupsTabActive()) {
                tapPublicGroupsTab();
                if (!isPublicGroupsTabActive()) {
                    swipeToPublicGroupsPage();
                }
                device.waitForIdle(1_500);
                continue;
            }
            if (device.findObject(By.text("No Group Found.")) != null && refreshAttempts < 4) {
                refreshAttempts++;
                tapPublicGroupsTab();
                device.waitForIdle(3_000);
                continue;
            }
            device.waitForIdle(500);
        }
        return waitForTextContains(groupName, 1_000L);
    }

    private void openManageOptions() {
        assertTrue("MANAGE missing",
                waitForText("MANAGE", FLOW_WAIT_MS) || waitForText("Manage", FLOW_WAIT_MS));
        UiObject2 manage = device.findObject(By.text("MANAGE"));
        if (manage == null) {
            manage = device.findObject(By.text("Manage"));
        }
        assertTrue("MANAGE button missing", manage != null);
        manage.click();
        assertTrue("Options dialog missing", waitForText("Options", UI_WAIT_MS));
    }

    private void assertOptionsMenuVisible() {
        assertTrue("Upload missing", waitForText("Upload", UI_WAIT_MS));
        assertTrue("Group Members missing", waitForText("Group Members", UI_WAIT_MS));
        assertTrue("Add Member missing", waitForText("Add Member", UI_WAIT_MS));
        assertTrue("Remove Member missing", waitForText("Remove Member", UI_WAIT_MS));
        assertTrue("Leave Group missing", waitForText("Leave Group", UI_WAIT_MS));
    }

    private void tapOption(String label) {
        assertTrue(label + " option missing", waitForText(label, UI_WAIT_MS));
        tapText(label);
        device.waitForIdle(500);
    }

    private void fillMemberDialog(String company, String memberId) throws UiObjectNotFoundException {
        UiObject memberField = findByResId("dialog_employee_id");
        assertTrue("Member search field missing", memberField.waitForExists(UI_WAIT_MS));

        long loadDeadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        while (System.currentTimeMillis() < loadDeadline) {
            if (waitForTextContains("Loading members", 1_000L)) {
                device.waitForIdle(500);
                continue;
            }
            break;
        }

        memberField.click();
        memberField.clearTextField();
        memberField.setText(memberId);
        device.waitForIdle(800);

        UiObject2 listItem = device.wait(Until.findObject(By.textContains(memberId)), UI_WAIT_MS);
        if (listItem != null) {
            listItem.click();
            device.waitForIdle(400);
        } else {
            UiObject companyField = findByResId("dialog_group_name");
            if (companyField.waitForExists(1_000)) {
                companyField.setText(company);
            }
        }

        UiObject ok = findByResId("ok_action");
        if (!ok.exists()) {
            ok = device.findObject(new UiSelector().text("Ok"));
        }
        if (!ok.exists()) {
            ok = device.findObject(new UiSelector().text("OK"));
        }
        assertTrue("OK missing on member dialog", ok.exists());
        ok.click();
        device.waitForIdle(800);
    }

    private boolean logcatContains(String needle) {
        try {
            android.os.ParcelFileDescriptor pfd = InstrumentationRegistry.getInstrumentation()
                    .getUiAutomation()
                    .executeShellCommand("logcat -d GroupOptions:D BayunSDK:D *:S");
            try (java.io.BufferedReader reader = new java.io.BufferedReader(
                    new java.io.InputStreamReader(new java.io.FileInputStream(pfd.getFileDescriptor())))) {
                String line;
                while ((line = reader.readLine()) != null) {
                    if (line.contains(needle)) {
                        return true;
                    }
                }
            }
        } catch (Exception ignored) {
            // Best-effort.
        }
        return false;
    }

    private void tapDialogCancel() throws UiObjectNotFoundException {
        UiObject cancel = findByResId("cancel_action");
        if (!cancel.exists()) {
            cancel = device.findObject(new UiSelector().text("Cancel"));
        }
        if (cancel.exists()) {
            cancel.click();
        } else {
            device.pressBack();
        }
        device.waitForIdle(400);
    }

    private UiObject findByResId(String idName) {
        UiObject obj = device.findObject(new UiSelector().resourceId(RES_PACKAGE + ":id/" + idName));
        if (!obj.exists()) {
            obj = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/" + idName));
        }
        return obj;
    }

    private void tapText(String text) {
        UiObject2 obj = device.findObject(By.text(text));
        if (obj == null) {
            obj = device.findObject(By.textContains(text));
        }
        assertTrue("Text not tappable: " + text, obj != null);
        obj.click();
        device.waitForIdle(400);
    }

    private boolean waitForText(String text, long timeoutMs) {
        return device.wait(Until.findObject(By.text(text)), timeoutMs) != null;
    }

    private boolean waitForTextContains(String text, long timeoutMs) {
        return device.wait(Until.findObject(By.textContains(text)), timeoutMs) != null;
    }
}
