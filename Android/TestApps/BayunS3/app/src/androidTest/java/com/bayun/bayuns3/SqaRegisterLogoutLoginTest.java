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

import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;

import java.util.ArrayList;
import java.util.List;

/**
 * End-to-end UI Automator test for passwordless Bayun registration and SQA login.
 *
 * Flow: clear app data → register (3 SQA n/k, skip passphrase) → home → logout → login (2+ SQA) → home.
 *
 * Requires a connected device/emulator with network access to the configured LMS (strings.xml base_url).
 * Use a fresh email each run so Shamir shares are created with the current native build.
 */
@RunWith(AndroidJUnit4.class)
public class SqaRegisterLogoutLoginTest {

    private static final String PACKAGE = "com.bayun.bayuns3";
    private static final String LAUNCHER_ACTIVITY =
            "com.bayun.screens.activity.RegisterActivity";

    /** Registration/login question counts used by this E2E test (must stay within SDK 2–10 range). */
    private static final int DEFAULT_N = 3;
    private static final int DEFAULT_K = 2;

    private static final long UI_WAIT_MS = 5_000L;
    private static final long FLOW_WAIT_MS = 180_000L;

    private UiDevice device;
    private String testEmail;
    private final List<String> testAnswers = new ArrayList<>();

    @Before
    public void setUp() throws Exception {
        device = UiDevice.getInstance(InstrumentationRegistry.getInstrumentation());
        device.pressHome();

        String tag = "auto" + (System.currentTimeMillis() % 100_000_000L);
        testEmail = "user1" + tag + "@" + tag + ".com";
        for (int i = 1; i <= DEFAULT_N; i++) {
            testAnswers.add("a" + i);
        }

        // Do not pm clear here — instrumentation runs in the target app process and would be killed.
        // Clear app data from the host before running (see scripts/sqa_flow_ui_test.sh).
        launchApp();
        waitForLoginScreen();
    }

    @Test
    public void registerLogoutThenLoginWithSecurityQuestions() throws Exception {
        tapRegisterLink();
        registerPasswordlessAccount();
        fillRegistrationSecurityQuestions();
        skipRegistrationPassphrase();
        waitForHomeScreen("after registration");

        logoutFromHome();
        waitForLoginScreen();

        loginPasswordlessWithSecurityQuestions();
        waitForHomeScreen("after SQA login");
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

    private void registerPasswordlessAccount() throws UiObjectNotFoundException {
        ensureSwitchOff(PACKAGE + ":id/chb_reg_type");

        UiObject emailField = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextRegEmail"));
        assertTrue("Registration email field missing", emailField.exists());
        emailField.click();
        emailField.clearTextField();
        emailField.setText(testEmail);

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
            answer.setText(testAnswers.get(i));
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
        List<UiObject2> editTexts = device.findObjects(By.clazz("android.widget.EditText"));
        fail("Registration SQA fields not ready (expected " + (totalQuestions * 2)
                + " EditTexts, found " + editTexts.size() + ")");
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
        UiObject2 admin = device.findObject(By.text("Admin"));
        assertTrue("Admin button not visible " + phase, admin != null);
    }

    private void logoutFromHome() {
        int moreId = InstrumentationRegistry.getInstrumentation().getTargetContext()
                .getResources()
                .getIdentifier("more_button", "id", PACKAGE);
        onView(withId(moreId)).perform(click());
        onView(withText("Logout")).perform(click());
    }

    private void loginPasswordlessWithSecurityQuestions() throws UiObjectNotFoundException {
        ensureSwitchOff(PACKAGE + ":id/switch_login_with_password");

        UiObject loginField = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextUserId"));
        assertTrue("Login email field missing", loginField.exists());
        loginField.click();
        loginField.clearTextField();
        loginField.setText(testEmail);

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
        List<UiObject2> answers = new ArrayList<>();
        while (System.currentTimeMillis() < deadline) {
            answers = device.findObjects(By.hint("Answer"));
            if (answers.size() >= DEFAULT_K) {
                break;
            }
            device.waitForIdle(500);
        }
        assertTrue("Login answer fields missing (need " + DEFAULT_K + ", got " + answers.size() + ")",
                answers.size() >= DEFAULT_K);

        for (int i = 0; i < DEFAULT_K; i++) {
            UiObject2 answer = answers.get(i);
            answer.click();
            answer.clear();
            answer.setText(testAnswers.get(i));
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
            marker = device.wait(Until.findObject(By.text("Question 1:")), 30_000);
        }
        if (marker == null) {
            marker = device.wait(Until.findObject(By.hint("Answer")), FLOW_WAIT_MS);
        }
        if (marker == null) {
            fail("Security questions screen did not appear");
        }
        waitUntilSecurityQuestionsEditable();
    }

    private void waitUntilSecurityQuestionsEditable() {
        UiObject2 registrationField = device.wait(
                Until.findObject(By.hint("Question 1")),
                60_000);
        if (registrationField != null) {
            return;
        }
        UiObject2 loginField = device.wait(
                Until.findObject(By.hint("Answer")),
                FLOW_WAIT_MS);
        if (loginField == null) {
            fail("Security questions fields not ready for input");
        }
    }

    private void clickSecurityQuestionsSubmit() throws UiObjectNotFoundException {
        try {
            onView(withHint("Question 1")).perform(closeSoftKeyboard());
        } catch (RuntimeException ignored) {
            // Keyboard already hidden or question row not visible.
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

        // Submit is pinned below the ScrollView; tap the bottom action area if the hierarchy is obscured.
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

    private void scrollSecurityQuestionsDown() {
        try {
            UiScrollable scroll = new UiScrollable(new UiSelector().scrollable(true));
            scroll.setMaxSearchSwipes(8);
            scroll.scrollForward();
        } catch (UiObjectNotFoundException ignored) {
            // ScrollView already at the bottom.
        }
        device.waitForIdle(300);
    }

    private void scrollSecurityQuestionsToEnd() {
        try {
            UiScrollable scroll = new UiScrollable(new UiSelector().scrollable(true));
            scroll.setMaxSearchSwipes(20);
            scroll.scrollToEnd(20);
        } catch (UiObjectNotFoundException ignored) {
            // ScrollView already at the bottom.
        }
        device.waitForIdle(300);
    }

    private void ensureSwitchOff(String resourceId) throws UiObjectNotFoundException {
        UiObject toggle = device.findObject(new UiSelector().resourceId(resourceId));
        if (toggle.exists() && toggle.isChecked()) {
            toggle.click();
        }
    }

    /**
     * Dismisses modal OK dialogs (e.g. Cognito or registration messages) that block the flow.
     */
    private void dismissBlockingDialogIfPresent() {
        UiObject ok = device.findObject(new UiSelector().text("OK"));
        if (ok.waitForExists(2_000)) {
            try {
                ok.click();
            } catch (UiObjectNotFoundException ignored) {
                // Dialog may have closed; continue.
            }
            device.waitForIdle(UI_WAIT_MS);
        }
    }

}
