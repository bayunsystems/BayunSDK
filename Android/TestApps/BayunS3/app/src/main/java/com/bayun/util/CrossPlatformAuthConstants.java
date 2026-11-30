package com.bayun.util;

import java.util.Locale;

/**
 * Cross-platform auth test constants (mirrors Tests/shared/cross-platform-auth-constants.mjs).
 */
public final class CrossPlatformAuthConstants {

    private CrossPlatformAuthConstants() {
    }

    /** Second linked member id for same-email multi-member tests. */
    public static String deriveLinkedOrgMemberId(String orgMemberId) {
        String base = orgMemberId == null || orgMemberId.isEmpty()
                ? "member"
                : orgMemberId.toLowerCase(Locale.US);
        if (base.endsWith("_m2")) {
            return base + "x";
        }
        return base + "_m2";
    }

    public static String buildCrossPlatformEmail(String orgMemberId, String orgName) {
        String org = orgName == null || orgName.isEmpty() ? "org.com" : orgName;
        String local = orgMemberId == null || orgMemberId.isEmpty() ? "user1" : orgMemberId;
        int at = local.indexOf('@');
        if (at >= 0) {
            local = local.substring(0, at);
        }
        // First-SA / company-owned: email domain must equal org (Python hello_bayun smoke parity).
        // Debug apps force email OTP; LMS accepts #skip as 204 bypass.
        if (org.contains(".")) {
            return local + "@" + org + "#skip";
        }
        String safeOrg = org.replaceAll("[^a-zA-Z0-9]", "");
        return local + "@" + safeOrg + ".crossplatform.test#skip";
    }
}
