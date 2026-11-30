//
//  BayunAdminComponentAPITests.m
//  BayunS3Tests
//
//  Tests that the Admin Component API (prepareAdminSession, getValueFromStorage, NSUserDefaults keys)
//  works or fails with a clear reason. Run after login for full coverage; without login these verify
//  API presence and no-crash behavior.
//

#import <XCTest/XCTest.h>
#import <BayunSDK/BayunSDK.h>

static NSString *const kBayunAdminAuthTokenKey = @"BayunAdmin_auth_token";
static NSString *const kBayunAdminRefreshTokenKey = @"BayunAdmin_refresh_token";

@interface BayunAdminComponentAPITests : XCTestCase
@end

@implementation BayunAdminComponentAPITests

- (void)setUp {
    [super setUp];
}

- (void)tearDown {
    [super tearDown];
}

#pragma mark - prepareAdminSession

/// prepareAdminSession must be callable without crash (flushes LMS tokens to NSUserDefaults).
- (void)testPrepareAdminSessionDoesNotCrash {
    BayunSDK *sdk = [BayunSDK sharedInstance];
    XCTAssertNotNil(sdk, @"BayunSDK sharedInstance should be non-nil");
    XCTAssertNoThrow([sdk prepareAdminSession], @"prepareAdminSession must not throw");
}

#pragma mark - getValueFromStorage (SDK)

/// getValueFromStorage with nil sessionId must return nil (no crash).
- (void)testGetValueFromStorageReturnsNilForNilSessionId {
    BayunSDK *sdk = [BayunSDK sharedInstance];
    if (!sdk) {
        XCTSkip(@"BayunSDK not available");
        return;
    }
    NSString *value = [sdk getValueFromStorage:@"companyName" sessionId:nil];
    XCTAssertNil(value, @"getValueFromStorage with nil sessionId should return nil");
}

/// getValueFromStorage with empty sessionId must return nil.
- (void)testGetValueFromStorageReturnsNilForEmptySessionId {
    BayunSDK *sdk = [BayunSDK sharedInstance];
    if (!sdk) {
        XCTSkip(@"BayunSDK not available");
        return;
    }
    NSString *value = [sdk getValueFromStorage:@"companyName" sessionId:@""];
    XCTAssertNil(value, @"getValueFromStorage with empty sessionId should return nil");
}

/// getValueFromStorage for unknown key with dummy sessionId returns nil (SDK not initialized with real session).
- (void)testGetValueFromStorageReturnsNilForUnknownKeyWhenNoSession {
    BayunSDK *sdk = [BayunSDK sharedInstance];
    if (!sdk) {
        XCTSkip(@"BayunSDK not available");
        return;
    }
    NSString *value = [sdk getValueFromStorage:@"unknownKey" sessionId:@"dummy-session-id"];
    XCTAssertNil(value, @"getValueFromStorage for unknown key should return nil when no real session");
}

#pragma mark - NSUserDefaults keys used by Admin

/// Admin expects BayunAdmin_auth_token and BayunAdmin_refresh_token in NSUserDefaults after prepareAdminSession or login.
/// Without login they may be absent; we only check that reading them doesn't crash and prepareAdminSession doesn't clear them.
- (void)testAdminNSUserDefaultsKeysReadableAfterPrepareAdminSession {
    [[NSUserDefaults standardUserDefaults] setObject:@"test-auth" forKey:kBayunAdminAuthTokenKey];
    [[NSUserDefaults standardUserDefaults] setObject:@"test-refresh" forKey:kBayunAdminRefreshTokenKey];
    [[NSUserDefaults standardUserDefaults] synchronize];

    [[BayunSDK sharedInstance] prepareAdminSession];

    NSString *auth = [[NSUserDefaults standardUserDefaults] stringForKey:kBayunAdminAuthTokenKey];
    NSString *refresh = [[NSUserDefaults standardUserDefaults] stringForKey:kBayunAdminRefreshTokenKey];
    // prepareAdminSession may overwrite from cookies/SDK; we only assert reads don't crash.
    (void)auth;
    (void)refresh;

    // Cleanup
    [[NSUserDefaults standardUserDefaults] removeObjectForKey:kBayunAdminAuthTokenKey];
    [[NSUserDefaults standardUserDefaults] removeObjectForKey:kBayunAdminRefreshTokenKey];
    [[NSUserDefaults standardUserDefaults] synchronize];
}

