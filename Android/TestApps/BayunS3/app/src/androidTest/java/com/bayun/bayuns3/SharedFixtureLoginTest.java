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
import androidx.test.uiautomator.UiSelector;
import androidx.test.uiautomator.Until;

import com.bayun.R;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

/**
 * Login-only Android consumer for cross-platform fixtures provisioned by Tests/.
 *
 * Push fixture first:
 *   Tests/scripts/push-fixture-android.sh passwordless-sqa-skip-passphrase.json
 */
@RunWith(AndroidJUnit4.class)
public class SharedFixtureLoginTest {

    private static final String PACKAGE = "com.bayun.bayuns3";
    private static final String LAUNCHER_ACTIVITY =
            "com.bayun.screens.activity.RegisterActivity";
    private static final long UI_WAIT_MS = 5_000L;
    private static final long FLOW_WAIT_MS = 180_000L;
    private static final String PASSPHRASE_FIELD_ID = PACKAGE + ":id/editTextPassphraseText";
    private static final String PASSPHRASE_CONTINUE_ID = PACKAGE + ":id/continue_button";

    private UiDevice device;
    private AdminMobileTestSupport adminSupport;
    private JSONObject fixture;
    private String loginId;
    private String password;
    private String passphrase;
    private int minimumCorrect;
    private final List<String> loginAnswers = new ArrayList<>();

    @Before
    public void setUp() throws Exception {
        device = UiDevice.getInstance(InstrumentationRegistry.getInstrumentation());
        adminSupport = new AdminMobileTestSupport(device);
        device.pressHome();

        String fixturePath = InstrumentationRegistry.getArguments().getString("fixturePath", null);
        if (fixturePath == null || fixturePath.startsWith("/data/local/tmp/")) {
            Context context = InstrumentationRegistry.getInstrumentation().getTargetContext();
            File fixtureDir = context.getExternalFilesDir(null);
            if (fixtureDir == null) {
                fixtureDir = context.getFilesDir();
            }
            fixturePath = new File(fixtureDir, "cross-platform-fixture.json").getAbsolutePath();
        }
        fixture = readFixture(fixturePath);

        String scenarioId = fixture.optString("scenarioId", "");
        if ("password".equals(scenarioId)) {
            loginId = fixture.optString("orgMemberId", "");
        } else {
            loginId = fixture.optString("email", fixture.optString("orgMemberId", ""));
        }
        password = fixture.optString("password", "");
        passphrase = fixture.optString("passphrase", "");
        minimumCorrect = fixture.optInt("minimumCorrectQuestions", 2);

        JSONArray questions = fixture.optJSONArray("securityQuestions");
        loginAnswers.clear();
        if (questions != null) {
            for (int i = 0; i < questions.length(); i++) {
                JSONObject item = questions.getJSONObject(i);
                loginAnswers.add(item.optString("answer", "a" + (i + 1)));
            }
        }

        launchApp();
        waitForLoginScreen();
    }

    @Test
    public void loginFromSharedCrossPlatformFixture() throws Exception {
        performSharedFixtureLogin();
    }

    @Test
    public void loginFromSharedFixtureAndOpenAdminPortal() throws Exception {
        performSharedFixtureLogin();
        adminSupport.openAdminFromHome();
        adminSupport.clearLogcat();
        adminSupport.waitForAdminPortalReady();
    }

    @Test
    public void loginOpenAdminAndSmokeSecuritySettingsDialogs() throws Exception {
        performSharedFixtureLogin();
        adminSupport.openAdminFromHome();
        adminSupport.waitForAdminPortalReady();
        adminSupport.smokeSecuritySettingsEditQuestionsModal();
    }

    @Test
    public void loginOpenAdminAndSmokeOrgSettingsPage() throws Exception {
        performSharedFixtureLogin();
        adminSupport.openAdminFromHome();
        adminSupport.waitForAdminPortalReady();
        adminSupport.smokeOrgSettingsPage();
    }

    /**
     * Promote-SA headed path: login as primary SA, open Admin, hold so a human (or follow-up
     * automation) can approve/promote {@code targetOrgMemberId}.
     */
    @Test
    public void loginOpenAdminAndPromoteTargetToSecurityAdmin() throws Exception {
        String targetOrgMemberId = fixture.optString("targetOrgMemberId", "");
        assertTrue("Fixture missing targetOrgMemberId", targetOrgMemberId.length() > 0);

        performSharedFixtureLogin();
        adminSupport.openAdminFromHome();
        adminSupport.waitForAdminPortalReady();

        String holdRaw = InstrumentationRegistry.getArguments().getString("headedHoldSeconds", "120");
        long holdSec = 120L;
        try {
            holdSec = Long.parseLong(holdRaw);
        } catch (NumberFormatException ignored) {
        }
        if (holdSec < 1L) {
            holdSec = 8L;
        }
        android.util.Log.i(
                "SharedFixtureLoginTest",
                "promote-SA: Admin open for target=" + targetOrgMemberId + " hold=" + holdSec + "s");
        Thread.sleep(holdSec * 1000L);
    }

