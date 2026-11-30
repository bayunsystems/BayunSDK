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
import android.util.Log;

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

import com.bayun.R;
import com.bayun.util.BayunEmailOrgExtract;
import com.bayun.util.CrossPlatformAuthConstants;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Base64;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import java.util.TimeZone;

/**
 * Android provision consumer for Tests/ cross-platform fixtures.
 * Registers + logs in on the emulator, writes fixture JSON for web consume.
 */
@RunWith(AndroidJUnit4.class)
public class SharedFixtureProvisionTest {

    private static final String TAG = "CrossPlatform";
    private static final String PACKAGE = "com.bayun.bayuns3";
    private static final String LAUNCHER_ACTIVITY = "com.bayun.screens.activity.RegisterActivity";
    private static final int TOTAL_QUESTIONS = 3;
    private static final int MINIMUM_CORRECT = 2;
    private static final String PASSPHRASE = "CrossPlatform!Pass123";
    private static final long UI_WAIT_MS = 5_000L;
    private static final long FLOW_WAIT_MS = 180_000L;
    private static final String PASSPHRASE_FIELD_ID = PACKAGE + ":id/editTextPassphraseText";
    private static final String PASSPHRASE_CONTINUE_ID = PACKAGE + ":id/continue_button";
    private static final String PASSPHRASE_SKIP_ID = PACKAGE + ":id/bayun_passphrase_use_questions";

    private UiDevice device;
    private String scenarioId;
    private String outputPath;
    private long holdMs;
    private String password;
    private String orgName;
    private String orgMemberId;
    private String orgMemberIdPrimary;
    private String email;
    private final List<String> answers = new ArrayList<>();

    @Before
    public void setUp() throws Exception {
        device = UiDevice.getInstance(InstrumentationRegistry.getInstrumentation());
        device.pressHome();

        scenarioId = InstrumentationRegistry.getArguments().getString("scenarioId", "passwordless_sqa_skip_passphrase");
        Context context = InstrumentationRegistry.getInstrumentation().getTargetContext();
        File outputDir = context.getExternalFilesDir(null);
        if (outputDir == null) {
            outputDir = context.getFilesDir();
        }
        String defaultOutput = new File(outputDir, "cross-platform-fixture-out.json").getAbsolutePath();
        outputPath = InstrumentationRegistry.getArguments().getString("outputPath", defaultOutput);
        holdMs = Long.parseLong(InstrumentationRegistry.getArguments().getString("holdMs", "0"));

        buildTestIds();
        for (int i = 1; i <= TOTAL_QUESTIONS; i++) {
            answers.add("a" + i);
        }

        launchApp();
        waitForLoginScreen();
    }

    @Test
    public void provisionCrossPlatformFixtureOnAndroid() throws Exception {
        tapRegisterLink();
        if ("password".equals(scenarioId)) {
            registerWithPassword();
            dismissRegistrationDialogs();
            dismissRuntimePermissionDialogs();
            if (tryWaitForHomeScreen(FLOW_WAIT_MS)) {
                writeFixtureFile();
                if (holdMs > 0) {
                    Thread.sleep(holdMs);
                }
                return;
            }
            waitForLoginScreen();
        } else if ("link_second_member".equals(scenarioId)) {
            String provisionPhase = InstrumentationRegistry.getArguments().getString("provisionPhase", "full");
            if ("link_setup".equals(provisionPhase)) {
                provisionLinkSecondMemberSetupOnAndroid();
                writeFixtureFile();
                if (holdMs > 0) {
                    Thread.sleep(holdMs);
                }
                return;
            }
            if ("link_finalize".equals(provisionPhase)) {
                loadFixtureForFinalize();
                provisionLinkSecondMemberFinalizeOnAndroid();
                writeFixtureFile();
                if (holdMs > 0) {
                    Thread.sleep(holdMs);
                }
                return;
            }
            fail("link_second_member full provision must use Tests runners/run-link-second-member-android.mjs");
        } else {
            registerPasswordlessAccount();
            fillRegistrationSecurityQuestions();
            if ("passwordless_sqa_passphrase".equals(scenarioId)) {
                setRegistrationPassphrase();
            } else {
                skipRegistrationPassphrase();
            }
            dismissRegistrationDialogs();
            // First-SA register lands on home (AutoApproved). Same early-return as password
            // path — skip logout/re-login so Small AVD keyboard flakiness does not block fixture.
            if (tryWaitForHomeScreen(FLOW_WAIT_MS)) {
                writeFixtureFile();
                if (holdMs > 0) {
                    Thread.sleep(holdMs);
                }
                return;
            }
            waitForLoginScreen();
        }
        loginAfterProvision();
        waitForHomeScreen("after provision login");
        writeFixtureFile();
        if (holdMs > 0) {
            Thread.sleep(holdMs);
        }
    }

