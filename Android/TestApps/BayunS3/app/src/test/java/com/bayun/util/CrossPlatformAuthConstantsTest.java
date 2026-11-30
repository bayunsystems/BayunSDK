package com.bayun.util;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotEquals;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public class CrossPlatformAuthConstantsTest {

    @Test
    public void deriveLinkedOrgMemberId_appendsM2Suffix() {
        assertEquals("testuser_m2", CrossPlatformAuthConstants.deriveLinkedOrgMemberId("testuser"));
        assertEquals("testuser_m2", CrossPlatformAuthConstants.deriveLinkedOrgMemberId("TestUser"));
    }

    @Test
    public void deriveLinkedOrgMemberId_avoidsInvalidEmailConcatenation() {
        String primary = "user1@auto123.com";
        String linked = CrossPlatformAuthConstants.deriveLinkedOrgMemberId(primary);
        assertEquals("user1@auto123.com_m2", linked);
        assertNotEquals(primary + "b", linked);
        assertTrue("linked id must not look like corrupted TLD", !linked.endsWith(".comb"));
    }

    @Test
    public void deriveLinkedOrgMemberId_whenAlreadyM2_appendsX() {
        assertEquals("member_m2x", CrossPlatformAuthConstants.deriveLinkedOrgMemberId("member_m2"));
    }

    @Test
    public void buildCrossPlatformEmail_matchesWebHarnessPattern() {
        String email = CrossPlatformAuthConstants.buildCrossPlatformEmail(
                "testuser_android_1",
                "cpporgandroid123");
        assertEquals("testuser_android_1@cpporgandroid123.crossplatform.test#skip", email);
    }

    @Test
    public void buildCrossPlatformEmail_domainEqualsOrgForFirstSa() {
        String email = CrossPlatformAuthConstants.buildCrossPlatformEmail(
                "user1@cpporgandroid123.com",
                "cpporgandroid123.com");
        assertEquals("user1@cpporgandroid123.com#skip", email);
    }

    @Test
    public void sameEmail_twoDistinctMemberIds() {
        String orgName = "cpporgandroid999.com";
        String primary = "testuserandroid999@" + orgName;
        String email = CrossPlatformAuthConstants.buildCrossPlatformEmail(primary, orgName);
        String linked = CrossPlatformAuthConstants.deriveLinkedOrgMemberId(primary);
        assertNotEquals(primary, linked);
        assertEquals(email, CrossPlatformAuthConstants.buildCrossPlatformEmail(primary, orgName));
        assertEquals(email, CrossPlatformAuthConstants.buildCrossPlatformEmail(linked, orgName));
    }
}
