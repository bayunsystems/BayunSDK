package com.bayun.util;

import static org.junit.Assert.assertEquals;

import org.junit.Test;

public class BayunEmailOrgExtractTest {

    @Test
    public void fromEmail_usesFullEmailAsMemberId_andFullDomainAsOrg() {
        BayunEmailOrgExtract.Result r =
                BayunEmailOrgExtract.fromEmail("Alice@Org17.Com");
        assertEquals("org17.com", r.orgName);
        assertEquals("alice@org17.com", r.orgMemberId);
    }

    @Test
    public void fromEmail_withoutAt_fallsBackToOrgDigitsInLocal() {
        BayunEmailOrgExtract.Result r = BayunEmailOrgExtract.fromEmail("userorg42");
        assertEquals("org42", r.orgName);
        assertEquals("userorg42", r.orgMemberId);
    }

    @Test
    public void fromEmail_stripsOtpSkipSuffixFromDomainAndMemberId() {
        BayunEmailOrgExtract.Result r =
                BayunEmailOrgExtract.fromEmail("Alice@Org17.Com#skip");
        assertEquals("org17.com", r.orgName);
        assertEquals("alice@org17.com", r.orgMemberId);
    }
}