    private void provisionLinkSecondMemberSetupOnAndroid() throws Exception {
        orgMemberId = orgMemberIdPrimary;
        registerPasswordlessWithExplicitOrgOnRegister(orgMemberIdPrimary);
        fillRegistrationSecurityQuestions();
        skipRegistrationPassphrase();
        dismissRegistrationDialogs();
        waitForHomeScreen("after first member registration");
        logoutFromHome();
        waitForLoginScreen();

        String linkedMemberId = CrossPlatformAuthConstants.deriveLinkedOrgMemberId(orgMemberIdPrimary);
        orgMemberId = linkedMemberId;
        tapRegisterLink();
        registerPasswordlessLinkedMember();
        fillLoginSecurityQuestions();
        dismissBlockingDialogIfPresent();
        UiObject skipPassphrase = device.findObject(new UiSelector().resourceId(PASSPHRASE_SKIP_ID));
        if (skipPassphrase.waitForExists(5_000)) {
            skipRegistrationPassphrase();
        }
        dismissPendingApprovalAndReturnToLogin();
        Log.i(TAG, "[cross-platform-link-pending] org=" + orgName
                + " primary=" + orgMemberIdPrimary + " linked=" + linkedMemberId);
    }

    private void provisionLinkSecondMemberFinalizeOnAndroid() throws Exception {
        ensureOnLoginScreen("before approved second member login");
        loginPasswordlessWithExplicitMember(orgMemberId);
        waitForHomeScreen("after approved second member login");
    }

    /**
     * After link_setup the app process may still restore a prior session (Keep me signed in),
     * so finalize can open Files instead of login. Get back to editTextUserId before filling.
     */
    private void ensureOnLoginScreen(String phase) throws Exception {
        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        while (System.currentTimeMillis() < deadline) {
            if (device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextUserId"))
                    .waitForExists(2_000)) {
                return;
            }
            if (tryWaitForHomeScreen(2_000)) {
                Log.i(TAG, "ensureOnLoginScreen: logging out from home (" + phase + ")");
                logoutFromHome();
                device.waitForIdle(UI_WAIT_MS);
                continue;
            }
            UiObject regEmail = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextRegEmail"));
            if (regEmail.waitForExists(1_000)) {
                device.pressBack();
                device.waitForIdle(UI_WAIT_MS);
                continue;
            }
            dismissBlockingDialogIfPresent();
            launchApp();
            device.waitForIdle(UI_WAIT_MS);
        }
        fail("Login screen not available " + phase + " (editTextUserId missing)");
    }

    private void loadFixtureForFinalize() throws Exception {
        String fixtureJsonB64 = InstrumentationRegistry.getArguments().getString("pendingFixtureJsonB64");
        if (fixtureJsonB64 != null && !fixtureJsonB64.isEmpty()) {
            applyFixtureJson(new JSONObject(new String(Base64.getDecoder().decode(fixtureJsonB64), StandardCharsets.UTF_8)));
            return;
        }
        String fixturePath = InstrumentationRegistry.getArguments().getString("fixturePath", outputPath);
        File file = new File(fixturePath);
        if (!file.exists()) {
            fail("Fixture file missing for link_finalize: " + fixturePath);
        }
        StringBuilder builder = new StringBuilder();
        try (BufferedReader reader = new BufferedReader(
                new InputStreamReader(new FileInputStream(file), StandardCharsets.UTF_8))) {
            String line;
            while ((line = reader.readLine()) != null) {
                builder.append(line);
            }
        }
        applyFixtureJson(new JSONObject(builder.toString()));
    }