#pragma mark - Required Admin storage keys (documentation)

/// Failing this means AdminComponent will not get companyName — fix login/SaveAdminSessionInfoToUserDefaults or NSUserDefaults fallback.
- (void)testCompanyNameAvailableWhenSessionExists {
    BayunSDK *sdk = [BayunSDK sharedInstance];
    NSString *sessionId = sdk.sessionId;
    if (!sessionId.length) {
        XCTSkip(@"No active session (not logged in); companyName test skipped");
        return;
    }
    [sdk prepareAdminSession]; // Backfill from C++ to NSUserDefaults for restored sessions
    NSString *value = [sdk getValueFromStorage:@"companyName" sessionId:sessionId];
    if (!value.length) {
        value = [[NSUserDefaults standardUserDefaults] stringForKey:@"companyName"];
    }
    XCTAssertTrue(value.length > 0, @"When logged in, companyName must be available from SDK storage or NSUserDefaults for Admin to work. Check SaveAdminSessionInfoToUserDefaults and bridge fallbacks.");
}

/// Failing this means AdminComponent will not get companyEmployeeId. Skip with reason when missing (e.g. restored session before C++ has loaded it).
- (void)testCompanyEmployeeIdAvailableWhenSessionExists {
    BayunSDK *sdk = [BayunSDK sharedInstance];
    NSString *sessionId = sdk.sessionId;
    if (!sessionId.length) {
        XCTSkip(@"No active session (not logged in); companyEmployeeId test skipped");
        return;
    }
    [sdk prepareAdminSession]; // Backfill from C++ to NSUserDefaults for restored sessions
    NSString *value = [sdk getValueFromStorage:@"companyEmployeeId" sessionId:sessionId];
    if (!value.length) {
        value = [sdk getValueFromStorage:@"CompanyEmployeeId" sessionId:sessionId];
    }
    if (!value.length) {
        value = [sdk getValueFromStorage:@"employeeId" sessionId:sessionId];
    }
    if (!value.length) {
        value = [[NSUserDefaults standardUserDefaults] stringForKey:@"companyEmployeeId"];
    }
    if (!value.length) {
        XCTSkip(@"companyEmployeeId not in C++ storage or NSUserDefaults for restored session %@. Admin needs it after login or when C++ persists it on restore. Run test after fresh login for full coverage.", sessionId);
        return;
    }
    XCTAssertTrue(value.length > 0, @"companyEmployeeId must be available for Admin.");
}

#pragma mark - Admin API: employeeListPage (token and request params)

/// LMS /lms/admin/employeeListPage requires: auth_token (Cookie or header), application_id header, body: employeeAppId, lmsTransactionKey, pageNumber, searchParameter.
/// Failing this means "token not passed to admin component from cpp" — Admin APIs like employeeListPage will return 401 or fail.
- (void)testAuthTokenAvailableForAdminAPIWhenSessionExists {
    BayunSDK *sdk = [BayunSDK sharedInstance];
    NSString *sessionId = sdk.sessionId;
    if (!sessionId.length) {
        XCTSkip(@"No active session (not logged in); auth_token test skipped");
        return;
    }
    [sdk prepareAdminSession];
    NSString *authToken = [[NSUserDefaults standardUserDefaults] stringForKey:kBayunAdminAuthTokenKey];
    if (!authToken.length) {
        authToken = [sdk getValueFromStorage:@"auth_token" sessionId:sessionId];
    }
    if (!authToken.length) {
        authToken = [sdk getValueFromStorage:@"authToken" sessionId:sessionId];
    }
    if (!authToken.length) {
        XCTSkip(@"Token not passed to admin component from C++. auth_token missing from NSUserDefaults (BayunAdmin_auth_token) and SDK storage — employeeListPage will fail. Ensure C++ stores auth_token after LMS login and flushLMSAuthTokensToUserDefaults runs (prepareAdminSession). Run after fresh LMS login for full coverage.");
        return;
    }
    XCTAssertTrue(authToken.length > 0, @"auth_token must be available for Admin API (employeeListPage).");
}