    private void performSharedFixtureLogin() throws Exception {
        String scenarioId = fixture.optString("scenarioId", "");
        if ("password".equals(scenarioId)) {
            loginWithPassword();
        } else if ("passwordless_sqa_passphrase".equals(scenarioId)) {
            loginPasswordlessWithPassphraseOrSqa();
        } else if ("passwordless_sqa_skip_passphrase".equals(scenarioId)) {
            loginPasswordlessWithSecurityQuestions();
        } else if ("link_second_member".equals(scenarioId) || "link_multi_member".equals(scenarioId)) {
            loginPasswordlessWithSecurityQuestions();
        } else {
            fail("Unsupported scenarioId: " + scenarioId);
        }
        waitForHomeScreen("after shared fixture login");
    }

    private JSONObject readFixture(String path) throws Exception {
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

    private void loginWithPassword() throws UiObjectNotFoundException {
        ensureSwitchOn(PACKAGE + ":id/switch_login_with_password");
        device.waitForIdle(UI_WAIT_MS);
        fillExplicitOrgLoginFields();

        UiObject passwordField = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextUserPassword"));
        assertTrue("Password field missing", passwordField.waitForExists(UI_WAIT_MS));
        passwordField.click();
        passwordField.clearTextField();
        passwordField.setText(password);

        tapLoginButton();
        dismissBlockingDialogIfPresent();
    }

    private void fillExplicitOrgLoginFields() throws UiObjectNotFoundException {
        String orgName = fixture.optString("orgName", "");
        String orgMemberId = fixture.optString("orgMemberId", loginId);
        String primeLoginId = fixture.optString("email", orgMemberId);

        UiObject loginField = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextUserId"));
        assertTrue("Login field missing", loginField.exists());
        loginField.click();
        loginField.clearTextField();
        loginField.setText(primeLoginId);
        device.waitForIdle(UI_WAIT_MS);

        if (orgName.isEmpty() || orgMemberId.isEmpty()) {
            return;
        }

        UiObject2 setOrg = device.findObject(By.res(PACKAGE, "switch_set_org"));
        if (setOrg == null) {
            // YOUR_LMS / compact Meet login: no set-org UI — stay on email/login id.
            loginField.click();
            loginField.clearTextField();
            loginField.setText(primeLoginId);
            return;
        }
        ensureSwitchOn(PACKAGE + ":id/switch_set_org");
        device.waitForIdle(UI_WAIT_MS);

        UiObject orgField = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextOrgName"));
        if (!orgField.waitForExists(UI_WAIT_MS)) {
            loginField.click();
            loginField.clearTextField();
            loginField.setText(primeLoginId);
            return;
        }
        orgField.click();
        orgField.clearTextField();
        orgField.setText(orgName);

        loginField.click();
        loginField.clearTextField();
        loginField.setText(orgMemberId);
    }

    private void loginPasswordlessWithSecurityQuestions() throws UiObjectNotFoundException {
        ensureSwitchOff(PACKAGE + ":id/switch_login_with_password");
        enterLoginIdAndTapLogin();
        waitForSecurityQuestionsScreen();
        fillLoginSecurityQuestions();
        dismissBlockingDialogIfPresent();
    }

    private void loginPasswordlessWithPassphraseOrSqa() throws UiObjectNotFoundException {
        ensureSwitchOff(PACKAGE + ":id/switch_login_with_password");
        enterLoginIdAndTapLogin();
        dismissBlockingDialogIfPresent();

        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        while (System.currentTimeMillis() < deadline) {
            UiObject passphraseField = device.findObject(new UiSelector().resourceId(PASSPHRASE_FIELD_ID));
            if (passphraseField.waitForExists(2_000)) {
                passphraseField.click();
                passphraseField.clearTextField();
                passphraseField.setText(passphrase);
                UiObject submit = device.findObject(new UiSelector().resourceId(PASSPHRASE_CONTINUE_ID));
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
                fillLoginSecurityQuestions();
                dismissBlockingDialogIfPresent();
                return;
            }

            UiObject2 sqMarker = device.findObject(By.textContains("Security Questions"));
            if (sqMarker != null || device.findObject(By.hint("Answer")) != null) {
                waitForSecurityQuestionsScreen();
                fillLoginSecurityQuestions();
                dismissBlockingDialogIfPresent();
                return;
            }

            device.waitForIdle(500);
        }

        fail("Neither passphrase nor security questions screen appeared");
    }

    private void enterLoginIdAndTapLogin() throws UiObjectNotFoundException {
        String orgName = fixture.optString("orgName", "");
        if (!orgName.isEmpty()) {
            fillExplicitOrgLoginFields();
        } else {
            UiObject loginField = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextUserId"));
            assertTrue("Login field missing", loginField.exists());
            loginField.click();
            loginField.clearTextField();
            loginField.setText(loginId);
        }
        tapLoginButton();
    }

    private void tapLoginButton() throws UiObjectNotFoundException {
        // Soft keyboard covers LOGIN on small AVDs after filling org/member fields.
        try {
            onView(withId(R.id.editTextUserId)).perform(closeSoftKeyboard());
        } catch (RuntimeException ignored) {
        }
        device.waitForIdle(UI_WAIT_MS);
        UiObject2 loginButton = device.wait(Until.findObject(By.res(PACKAGE, "buttonLogIn")), UI_WAIT_MS);
        if (loginButton == null) {
            loginButton = device.wait(Until.findObject(By.text("LOGIN")), UI_WAIT_MS);
        }
        if (loginButton == null) {
            int width = device.getDisplayWidth();
            int height = device.getDisplayHeight();
            device.swipe(width / 2, (int) (height * 0.65), width / 2, (int) (height * 0.35), 40);
            device.waitForIdle(400);
            loginButton = device.wait(Until.findObject(By.res(PACKAGE, "buttonLogIn")), UI_WAIT_MS);
        }
        assertTrue("Login button missing", loginButton != null);
        loginButton.click();
    }

    private void fillLoginSecurityQuestions() throws UiObjectNotFoundException {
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
        // Login SQA uses hint "Answer"; registration uses "Question 1" / "Answer 1".
        // Do not wait 60s on the registration hint first — that stalls login fills.
        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        while (System.currentTimeMillis() < deadline) {
            if (device.findObject(By.hint("Answer")) != null
                    || device.findObject(By.hint("Question 1")) != null
                    || device.findObject(By.hint("Answer 1")) != null) {
                return;
            }
            device.waitForIdle(250);
        }
        fail("Security questions fields not ready for input");
    }

    private void clickSecurityQuestionsSubmit() throws UiObjectNotFoundException {
        try {
            onView(withHint("Answer")).perform(closeSoftKeyboard());
        } catch (RuntimeException ignored) {
            try {
                onView(withHint("Question 1")).perform(closeSoftKeyboard());
            } catch (RuntimeException ignoredAgain) {
            }
        }
        // Collapse IME without leaving SQA when Espresso close fails on small screens.
        try {
            device.executeShellCommand("cmd input_method hide");
        } catch (Exception ignored) {
        }
        device.waitForIdle(500);

        UiObject2 submit2 = device.wait(Until.findObject(By.res(PACKAGE, "btnSubmit")), UI_WAIT_MS);
        if (submit2 == null) {
            submit2 = device.wait(Until.findObject(By.text("SUBMIT")), UI_WAIT_MS);
        }
        if (submit2 != null) {
            submit2.click();
            return;
        }
        int width = device.getDisplayWidth();
        int height = device.getDisplayHeight();
        device.swipe(width / 2, (int) (height * 0.75), width / 2, (int) (height * 0.35), 30);
        device.waitForIdle(400);
        submit2 = device.wait(Until.findObject(By.res(PACKAGE, "btnSubmit")), UI_WAIT_MS);
        if (submit2 == null) {
            submit2 = device.wait(Until.findObject(By.text("SUBMIT")), UI_WAIT_MS);
        }
        if (submit2 != null) {
            submit2.click();
            return;
        }
        device.click(width / 2, height - 160);
    }

    private void waitForHomeScreen(String phase) {
        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        while (System.currentTimeMillis() < deadline) {
            UiObject2 allow = device.findObject(By.text("Allow"));
            if (allow != null) {
                allow.click();
                device.waitForIdle(500);
                continue;
            }
            UiObject2 whileUsing = device.findObject(By.textContains("While using the app"));
            if (whileUsing != null) {
                whileUsing.click();
                device.waitForIdle(500);
                continue;
            }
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
