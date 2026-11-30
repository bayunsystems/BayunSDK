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

import com.bayun.util.BayunEmailOrgExtract;
import com.bayun.util.CrossPlatformAuthConstants;

import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Locale;

/**
 * Linked-member registration must not allow login until Security Admin approval.
 *
 * Flow: register primary member → logout → register linked member (_m2) → pending approval
 * dialog → return to login → attempt login as linked member → must stay off home screen.
 */
@RunWith(AndroidJUnit4.class)
public class LinkedMemberPendingApprovalLoginTest {

    private static final String PACKAGE = "com.bayun.bayuns3";
    private static final String LAUNCHER_ACTIVITY = "com.bayun.screens.activity.RegisterActivity";
    private static final int TOTAL_QUESTIONS = 3;
    private static final int MINIMUM_CORRECT = 2;
    private static final long UI_WAIT_MS = 5_000L;
    private static final long FLOW_WAIT_MS = 180_000L;
    private static final long HOME_BLOCK_WAIT_MS = 20_000L;
    private static final String PASSPHRASE_FIELD_ID = PACKAGE + ":id/editTextPassphraseText";
    private static final String PASSPHRASE_SKIP_ID = PACKAGE + ":id/bayun_passphrase_use_questions";

    private UiDevice device;
    private String orgName;
    private String primaryMemberId;
    private String linkedMemberId;
    private String email;
    private final List<String> answers = new ArrayList<>();

    @Before
    public void setUp() throws Exception {
        device = UiDevice.getInstance(InstrumentationRegistry.getInstrumentation());
        device.pressHome();

        String stamp = new SimpleDateFormat("yyyyMMddHHmmssSSS", Locale.US).format(new Date());
        orgName = "cpporgandroid" + stamp;
        primaryMemberId = "testuserandroid" + stamp;
        linkedMemberId = CrossPlatformAuthConstants.deriveLinkedOrgMemberId(primaryMemberId);
        email = CrossPlatformAuthConstants.buildCrossPlatformEmail(primaryMemberId, orgName);

        for (int i = 1; i <= TOTAL_QUESTIONS; i++) {
            answers.add("a" + i);
        }

        launchApp();
        waitForLoginScreen();
    }

    @Test
    public void linkedMemberCannotLoginBeforeSecurityAdminApproval() throws Exception {
        tapRegisterLink();
        registerPasswordlessWithExplicitOrg(primaryMemberId);
        fillRegistrationSecurityQuestions();
        skipRegistrationPassphraseIfShown();
        waitForHomeScreen("after primary member registration");
        logoutFromHome();
        waitForLoginScreen();

        tapRegisterLink();
        registerPasswordlessLinkedMember();
        fillLoginSecurityQuestionsForAddMember();
        dismissBlockingDialogIfPresent();
        skipRegistrationPassphraseIfShown();
        dismissPendingApprovalAndReturnToLogin();

        attemptLoginAsLinkedMember();
        assertLoginBlockedAfterPendingApproval();
    }

    private void registerPasswordlessLinkedMember() throws UiObjectNotFoundException {
        ensureSwitchOff(PACKAGE + ":id/chb_reg_type");
        enableExplicitOrgOnRegister();
        setTextIfExists(PACKAGE + ":id/editTextRegOrgName", orgName);
        setTextIfExists(PACKAGE + ":id/editTextRegUserId", linkedMemberId);

        UiObject registerButton = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/signUp"));
        assertTrue("Register button missing", registerButton.exists());
        registerButton.click();
        dismissBlockingDialogIfPresent();
        waitForSecurityQuestionsScreen();
    }

    private void enableExplicitOrgOnRegister() throws UiObjectNotFoundException {
        setTextIfExists(PACKAGE + ":id/editTextRegEmail", email);
        ensureSwitchOn(PACKAGE + ":id/switch_reg_set_org");
        device.waitForIdle(UI_WAIT_MS);
    }

    private void attemptLoginAsLinkedMember() throws UiObjectNotFoundException {
        ensureSwitchOff(PACKAGE + ":id/switch_login_with_password");
        setTextIfExists(PACKAGE + ":id/editTextUserId", email);
        ensureSwitchOn(PACKAGE + ":id/switch_set_org");
        device.waitForIdle(UI_WAIT_MS);
        setTextIfExists(PACKAGE + ":id/editTextOrgName", orgName);
        setTextIfExists(PACKAGE + ":id/editTextUserId", linkedMemberId);
        tapLoginButton();
        dismissBlockingDialogIfPresent();
        if (!waitForSecurityQuestionsScreenOptional(60_000)) {
            return;
        }
        fillLoginSecurityQuestions();
        dismissBlockingDialogIfPresent();
    }