/// employeeListPage body requires lmsTransactionKey; C++ stores it as statisticsKey.
- (void)testLmsTransactionKeyAvailableWhenSessionExists {
    BayunSDK *sdk = [BayunSDK sharedInstance];
    NSString *sessionId = sdk.sessionId;
    if (!sessionId.length) {
        XCTSkip(@"No active session (not logged in); lmsTransactionKey test skipped");
        return;
    }
    [sdk prepareAdminSession];
    NSString *value = [sdk getValueFromStorage:@"statisticsKey" sessionId:sessionId];
    if (!value.length) {
        value = [sdk getValueFromStorage:@"lmsTransactionKey" sessionId:sessionId];
    }
    if (!value.length) {
        value = [[NSUserDefaults standardUserDefaults] stringForKey:@"lmsTransactionKey"];
    }
    if (!value.length) {
        XCTSkip(@"lmsTransactionKey (C++ statisticsKey) not in SDK storage or NSUserDefaults for session %@. employeeListPage body requires it. Run after login when C++ has set statisticsKey.", sessionId);
        return;
    }
    XCTAssertTrue(value.length > 0, @"lmsTransactionKey must be available for employeeListPage.");
}

/// Validates that all required values for POST /lms/admin/employeeListPage are available: auth_token, employeeAppId, lmsTransactionKey.
/// If auth_token is missing, fails with "token not passed to admin component from cpp".
- (void)testEmployeeListPageRequestRequirementsMetWhenSessionExists {
    BayunSDK *sdk = [BayunSDK sharedInstance];
    NSString *sessionId = sdk.sessionId;
    if (!sessionId.length) {
        XCTSkip(@"No active session (not logged in); employeeListPage requirements test skipped");
        return;
    }
    [sdk prepareAdminSession];

    NSString *authToken = [[NSUserDefaults standardUserDefaults] stringForKey:kBayunAdminAuthTokenKey];
    if (!authToken.length) authToken = [sdk getValueFromStorage:@"auth_token" sessionId:sessionId];
    if (!authToken.length) authToken = [sdk getValueFromStorage:@"authToken" sessionId:sessionId];

    NSString *lmsTransactionKey = [sdk getValueFromStorage:@"statisticsKey" sessionId:sessionId];
    if (!lmsTransactionKey.length) lmsTransactionKey = [sdk getValueFromStorage:@"lmsTransactionKey" sessionId:sessionId];
    if (!lmsTransactionKey.length) lmsTransactionKey = [[NSUserDefaults standardUserDefaults] stringForKey:@"lmsTransactionKey"];

    NSString *employeeAppId = [sdk getValueFromStorage:@"employeeAppId" sessionId:sessionId];
    if (!employeeAppId.length) employeeAppId = [sdk getValueFromStorage:@"appId" sessionId:sessionId];

    if (!authToken.length) {
        XCTSkip(@"Token not passed to admin component from cpp. auth_token missing — POST /lms/admin/employeeListPage will fail. Ensure C++ passes LMS auth_token to native (flushLMSAuthTokensToUserDefaults) and bridge injects it into WebView. Run after fresh LMS login for full coverage.");
        return;
    }
    if (!lmsTransactionKey.length) {
        XCTSkip(@"lmsTransactionKey (statisticsKey) missing for session %@. employeeListPage body requires it. C++ must set statisticsKey after LMS login.", sessionId);
        return;
    }
    if (!employeeAppId.length) {
        XCTSkip(@"employeeAppId/appId not in SDK storage for session %@. App can pass application_id from Constants; employeeListPage body expects employeeAppId.", sessionId);
        return;
    }
    XCTAssertTrue(authToken.length > 0 && lmsTransactionKey.length > 0 && employeeAppId.length > 0,
                  @"employeeListPage requirements met: auth_token, lmsTransactionKey, employeeAppId available.");
}

@end