    private void applyFixtureJson(JSONObject fixture) throws Exception {
        orgName = fixture.optString("orgName", orgName);
        email = fixture.optString("email", email);
        orgMemberIdPrimary = fixture.optString("primaryOrgMemberId", orgMemberIdPrimary);
        orgMemberId = fixture.optString("orgMemberId", orgMemberId);
        JSONArray questions = fixture.optJSONArray("securityQuestions");
        if (questions != null) {
            answers.clear();
            for (int i = 0; i < questions.length(); i++) {
                JSONObject item = questions.getJSONObject(i);
                answers.add(item.optString("answer", "a" + (i + 1)));
            }
        }
    }

    private void buildTestIds() {
        // S3 bucket is bayun-test-<orgName>; AWS rejects underscores in bucket names.
        String stamp = new SimpleDateFormat("yyyyMMddHHmmssSSS", Locale.US).format(new Date());
        password = InstrumentationRegistry.getArguments().getString("password", "1111");
        if ("password".equals(scenarioId)) {
            // First-SA: org domain == email domain (Python hello_bayun smoke parity).
            orgName = "cpporgandroid" + stamp + ".com";
            String local = "testuserandroid" + stamp;
            orgMemberId = local + "@" + orgName;
            email = orgMemberId + "#skip";
            return;
        }
        if ("link_second_member".equals(scenarioId)) {
            orgName = "cpporgandroid" + stamp + ".com";
            String local = "testuserandroid" + stamp;
            orgMemberIdPrimary = local + "@" + orgName;
            email = CrossPlatformAuthConstants.buildCrossPlatformEmail(orgMemberIdPrimary, orgName);
            orgMemberId = CrossPlatformAuthConstants.deriveLinkedOrgMemberId(orgMemberIdPrimary);
            return;
        }
        // passwordless_sqa_*: first-SA parity (org domain == email domain).
        orgName = "cpporgandroid" + stamp + ".com";
        String local = "testuserandroid" + stamp;
        orgMemberId = local + "@" + orgName;
        email = CrossPlatformAuthConstants.buildCrossPlatformEmail(orgMemberId, orgName);
    }

