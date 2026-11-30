package com.bayun.bayuns3;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import androidx.test.uiautomator.UiDevice;

import org.json.JSONObject;
import org.junit.After;
import org.junit.Before;
import org.junit.FixMethodOrder;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.junit.runners.MethodSorters;

/**
 * Android Admin mobile regression (checklist A–D): drawer UX, Groups tab, Transactions cards.
 *
 * Run (after pushing fixture):
 *   cd Tests && npm run test:auth:android:admin-mobile-regression
 */
@RunWith(AndroidJUnit4.class)
@FixMethodOrder(MethodSorters.NAME_ASCENDING)
public class AdminMobileRegressionTest {

    private static boolean adminSessionReady = false;

    private UiDevice device;
    private AdminMobileTestSupport support;
    private JSONObject fixture;

    @Before
    public void setUp() throws Exception {
        device = UiDevice.getInstance(InstrumentationRegistry.getInstrumentation());
        support = new AdminMobileTestSupport(device);
        fixture = support.readFixture(support.resolveFixturePath());
        support.setReloginFixture(fixture);

        try {
            if (adminSessionReady) {
                support.stabilizeBetweenRegressionTests();
                return;
            }

            device.pressHome();
            support.launchApp();
            support.waitForLoginScreen();
            support.clearLogcat();
            support.loginFromFixture(fixture);
            support.openAdminFromHome();
            support.waitForAdminPortalReady();
            adminSessionReady = true;
        } catch (Throwable t) {
            adminSessionReady = false;
            throw t;
        }
    }

    @After
    public void resetAdminBetweenTests() {
        if (!adminSessionReady) {
            return;
        }
        support.resetDrawerIfOpen();
        support.navigateToMembersIfNeeded();
    }

    /** A: hamburger opens drawer; backdrop tap closes it. */
    @Test
    public void test01_adminDrawerOpenCloseAndBackdropDismiss() {
        support.openMobileMenu();
        assertTrue(
                "Drawer did not open",
                support.waitForDrawerOpen(AdminMobileTestSupport.UI_WAIT_MS));
        support.dismissDrawerViaBackdrop();
        assertTrue(
                "Drawer did not close after backdrop tap",
                support.waitForDrawerClosed(AdminMobileTestSupport.FLOW_WAIT_MS));
    }

    /** B: Admin Groups → Your Groups tab loads without decrypt error banner. */
    @Test
    public void test02_adminGroupsYourGroupsTabLoads() {
        support.openGroupsYourGroupsTab();
        assertFalse(
                "Groups decrypt/load error visible",
                support.waitForVisibleTextContains("Pull to refresh or reopen Admin", 3_000L));
    }

    /** C: Transactions → Security Admin tab → expand first card approval history. */
    @Test
    public void test03_adminTransactionsExpandApprovalHistory() {
        support.openTransactionsAndExpandFirstRow();
    }

    /** A: all SideDrawer menu pages reach expected headings (WebView text). */
    @Test
    public void test04_adminAllDrawerMenuPagesLoad() {
        support.smokeAllDrawerMenuPages();
    }
}
