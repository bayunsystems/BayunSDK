package com.bayun.util

/**
 * User-facing error copy aligned with WebSDK `BayunErrorUserMessages.js` (CF-34).
 * Host apps (BayunS3) should call [userFacingMessage] before showing auth/registration failures.
 */
object BayunErrorUserMessages {

    const val INCORRECT_PASSCODE = "Incorrect passcode"
    const val INCORRECT_PASSPHRASE = "Incorrect passphrase"
    const val INVALID_CREDENTIALS = "Invalid credentials"
    const val AUTHENTICATION_FAILED = "Authentication failed."
    const val ACCESS_DENIED = "Access denied."
    const val USER_INACTIVE =
        "Please contact your admin to activate your account"
    const val APP_NOT_LINKED =
        "App not linked with Member account. Please link the app through admin panel."
    const val APP_NOT_EXIST_FOR_ORG =
        "App is not linked to the Org. Try to Register your account with the App and wait for an Admin to approve"
    const val MEMBER_NOT_APPROVED_YET =
        "Account registered, but not approved yet. Wait for your admin to approve and try logging in (do not register again)"
    const val ACCOUNT_PENDING_AUTHORIZATION =
        "Account Pending Authorization. Wait for the application service to authorize, and then try logging in again"
    const val MEMBER_APP_NOT_APPROVED =
        "This application is not approved. Please contact your admin to approve the application."
    const val REGISTRATION_FAILED_APP_NOT_APPROVED =
        "Registration failed. Application is not approved, please contact your admin for the application approval."
    const val APP_DOES_NOT_HAVE_THE_CORRECT_ROLE =
        "App does not have permission to create a new Org. Check with your admin or the app-provider"
    const val MEMBER_CREATION_APP_KEY_PAIR_ID_REQUIRED =
        "App is not allowed to register with, or create, a new member. Check with your admin or the app-provider"
    const val ACCESS_APP_KEY_PAIR_ID_REQUIRED =
        "App secret does not include an Access key pair. Login requires an Access role key pair — check with your admin or the app-provider."
    const val USER_PASSCODE_VERIFICATION_ENABLED =
        "User passcode verification is enabled for this account."
    const val INVALID_APP_ID = "App doesn't exist for given App Id."
    const val INVALID_APP_SECRET = "Invalid credentials entered."
    const val INVALID_ORG_NAME = "Org doesn't exist for given Org Name."
    const val MEMBER_DOESNT_EXIST =
        "Member does not exists for given org member id and/or org name."
    const val AT_LEAST_THREE_ANSWERS = "Please answer at least 3 questions."
    const val INCORRECT_ANSWERS = "One or more wrong answers entered."
    const val REAUTHENTICATION_NEEDED =
        "Bayun session is expired. Please login again to continue."
    const val LINK_USER_MEMBER_ON_ADMIN =
        "Login to Admin Panel to link this User Account with an existing Member Account to continue using the SDK APIs."
    const val MEMBER_APP_NOT_REGISTERED =
        "Member Account is not registered to use the App, first Register and then try again"
    const val USER_IS_NOT_REGISTERED = "User Is Not Registered"
    const val MEMBER_ALREADY_EXISTS = "Member Already Exist"
    const val USER_ALREADY_EXISTS = "User Already Exist"
    const val USER_HAS_DEVELOPER_ACCOUNT_DURING_RECOVERY =
        "User has a developer account and cannot continue recovery"
    const val CANNOT_LINK_DEVELOPER_ACCOUNT_DURING_RECOVERY =
        "Cannot link a developer account to a user in recovery"
    const val INCORRECT_OTP = "Incorrect OTP"
    const val OTP_EXPIRED = "OTP expired"
    const val TOO_MANY_INCORRECT_OTP_ATTEMPTS = "Too many incorrect OTP attempts"
    const val PLEASE_WAIT_BEFORE_REQUESTING_ANOTHER_OTP =
        "Please wait before requesting another OTP"
    const val EMAIL_OTP_IS_NOT_VERIFIED = "Email OTP is not verified"
    const val SOMETHING_WENT_WRONG = "Something Went Wrong"
    const val NULL_PASSCODE =
        "Agentic member login is required. Enable Login Agentic Member and enter a passcode."