    private boolean waitForSecurityQuestionsScreenOptional(long timeoutMs) {
        long deadline = System.currentTimeMillis() + timeoutMs;
        while (System.currentTimeMillis() < deadline) {
            UiObject2 spinner = device.findObject(By.res(PACKAGE, "spinner_total_questions"));
            if (spinner != null) {
                return true;
            }
            if (device.findObject(By.hint("Question 1")) != null) {
                return true;
            }
            if (device.findObject(By.hint("Answer")) != null) {
                return true;
            }
            if (device.findObject(new UiSelector().resourceId(PASSPHRASE_FIELD_ID)).exists()) {
                return true;
            }
            dismissBlockingDialogIfPresent();
            device.waitForIdle(500);
        }
        return false;
    }

    private void assertLoginBlockedAfterPendingApproval() {
        if (tryWaitForHomeScreen(HOME_BLOCK_WAIT_MS)) {
            fail("Unapproved linked member reached home screen after login attempt");
        }

        long deadline = System.currentTimeMillis() + HOME_BLOCK_WAIT_MS;
        boolean sawNotApproved = false;
        boolean onLoginOrSqa = false;
        while (System.currentTimeMillis() < deadline) {
            UiObject notApproved = device.findObject(new UiSelector().textContains("NOT Approved"));
            UiObject validationFailed = device.findObject(new UiSelector().textContains("Validation failed"));
            if (notApproved.exists() || validationFailed.exists()) {
                sawNotApproved = true;
            }
            if (device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextUserId")).exists()) {
                onLoginOrSqa = true;
            }
            if (device.findObject(new UiSelector().resourceId(PACKAGE + ":id/btnSubmit")).exists()) {
                onLoginOrSqa = true;
            }
            if (sawNotApproved && onLoginOrSqa) {
                return;
            }
            device.waitForIdle(500);
        }

        assertFalse("Home screen opened for unapproved linked member", tryWaitForHomeScreen(2_000));
        assertTrue(
                "Expected login/SQA screen with NOT Approved feedback after blocked login",
                sawNotApproved || onLoginOrSqa);
    }

    private void registerPasswordlessWithExplicitOrg(String memberId) throws UiObjectNotFoundException {
        ensureSwitchOff(PACKAGE + ":id/chb_reg_type");
        enableExplicitOrgOnRegister();
        setTextIfExists(PACKAGE + ":id/editTextRegOrgName", orgName);
        setTextIfExists(PACKAGE + ":id/editTextRegUserId", memberId);

        UiObject registerButton = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/signUp"));
        assertTrue("Register button missing", registerButton.exists());
        registerButton.click();
        dismissBlockingDialogIfPresent();
        waitForSecurityQuestionsScreen();
    }

    private void fillLoginSecurityQuestionsForAddMember() throws UiObjectNotFoundException {
        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        List<UiObject2> answerFields = new ArrayList<>();
        while (System.currentTimeMillis() < deadline) {
            answerFields = device.findObjects(By.hint("Answer"));
            if (answerFields.size() >= MINIMUM_CORRECT) {
                break;
            }
            device.waitForIdle(500);
        }
        assertTrue("Add-member verify answer fields missing", answerFields.size() >= MINIMUM_CORRECT);
        for (int i = 0; i < MINIMUM_CORRECT; i++) {
            UiObject2 answer = answerFields.get(i);
            answer.click();
            answer.clear();
            answer.setText(answers.get(i));
        }
        clickSecurityQuestionsSubmit();
        dismissBlockingDialogIfPresent();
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
            if (tryWaitForHomeScreen(2_000)) {
                fail("Linked member registration opened home before SA approval");
            }
            device.waitForIdle(500);
        }
        fail("Pending approval dialog did not return to login screen");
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
        UiObject2 loginField = device.wait(Until.findObject(By.res(PACKAGE, "editTextUserId")), FLOW_WAIT_MS);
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