    private static String formatIsoUtc(Date date) {
        SimpleDateFormat formatter = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Locale.US);
        formatter.setTimeZone(TimeZone.getTimeZone("UTC"));
        return formatter.format(date);
    }

    private void registerWithPassword() throws UiObjectNotFoundException {
        ensureSwitchOn(PACKAGE + ":id/chb_reg_type");
        enableExplicitOrgOnRegister();
        setTextIfExists(PACKAGE + ":id/editTextRegOrgName", orgName);
        setTextIfExists(PACKAGE + ":id/editTextRegUserId", orgMemberId);
        setTextIfExists(PACKAGE + ":id/editTextRegUserPassword", password);
        tapSignUpButton();
        dismissBlockingDialogIfPresent();
    }

    private void enableExplicitOrgOnRegister() throws UiObjectNotFoundException {
        setTextIfExists(PACKAGE + ":id/editTextRegEmail", email);
        ensureSwitchOn(PACKAGE + ":id/switch_reg_set_org");
        device.waitForIdle(UI_WAIT_MS);
    }

    private void registerPasswordlessWithExplicitOrgOnRegister(String memberIdForRegister)
            throws UiObjectNotFoundException {
        ensureSwitchOff(PACKAGE + ":id/chb_reg_type");
        enableExplicitOrgOnRegister();
        setTextIfExists(PACKAGE + ":id/editTextRegOrgName", orgName);
        setTextIfExists(PACKAGE + ":id/editTextRegUserId", memberIdForRegister);
        tapSignUpButton();
        dismissBlockingDialogIfPresent();
        waitForSecurityQuestionsScreen();
    }

    // First-SA passwordless: same explicit org/member as link path (email domain == org).
    private void registerPasswordlessAccount() throws UiObjectNotFoundException {
        registerPasswordlessWithExplicitOrgOnRegister(orgMemberId);
    }

    private void registerPasswordlessLinkedMember() throws UiObjectNotFoundException {
        ensureSwitchOff(PACKAGE + ":id/chb_reg_type");
        enableExplicitOrgOnRegister();
        setTextIfExists(PACKAGE + ":id/editTextRegOrgName", orgName);
        setTextIfExists(PACKAGE + ":id/editTextRegUserId", orgMemberId);
        tapSignUpButton();
        dismissBlockingDialogIfPresent();
        waitForSecurityQuestionsScreen();
    }

    private void tapSignUpButton() throws UiObjectNotFoundException {
        // Soft keyboard covers signUp on small AVDs (ScrollView is not scrollable, so
        // UiScrollable swipes do not reveal it and can leave the register screen).
        try {
            onView(withId(R.id.editTextRegEmail)).perform(closeSoftKeyboard());
        } catch (RuntimeException ignored) {
            // Fall through — button may already be visible.
        }
        device.waitForIdle(UI_WAIT_MS);
        UiObject2 registerButton = device.wait(Until.findObject(By.res(PACKAGE, "signUp")), UI_WAIT_MS);
        if (registerButton == null) {
            registerButton = device.wait(
                    Until.findObject(By.res(PACKAGE, "signUp").clickable(true)), UI_WAIT_MS);
        }
        if (registerButton == null) {
            // Last resort: gentle swipe inside the form, not a full-screen UiScrollable fling.
            int width = device.getDisplayWidth();
            int height = device.getDisplayHeight();
            device.swipe(width / 2, (int) (height * 0.65), width / 2, (int) (height * 0.35), 40);
            device.waitForIdle(400);
            registerButton = device.wait(Until.findObject(By.res(PACKAGE, "signUp")), UI_WAIT_MS);
        }
        assertTrue("Register button missing", registerButton != null);
        registerButton.click();
    }

    private void loginAfterProvision() throws Exception {
        if ("password".equals(scenarioId)) {
            ensureSwitchOn(PACKAGE + ":id/switch_login_with_password");
            device.waitForIdle(UI_WAIT_MS);
            setTextIfExists(PACKAGE + ":id/editTextUserId", email.isEmpty() ? orgMemberId : email);
            device.waitForIdle(UI_WAIT_MS);
            ensureSwitchOn(PACKAGE + ":id/switch_set_org");
            device.waitForIdle(UI_WAIT_MS);
            setTextIfExists(PACKAGE + ":id/editTextOrgName", orgName);
            setTextIfExists(PACKAGE + ":id/editTextUserId", orgMemberId);
            setTextIfExists(PACKAGE + ":id/editTextUserPassword", password);
            tapLoginButton();
            dismissBlockingDialogIfPresent();
            return;
        }

        // Explicit org/member — matches first-SA register and avoids email-only Pending Authorization.
        loginPasswordlessWithExplicitMember(orgMemberId);

        if ("passwordless_sqa_passphrase".equals(scenarioId)) {
            UiObject passphraseField = device.findObject(new UiSelector().resourceId(PASSPHRASE_FIELD_ID));
            if (passphraseField.waitForExists(10_000)) {
                passphraseField.click();
                passphraseField.clearTextField();
                passphraseField.setText(PASSPHRASE);
                tapPassphraseContinueButton();
                dismissBlockingDialogIfPresent();
            }
        }
    }

    private void writeFixtureFile() throws Exception {
        Context context = InstrumentationRegistry.getInstrumentation().getTargetContext();
        String appId = context.getString(R.string.app_id);
        String lmsBaseUrl = context.getString(R.string.base_url);

        JSONObject fixture = new JSONObject();
        fixture.put("scenarioId", scenarioId);
        fixture.put("runId", scenarioId + "_android_" + System.currentTimeMillis());
        fixture.put("provisionedAt", formatIsoUtc(new Date()));
        fixture.put("provisionedBy", "tests-android-bayuns3");
        fixture.put("provisionClient", "Android BayunS3");
        fixture.put("lmsBaseUrl", "http://localhost:8080/");
        fixture.put("lmsBaseUrlAndroid", lmsBaseUrl);
        fixture.put("appId", appId);
        fixture.put("orgName", orgName);
        fixture.put("orgMemberId", orgMemberId);
        fixture.put("email", email);
        fixture.put("totalQuestions", TOTAL_QUESTIONS);
        fixture.put("minimumCorrectQuestions", MINIMUM_CORRECT);
        JSONArray questions = new JSONArray();
        for (int i = 0; i < TOTAL_QUESTIONS; i++) {
            JSONObject item = new JSONObject();
            item.put("question", "q" + (i + 1));
            item.put("answer", answers.get(i));
            questions.put(item);
        }
        fixture.put("securityQuestions", questions);
        if ("password".equals(scenarioId)) {
            fixture.put("password", password);
        }
        if ("passwordless_sqa_passphrase".equals(scenarioId)) {
            fixture.put("passphrase", PASSPHRASE);
        }
        if ("passwordless_sqa_skip_passphrase".equals(scenarioId)) {
            fixture.put("skipPassphrase", true);
        }
        if ("link_second_member".equals(scenarioId)) {
            fixture.put("skipPassphrase", true);
            fixture.put("linkSecondMember", true);
            fixture.put("primaryOrgMemberId", orgMemberIdPrimary);
            String provisionPhase = InstrumentationRegistry.getArguments().getString("provisionPhase", "full");
            if ("link_setup".equals(provisionPhase)) {
                fixture.put("pendingApproval", true);
            }
        }
        fixture.put("loginSessionId", "android-provision-" + System.currentTimeMillis());

        byte[] bytes = fixture.toString(2).getBytes(StandardCharsets.UTF_8);
        File out = new File(outputPath);
        File parent = out.getParentFile();
        if (parent != null) {
            parent.mkdirs();
        }
        try (FileOutputStream stream = new FileOutputStream(out)) {
            stream.write(bytes);
        }
        Log.i(TAG, "Fixture written to " + outputPath);
        Log.i(TAG, "[cross-platform-fixture]" + fixture.toString());
    }

    private void setTextIfExists(String resourceId, String value) throws UiObjectNotFoundException {
        UiObject field = device.findObject(new UiSelector().resourceId(resourceId));
        // Login/register fields can lag after session restore / switch toggles — use flow timeout.
        if (!field.waitForExists(FLOW_WAIT_MS)) {
            fail("Field missing: " + resourceId);
        }
        field.click();
        field.clearTextField();
        field.setText(value);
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

    /** Wait until registration SQA rows are rebuilt after slider changes (default 5 → configured n). */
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
            device.waitForIdle(300);
            return;
        } catch (RuntimeException ignored) {
        }
        try {
            onView(withHint("Answer")).perform(closeSoftKeyboard());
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

    private void setRegistrationPassphrase() throws UiObjectNotFoundException {
        UiObject field = device.findObject(new UiSelector().resourceId(PASSPHRASE_FIELD_ID));
        if (!field.waitForExists(FLOW_WAIT_MS)) {
            fail("Passphrase field missing (editTextPassphraseText)");
        }
        field.click();
        field.clearTextField();
        field.setText(PASSPHRASE);
        tapPassphraseContinueButton();
        dismissBlockingDialogIfPresent();
    }

    private void skipRegistrationPassphrase() throws UiObjectNotFoundException {
        UiObject skip = device.findObject(new UiSelector().resourceId(PASSPHRASE_SKIP_ID));
        if (!skip.waitForExists(FLOW_WAIT_MS)) {
            skip = device.findObject(new UiSelector().text("Skip"));
        }
        if (!skip.waitForExists(UI_WAIT_MS)) {
            skip = device.findObject(new UiSelector().textContains("Skip"));
        }
        assertTrue("Passphrase skip link not shown", skip.exists());
        skip.click();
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
            // Re-query after each fill — keyboard/scroll can invalidate prior UiObject2 refs.
            answerFields = device.findObjects(By.hint("Answer"));
            if (answerFields.size() <= i) {
                swipeUpToRevealFields();
                answerFields = device.findObjects(By.hint("Answer"));
            }
            assertTrue("Login answer field " + (i + 1) + " missing", answerFields.size() > i);
            UiObject2 answer = answerFields.get(i);
            answer.click();
            answer.clear();
            answer.setText(answers.get(i));
            hideSoftKeyboardQuietly();
        }
        clickSecurityQuestionsSubmit();
    }

    private void waitForHomeScreen(String phase) {
        if (!tryWaitForHomeScreen(FLOW_WAIT_MS)) {
            fail("Home screen (Files) not shown " + phase);
        }
    }

    private boolean tryWaitForHomeScreen(long timeoutMs) {
        long deadline = System.currentTimeMillis() + timeoutMs;
        while (System.currentTimeMillis() < deadline) {
            dismissRuntimePermissionDialogs();
            if (device.findObject(By.text("Files")) != null) {
                return true;
            }
            device.waitForIdle(500);
        }
        return device.findObject(By.text("Files")) != null;
    }

    private void dismissRuntimePermissionDialogs() {
        for (int i = 0; i < 4; i++) {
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
            break;
        }
    }

    private void dismissRegistrationDialogs() {
        for (int i = 0; i < 6; i++) {
            dismissBlockingDialogIfPresent();
            dismissRuntimePermissionDialogs();
            UiObject ok = device.findObject(new UiSelector().text("OK"));
            if (ok.waitForExists(2_000)) {
                try {
                    ok.click();
                } catch (UiObjectNotFoundException ignored) {
                    // Dialog may have closed.
                }
            }
            device.waitForIdle(UI_WAIT_MS);
            if (tryWaitForHomeScreen(5_000)) {
                return;
            }
            if (device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextUserId"))
                    .waitForExists(2_000)) {
                return;
            }
        }
    }

    private void logoutFromHome() {
        // Meet top-bar hamburger (meet_topbar_menu) replaced legacy more_button.
        UiObject2 menu = device.wait(Until.findObject(By.res(PACKAGE, "meet_topbar_menu")), UI_WAIT_MS);
        if (menu == null) {
            int moreId = InstrumentationRegistry.getInstrumentation().getTargetContext()
                    .getResources()
                    .getIdentifier("more_button", "id", PACKAGE);
            if (moreId != 0) {
                try {
                    onView(withId(moreId)).perform(click());
                } catch (RuntimeException ignored) {
                    menu = null;
                }
            }
        } else {
            menu.click();
        }
        UiObject2 logout = device.wait(Until.findObject(By.text("Logout")), UI_WAIT_MS);
        assertTrue("Logout not found in Options", logout != null);
        logout.click();
        device.waitForIdle(UI_WAIT_MS);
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

    private void tapPassphraseContinueButton() throws UiObjectNotFoundException {
        UiObject continueButton = device.findObject(new UiSelector().resourceId(PASSPHRASE_CONTINUE_ID));
        if (!continueButton.waitForExists(UI_WAIT_MS)) {
            continueButton = device.findObject(new UiSelector().text("Submit"));
        }
        if (!continueButton.waitForExists(UI_WAIT_MS)) {
            continueButton = device.findObject(new UiSelector().text("Continue"));
        }
        assertTrue("Passphrase continue button missing", continueButton.exists());
        continueButton.click();
    }

    private void tapSubmitButton() throws UiObjectNotFoundException {
        hideSoftKeyboardQuietly();
        device.waitForIdle(400);
        if (clickSubmitIfPresent(UI_WAIT_MS)) {
            return;
        }
        swipeUpToRevealFields();
        try {
            UiScrollable scroll = new UiScrollable(new UiSelector().scrollable(true));
            scroll.setMaxSearchSwipes(12);
            scroll.scrollToEnd(12);
        } catch (UiObjectNotFoundException ignored) {
        }
        device.waitForIdle(400);
        if (clickSubmitIfPresent(UI_WAIT_MS)) {
            return;
        }
        // Pinned below ScrollView — tap bottom action strip, then retry once.
        int x = device.getDisplayWidth() / 2;
        int y = device.getDisplayHeight() - 160;
        device.click(x, y);
        device.waitForIdle(500);
        assertTrue("Submit button missing", clickSubmitIfPresent(UI_WAIT_MS));
    }

    /** textAllCaps renders "SUBMIT"; wait — do not use exists() (0ms) under the soft keyboard. */
    private boolean clickSubmitIfPresent(long timeoutMs) throws UiObjectNotFoundException {
        UiSelector[] selectors = new UiSelector[] {
                new UiSelector().resourceId(PACKAGE + ":id/btnSubmit"),
                new UiSelector().resourceId("com.bayunsystems.bayunsdk:id/btnSubmit"),
                new UiSelector().text("SUBMIT"),
                new UiSelector().textContains("SUBMIT"),
        };
        long per = Math.max(1_500L, timeoutMs / selectors.length);
        for (UiSelector selector : selectors) {
            UiObject submit = device.findObject(selector);
            if (submit.waitForExists(per)) {
                submit.click();
                return true;
            }
        }
        return false;
    }

    private void waitForSecurityQuestionsScreen() {
        waitForSecurityQuestionsScreen(false);
    }

    /**
     * @param allowHomeSuccess when true (finalize login), reaching Files means login already
     *     completed (no SQA needed). When false, OK dialogs fail fast with their message.
     */
    private void waitForSecurityQuestionsScreen(boolean allowHomeSuccess) {
        long deadline = System.currentTimeMillis() + FLOW_WAIT_MS;
        while (System.currentTimeMillis() < deadline) {
            if (securityQuestionsUiVisible()) {
                waitUntilSecurityQuestionsEditable();
                return;
            }
            if (device.findObject(new UiSelector().resourceId(PASSPHRASE_FIELD_ID)).exists()) {
                return;
            }
            if (allowHomeSuccess && tryWaitForHomeScreen(1_000)) {
                Log.i(TAG, "Login reached home without SQA screen");
                return;
            }
            UiObject notApproved = device.findObject(new UiSelector().textContains("NOT Approved"));
            if (notApproved.exists()) {
                fail("Login blocked: member still NOT Approved");
            }
            UiObject validationFailed = device.findObject(new UiSelector().textContains("Validation failed"));
            if (validationFailed.exists()) {
                fail("Login blocked: Validation failed");
            }
            UiObject userMsg = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/textViewUserIdMessage"));
            try {
                if (userMsg.exists()) {
                    String msg = userMsg.getText();
                    if (msg != null && msg.contains("Sign-in failed")) {
                        fail("Login failed: " + msg);
                    }
                }
            } catch (UiObjectNotFoundException ignored) {
            }
            UiObject ok = device.findObject(new UiSelector().text("OK"));
            if (ok.exists()) {
                String dialogText = readVisibleAlertText();
                fail("Blocked by dialog before security questions: " + dialogText);
            }
            device.waitForIdle(500);
        }
        fail("Security questions screen did not appear. " + dumpLoginUiState());
    }

    private String dumpLoginUiState() {
        StringBuilder sb = new StringBuilder();
        try {
            UiObject userMsg = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/textViewUserIdMessage"));
            if (userMsg.exists() && userMsg.getText() != null && !userMsg.getText().isEmpty()) {
                sb.append("userIdMsg=").append(userMsg.getText()).append("; ");
            }
            UiObject emailMsg = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/textViewLoginEmailMessage"));
            if (emailMsg.exists() && emailMsg.getText() != null && !emailMsg.getText().isEmpty()) {
                sb.append("emailMsg=").append(emailMsg.getText()).append("; ");
            }
            UiObject org = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextOrgName"));
            if (org.exists()) {
                sb.append("org=").append(org.getText()).append("; ");
            }
            UiObject member = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextUserId"));
            if (member.exists()) {
                sb.append("member=").append(member.getText()).append("; ");
            }
            UiObject2 setOrg = device.findObject(By.res(PACKAGE, "switch_set_org"));
            if (setOrg != null) {
                sb.append("setOrg=").append(setOrg.isChecked()).append("; ");
            }
            if (tryWaitForHomeScreen(500)) {
                sb.append("onHome=true; ");
            }
        } catch (Exception e) {
            sb.append("dumpError=").append(e.getMessage());
        }
        return sb.length() == 0 ? "(no login UI state)" : sb.toString();
    }

    private boolean securityQuestionsUiVisible() {
        if (device.findObject(By.res(PACKAGE, "spinner_total_questions")) != null) {
            return true;
        }
        if (device.findObject(By.res("com.bayunsystems.bayunsdk", "spinner_total_questions")) != null) {
            return true;
        }
        if (device.findObject(By.hint("Question 1")) != null) {
            return true;
        }
        if (device.findObject(By.hint("Answer")) != null) {
            return true;
        }
        if (device.findObject(By.hint("Answer 1")) != null) {
            return true;
        }
        return device.findObject(By.text("Security Questions")) != null
                || device.findObject(By.textContains("Answer at least")) != null;
    }

    private String readVisibleAlertText() {
        UiObject2 alertTitle = device.findObject(By.res("android", "alertTitle"));
        if (alertTitle != null && alertTitle.getText() != null) {
            return alertTitle.getText();
        }
        UiObject2 message = device.findObject(By.res("android", "message"));
        if (message != null && message.getText() != null) {
            return message.getText();
        }
        return "(no dialog text)";
    }

    private void waitUntilSecurityQuestionsEditable() {
        // Login SQA uses hint "Answer"; registration uses "Question 1" / "Answer 1".
        // Poll all variants — do not burn 60s on registration hint before login fields.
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
            onView(withHint("Question 1")).perform(closeSoftKeyboard());
        } catch (RuntimeException ignored) {
        }
        device.waitForIdle(500);
        tapSubmitButton();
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
        String name = resourceId.substring(resourceId.lastIndexOf('/') + 1);
        UiObject2 toggle = device.wait(Until.findObject(By.res(PACKAGE, name)), UI_WAIT_MS);
        assertTrue("Switch missing: " + name, toggle != null);
        if (Boolean.TRUE.equals(toggle.isChecked())) {
            toggle.click();
            device.waitForIdle(UI_WAIT_MS);
        }
        if (Boolean.TRUE.equals(toggle.isChecked())) {
            toggle.click();
            device.waitForIdle(UI_WAIT_MS);
        }
        assertTrue("Switch still on: " + name, !Boolean.TRUE.equals(toggle.isChecked()));
    }

    private void ensureSwitchOn(String resourceId) throws UiObjectNotFoundException {
        String name = resourceId.substring(resourceId.lastIndexOf('/') + 1);
        UiObject2 toggle = device.wait(Until.findObject(By.res(PACKAGE, name)), UI_WAIT_MS);
        assertTrue("Switch missing: " + name, toggle != null);
        if (!Boolean.TRUE.equals(toggle.isChecked())) {
            toggle.click();
            device.waitForIdle(UI_WAIT_MS);
        }
        if (!Boolean.TRUE.equals(toggle.isChecked())) {
            toggle.click();
            device.waitForIdle(UI_WAIT_MS);
        }
        assertTrue("Switch still off: " + name, Boolean.TRUE.equals(toggle.isChecked()));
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

    private void loginPasswordlessWithExplicitMember(String memberIdForLogin) throws Exception {
        ensureOnLoginScreen("loginPasswordlessWithExplicitMember");
        ensureSwitchOff(PACKAGE + ":id/switch_login_with_password");
        // Combined login field (switch off) → enable set-org so email moves to editTextLoginEmail.
        setTextIfExists(PACKAGE + ":id/editTextUserId", email);
        ensureSwitchOn(PACKAGE + ":id/switch_set_org");
        device.waitForIdle(UI_WAIT_MS);
        UiObject orgField = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextOrgName"));
        assertTrue("Org name field not visible after enabling set-org", orgField.waitForExists(UI_WAIT_MS));
        setTextIfExists(PACKAGE + ":id/editTextOrgName", orgName);
        // Member id last — email autofill otherwise overwrites it with the primary id from email.
        setTextIfExists(PACKAGE + ":id/editTextUserId", memberIdForLogin);
        UiObject memberField = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextUserId"));
        String memberText = memberField.getText();
        assertTrue(
                "Member id not set (got '" + memberText + "', expected '" + memberIdForLogin + "')",
                memberIdForLogin.equals(memberText));
        Log.i(TAG, "loginPasswordless: org=" + orgName + " member=" + memberIdForLogin);
        tapLoginButton();
        // Do not dismiss OK here — that hides NOT Approved / login errors before we can assert.
        waitForSecurityQuestionsScreen(true);
        if (tryWaitForHomeScreen(2_000)) {
            return;
        }
        if (device.findObject(new UiSelector().resourceId(PASSPHRASE_FIELD_ID)).exists()) {
            return;
        }
        fillLoginSecurityQuestions();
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
            UiObject regEmail = device.findObject(new UiSelector().resourceId(PACKAGE + ":id/editTextRegEmail"));
            if (regEmail.waitForExists(1_000)) {
                device.pressBack();
                device.waitForIdle(UI_WAIT_MS);
                continue;
            }
            if (tryWaitForHomeScreen(2_000)) {
                logoutFromHome();
                waitForLoginScreen();
                return;
            }
            device.waitForIdle(500);
        }
        fail("Second member link did not return to login after pending approval");
    }
}