    /**
     * Map LMS / C++ / legacy ERROR_* / BayunError* strings to WebSDK user copy.
     * Returns [raw] unchanged when no known mapping applies (after trimming).
     */
    @JvmStatic
    fun userFacingMessage(raw: String?): String {
        if (raw.isNullOrBlank()) {
            return SOMETHING_WENT_WRONG
        }
        val trimmed = raw.trim()
        @Suppress("DEPRECATION")
        val lower = trimmed.toLowerCase(java.util.Locale.US)

        // Exact / token matches (legacy ERROR_* and BayunError* names)
        when {
            trimmed.equals("ERROR_INVALID_PASSCODE", true) ||
                trimmed.equals("BayunErrorInvalidPasscode", true) ||
                trimmed.equals("Incorrect Passcode", true) ||
                trimmed.equals("Invalid Passcode", true) ||
                trimmed.equals("Invalid Password", true) ||
                trimmed.equals("Incorrect Password", true) ->
                return INCORRECT_PASSCODE
            trimmed.equals("ERROR_INVALID_PASSPHRASE", true) ||
                trimmed.equals("BayunErrorInvalidPassphrase", true) ||
                trimmed.equals("Incorrect Passphrase", true) ||
                trimmed.equals("Invalid Passphrase", true) ->
                return INCORRECT_PASSPHRASE
            trimmed.equals("ERROR_INVALID_CREDENTIALS", true) ||
                trimmed.equals("BayunErrorInvalidCredentials", true) ||
                trimmed.equals("Invalid Credentials", true) ->
                return INVALID_CREDENTIALS
            trimmed.equals("ERROR_ACCESS_DENIED", true) ||
                trimmed.equals("ACCESS_DENIED", true) ->
                return ACCESS_DENIED
        }

        // LMS / C++ substring rules (order matters — more specific first)
        when {
            lower.contains("account registered, but not approved") ||
                lower.contains("member not approved yet") ->
                return MEMBER_NOT_APPROVED_YET
            lower.contains("account pending authorization") ||
                lower.contains("member authorization is pending") ||
                lower.contains("employee authorization is pending") ->
                return ACCOUNT_PENDING_AUTHORIZATION
            lower.contains("app is not linked to the org") ||
                lower.contains("app not exist for org") ->
                return APP_NOT_EXIST_FOR_ORG
            lower.contains("membercreationappkeypairid") ||
                lower.contains("not allowed to register with, or create, a new member") ->
                return MEMBER_CREATION_APP_KEY_PAIR_ID_REQUIRED
            lower.contains("accessappkeypairid") ||
                lower.contains("access key pair") ->
                return ACCESS_APP_KEY_PAIR_ID_REQUIRED
            lower.contains("does not have permission to create a new org") ||
                lower.contains("app does not have the correct role") ||
                lower.contains("app secret does not have creation role") ||
                lower.contains("orgcreationappkeypairid") ->
                return APP_DOES_NOT_HAVE_THE_CORRECT_ROLE
            lower.contains("developer account and cannot continue recovery") ->
                return USER_HAS_DEVELOPER_ACCOUNT_DURING_RECOVERY
            lower.contains("cannot link a developer account") ->
                return CANNOT_LINK_DEVELOPER_ACCOUNT_DURING_RECOVERY
            lower.contains("incorrect otp") ->
                return INCORRECT_OTP
            lower.contains("otp expired") ->
                return OTP_EXPIRED
            lower.contains("too many incorrect otp") ->
                return TOO_MANY_INCORRECT_OTP_ATTEMPTS
            lower.contains("wait before requesting another otp") ->
                return PLEASE_WAIT_BEFORE_REQUESTING_ANOTHER_OTP
            lower.contains("email otp is not verified") ->
                return EMAIL_OTP_IS_NOT_VERIFIED
            lower.contains("registration failed") && lower.contains("not approved") ->
                return REGISTRATION_FAILED_APP_NOT_APPROVED
            lower.contains("org app approval") ||
                (lower.contains("application is not approved") && !lower.contains("registration failed")) ||
                lower.contains("this application is not approved") ||
                lower.contains("member app approval is pending") ->
                return MEMBER_APP_NOT_APPROVED
            lower.contains("app not linked") ||
                lower.contains("application is not linked") ||
                lower.contains("employee account is not linked") ||
                lower.contains("employee account is not linked to the app") ->
                return APP_NOT_LINKED
            lower.contains("passcode verification enabled") ||
                lower.contains("password verification enabled") ||
                lower.contains("user account has password verification") ||
                lower.contains("employee account has password verification") ->
                return USER_PASSCODE_VERIFICATION_ENABLED
            lower.contains("agentic member login is required") ||
                lower.contains("null passcode") ->
                return NULL_PASSCODE
            lower.contains("incorrect passcode") ||
                lower.contains("invalid passcode") ||
                (lower.contains("incorrect password") && !lower.contains("passphrase")) ||
                (lower.contains("invalid password") && !lower.contains("passphrase")) ->
                return INCORRECT_PASSCODE
            lower.contains("incorrect passphrase") ||
                lower.contains("invalid passphrase") ->
                return INCORRECT_PASSPHRASE
            lower.contains("contact your admin to activate") ||
                lower.contains("user is inactive") ||
                lower.contains("user inactive") ->
                return USER_INACTIVE
            lower.contains("app does not exist for given app id") ||
                lower.contains("app doesn't exist for given app id") ||
                lower.contains("invalid app id") ->
                return INVALID_APP_ID
            lower.contains("invalid app secret") && !lower.contains("credentials entered") ->
                return INVALID_APP_SECRET
            lower.contains("invalid credentials entered") ->
                return INVALID_APP_SECRET
            lower.contains("org does not exist") ||
                lower.contains("company does not exist") ||
                lower.contains("company doesn't exist") ->
                return INVALID_ORG_NAME
            lower.contains("member does not exist") ||
                lower.contains("employee does not exist") ||
                lower.contains("employee does not exists") ->
                return MEMBER_DOESNT_EXIST
            lower.contains("answer at least 3") ||
                lower.contains("atleast 3") ||
                lower.contains("minimum three answers") ->
                return AT_LEAST_THREE_ANSWERS
            lower.contains("wrong answers") ||
                lower.contains("invalid answers") ||
                lower.contains("incorrect answers") ->
                return INCORRECT_ANSWERS
            lower.contains("token not found") ||
                lower.contains("session is expired") ||
                lower.contains("reauthentication") ||
                lower.contains("re-authenticate") ->
                return REAUTHENTICATION_NEEDED
            lower.contains("link this user account") ||
                lower.contains("link employee") ||
                lower.contains("link user") ->
                return LINK_USER_MEMBER_ON_ADMIN
            lower.contains("member account is not registered") ||
                lower.contains("employee app is not registered") ||
                lower.contains("member app is not registered") ->
                return MEMBER_APP_NOT_REGISTERED
            lower.contains("user is not registered") ||
                lower.contains("user is not registered") ->
                return USER_IS_NOT_REGISTERED
            lower.contains("member already exist") ||
                lower.contains("employee already exist") ->
                return MEMBER_ALREADY_EXISTS
            lower.contains("user already exist") ||
                lower == "user exist" ->
                return USER_ALREADY_EXISTS
            lower.contains("bayun authentication failed") ||
                lower.contains("authentication failed") ->
                return AUTHENTICATION_FAILED
            lower.contains("access denied") ->
                return ACCESS_DENIED
        }

        return trimmed
    }
}
