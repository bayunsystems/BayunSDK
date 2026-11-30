//
//  BayunS3Tests.m
//  BayunS3Tests
//
//  Integration tests against https://YOUR_LMS_HOST/ (passcode smoke).
//

#import <XCTest/XCTest.h>
#import <BayunSDK/BayunSDK.h>
#import <BayunSDK/BayunSessionCoordinator.h>
#import <BayunSDK/BayunSdkPrefs.h>

static NSString *const kBayunBaseURL = @"https://YOUR_LMS_HOST/";
static NSString *const kBayunAppId = @"YOUR_APP_ID";
static NSString *const kBayunAppSecret = @"YOUR_APP_SECRET";
static NSString *const kBayunServerPublicKey =
    @"-----BEGIN PUBLIC KEY-----,MHYwEAYHKoZIzj0CAQYFK4EEACIDYgAE7O04s5i12pq4R0Qza1uN/y1XuMgfidBb,"
    @"Xe/pNtrdFdPFv7L8rLpRarROvW2yz7M9HuCHL3fOTJY2/0+A00WYhd3oJdvhZTMZ,TIrAf4RN0MPATlS+3lvxfdmdvLwdgMbI,"
    @"-----END PUBLIC KEY-----,";

static NSString *const kBayunTestOrgName = @"your-org.example";
static NSString *const kBayunTestMemberId = @"user2org26jun234";
static NSString *const kBayunTestPasscode = @"1111";

static NSString *const kBayunAdminAuthTokenKey = @"BayunAdmin_auth_token";

@interface BayunS3Tests : XCTestCase
@property (nonatomic, strong) BayunSDK *bayun;
@end

@implementation BayunS3Tests

+ (void)setUp {
    [super setUp];
    static dispatch_once_t onceToken;
    dispatch_once(&onceToken, ^{
        XCTestExpectation *expectation =
            [[XCTestExpectation alloc] initWithDescription:@"BayunSDK Initialization"];
        [BayunSDK initializeWithAppId:kBayunAppId
                            appSecret:kBayunAppSecret
                              baseURL:kBayunBaseURL
                 bayunServerPublicKey:kBayunServerPublicKey
                           completion:^(BayunSDK *sdk) {
            XCTAssertNotNil(sdk, @"BayunSDK should initialize against test.ami");
            [expectation fulfill];
        }];
        [XCTWaiter waitForExpectations:@[expectation] timeout:30.0];
    });
}

- (void)setUp {
    [super setUp];
    self.bayun = [BayunSDK sharedInstance];
    XCTAssertNotNil(self.bayun);
}

- (void)loginTestAmiWithCompletion:(void (^)(NSString *sessionId, NSError *error))completion {
    [self.bayun loginAgenticMemberWithCompanyName:kBayunTestOrgName
                                companyEmployeeId:kBayunTestMemberId
                                         passcode:kBayunTestPasscode
                               autoCreateEmployee:NO
                                          success:^{
        completion(self.bayun.sessionId, nil);
    } failure:^(BayunError error) {
        NSDictionary *info = @{NSLocalizedDescriptionKey: [NSString stringWithFormat:@"BayunError=%ld", (long)error]};
        completion(nil, [NSError errorWithDomain:@"BayunS3Tests" code:error userInfo:info]);
    }];
}

- (void)testTestAmiPasscodeLogin {
    XCTestExpectation *expectation = [self expectationWithDescription:@"test.ami passcode login"];
    [self loginTestAmiWithCompletion:^(NSString *sessionId, NSError *error) {
        if (error) {
            XCTFail(@"test.ami login failed: %@", error.localizedDescription);
        } else {
            XCTAssertTrue(sessionId.length > 0, @"Expected session id after login");
        }
        [expectation fulfill];
    }];
    [self waitForExpectationsWithTimeout:60.0 handler:nil];
}

- (void)testPrepareAdminSessionAfterTestAmiLogin {
    XCTestExpectation *expectation = [self expectationWithDescription:@"prepareAdminSession after login"];
    __block NSString *sessionId = nil;

    [self loginTestAmiWithCompletion:^(NSString *sid, NSError *error) {
        if (error) {
            XCTFail(@"login failed: %@", error.localizedDescription);
            [expectation fulfill];
            return;
        }
        sessionId = sid;
        [BayunSessionCoordinator prepareForAdminPortal];

        NSString *orgName = [self.bayun getValueFromStorage:@"orgName" sessionId:sessionId];
        if (!orgName.length) {
            orgName = [self.bayun getValueFromStorage:@"companyName" sessionId:sessionId];
        }
        XCTAssertTrue(orgName.length > 0, @"orgName/companyName should be in storage after login");

        NSString *authToken = [[BayunSdkPrefs shared] stringForKey:kBayunAdminAuthTokenKey];
        if (!authToken.length) {
            authToken = [self.bayun getValueFromStorage:@"auth_token" sessionId:sessionId];
        }
        if (!authToken.length) {
            NSLog(@"[BayunS3Tests] auth_token not present after passcode login on test.ami (Admin may need full LMS auth)");
        }

        [expectation fulfill];
    }];
    [self waitForExpectationsWithTimeout:90.0 handler:nil];
}

- (void)testClearSessionForLogoutClearsSessionId {
    XCTestExpectation *expectation = [self expectationWithDescription:@"logout clears session"];
    [self loginTestAmiWithCompletion:^(NSString *sessionId, NSError *error) {
        XCTAssertNil(error);
        XCTAssertTrue(sessionId.length > 0);
        [self.bayun clearSessionForLogoutWithLmsBaseURL:kBayunBaseURL];
        NSString *storedSid = [[BayunSdkPrefs shared] stringForKey:@"BayunSessionId"];
        XCTAssertTrue(storedSid.length == 0, @"BayunSessionId should be cleared on logout");
        [expectation fulfill];
    }];
    [self waitForExpectationsWithTimeout:90.0 handler:nil];
}

@end