    private void fillRegistrationSecurityQuestions() throws UiObjectNotFoundException {
        configureRegistrationQuestionCounts(TOTAL_QUESTIONS, MINIMUM_CORRECT);
        waitForRegistrationQuestionFields(TOTAL_QUESTIONS);
        for (int i = 0; i < TOTAL_QUESTIONS; i++) {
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

    private void fillLoginSecurityQuestions() throws UiObjectNotFoundException {
        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        List<UiObject2> answerFields = new ArrayList<>();
        while (System.currentTimeMillis() < deadline) {
            answerFields = device.findObjects(By.hint("Answer"));
            if (answerFields.size() >= MINIMUM_CORRECT) {
                break;
            }
            device.waitForIdle(500);
        }
        assertTrue("Login answer fields missing", answerFields.size() >= MINIMUM_CORRECT);
        for (int i = 0; i < MINIMUM_CORRECT; i++) {
            UiObject2 answer = answerFields.get(i);
            answer.click();
            answer.clear();
            answer.setText(answers.get(i));
        }
        clickSecurityQuestionsSubmit();
    }

    private void skipRegistrationPassphraseIfShown() throws UiObjectNotFoundException {
        UiObject skip = device.findObject(new UiSelector().resourceId(PASSPHRASE_SKIP_ID));
        if (!skip.waitForExists(5_000)) {
            skip = device.findObject(new UiSelector().textContains("Skip"));
        }
        if (skip.waitForExists(2_000)) {
            skip.click();
            dismissBlockingDialogIfPresent();
        }
    }

    private void waitForHomeScreen(String phase) {
        if (!tryWaitForHomeScreen(FLOW_WAIT_MS)) {
            fail("Home screen (Files) not shown " + phase);
        }
    }

    private boolean tryWaitForHomeScreen(long timeoutMs) {
        return device.wait(Until.findObject(By.text("Files")), timeoutMs) != null;
    }

    private void logoutFromHome() {
        int moreId = InstrumentationRegistry.getInstrumentation().getTargetContext()
                .getResources()
                .getIdentifier("more_button", "id", PACKAGE);
        onView(withId(moreId)).perform(click());
        onView(withText("Logout")).perform(click());
    }

    private void tapLoginButton() throws UiObjectNotFoundException {
        UiObject loginButton = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/buttonLogIn"));
        if (!loginButton.exists()) {
            loginButton = device.findObject(new UiSelector().text("Login"));
        }
        assertTrue("Login button missing", loginButton.exists());
        loginButton.click();
    }

    private void setTextIfExists(String resourceId, String value) throws UiObjectNotFoundException {
        UiObject field = device.findObject(new UiSelector().resourceId(resourceId));
        if (!field.waitForExists(UI_WAIT_MS)) {
            fail("Field missing: " + resourceId);
        }
        field.click();
        field.clearTextField();
        field.setText(value);
    }

    private void waitForSecurityQuestionsScreen() {
        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        while (System.currentTimeMillis() < deadline) {
            UiObject2 spinner = device.findObject(By.res(PACKAGE, "spinner_total_questions"));
            if (spinner != null) {
                waitUntilSecurityQuestionsEditable();
                return;
            }
            if (device.findObject(By.hint("Question 1")) != null) {
                return;
            }
            if (device.findObject(By.hint("Answer")) != null) {
                return;
            }
            if (device.findObject(new UiSelector().resourceId(PASSPHRASE_FIELD_ID)).exists()) {
                return;
            }
            UiObject ok = device.findObject(new UiSelector().text("OK"));
            if (ok.exists()) {
                fail("Registration blocked by dialog before security questions");
            }
            device.waitForIdle(500);
        }
        fail("Security questions screen did not appear");
    }

    private void waitUntilSecurityQuestionsEditable() {
        UiObject2 registrationField = device.wait(Until.findObject(By.hint("Question 1")), 60_000);
        if (registrationField != null) {
            return;
        }
        UiObject2 loginField = device.wait(Until.findObject(By.hint("Answer")), FLOW_WAIT_MS);
        if (loginField == null) {
            fail("Security questions fields not ready for input");
        }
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
        UiObject2 field = device.wait(Until.findObject(By.hint(hint)), FLOW_WAIT_MS);
        if (field == null) {
            fail("Registration field missing: " + hint);
        }
        return field;
    }

    private void clickSecurityQuestionsSubmit() throws UiObjectNotFoundException {
        try {
            onView(withHint("Question 1")).perform(closeSoftKeyboard());
        } catch (RuntimeException ignored) {
        }
        device.waitForIdle(500);
        UiObject submit = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/btnSubmit"));
        if (!submit.waitForExists(UI_WAIT_MS)) {
            submit = device.findObject(new UiSelector().text("Submit"));
        }
        assertTrue("Submit button missing", submit.exists());
        submit.click();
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
        assertTrue(
                "SeekBar value out of range: " + value + " (min=" + minValue + ", max=" + maxValue + ")",
                progress >= 0 && progress <= maxProgress);
        // UiObject2 has no setProgress; click along the track at the target ratio.
        android.graphics.Rect bounds = seekBar.getVisibleBounds();
        float ratio = maxProgress == 0 ? 0f : (float) progress / (float) maxProgress;
        int x = bounds.left + Math.round((bounds.width() - 1) * ratio);
        device.click(x, bounds.centerY());
        device.waitForIdle(200);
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
            }
            device.waitForIdle(UI_WAIT_MS);
        }
    }
}
