package com.bayun.util;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Derives org name and member id from an email-shaped login id (same rules as iOS BayunEmailOrgExtract).
 * <p>
 * When the id contains {@code @}, org name is the full domain after {@code @} (e.g. {@code org17.com},
 * {@code org17.in}), not only the subdomain label or the {@code orgNN} segment from the local part.
 */
public final class BayunEmailOrgExtract {

    private static final Pattern ORG_DIGITS = Pattern.compile("org[0-9]+", Pattern.CASE_INSENSITIVE);

    private BayunEmailOrgExtract() {
    }

    public static final class Result {
        public final String orgName;
        public final String orgMemberId;

        public Result(String orgName, String orgMemberId) {
            this.orgName = orgName != null ? orgName : "";
            this.orgMemberId = orgMemberId != null ? orgMemberId : "";
        }
    }

    public static Result fromEmail(String email) {
        if (email == null) {
            return new Result("", "");
        }
        String trimmed = email.trim();
        if (trimmed.isEmpty()) {
            return new Result("", "");
        }

        String lower = trimmed.toLowerCase();
        // Strip tester OTP bypass suffix so domain/orgMemberId stay clean (e.g. user@org.com#skip).
        final String skipSuffix = "#skip";
        if (lower.endsWith(skipSuffix)) {
            lower = lower.substring(0, lower.length() - skipSuffix.length()).trim();
        }
        int at = lower.indexOf('@');
        String local = at >= 0 ? lower.substring(0, at) : lower;
        String domain = at >= 0 && at + 1 < lower.length() ? lower.substring(at + 1) : "";
        // Member id is the full email/login id (not local-part only).
        String orgMemberId = lower;

        // Full hostname after @ (includes TLD: .com, .in, etc.) — must match LMS org registration.
        if (!domain.isEmpty()) {
            return new Result(domain, orgMemberId);
        }

        Matcher m = ORG_DIGITS.matcher(local);
        if (m.find()) {
            return new Result(local.substring(m.start(), m.end()), orgMemberId);
        }

        return new Result(local.isEmpty() ? "" : local, orgMemberId);
    }
}
