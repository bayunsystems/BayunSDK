//
//  BayunSDK.h
//  BayunSDK
//
//  Created by Varun Kumar1 on 10/12/24.
//

#import <Foundation/Foundation.h>
#import <UIKit/UIKit.h>
#import <BayunSDK/BayunEnums.h>
#import <BayunSDK/BayunError.h>
#import <BayunSDK/SecurityQuestionAnswerWrapper.h>
#import <BayunSDK/BayunAdminViewController.h>
#import <BayunSDK/BayunSecurityCredentialsViewController.h>
#import <BayunSDK/BayunSessionCoordinator.h>
#import <BayunSDK/BayunSdkPrefs.h>
//! Project version number for BayunSDK.
FOUNDATION_EXPORT double BayunSDKVersionNumber;

//! Project version string for BayunSDK.
FOUNDATION_EXPORT const unsigned char BayunSDKVersionString[];

// In this header, you should import all the public headers of your framework using statements like #import <BayunSDK/PublicHeader.h>

// Forward declarations
@class SecurityQuestion;

/*!
 @typedef GroupType
 @brief Types of Group
 */
typedef NS_ENUM( NSInteger, GroupType) {
  /**Group Type Public.*/
  GroupTypePublic = 0,
  /**Group Type Private.*/
  GroupTypePrivate
};

typedef NS_ENUM(NSInteger, BayunEncryptionPolicy) {
  BayunEncryptionPolicyNone = 0,             // JS: NONE
  BayunEncryptionPolicyDefault = 1,          // JS: DEFAULT
  BayunEncryptionPolicyOrg = 2,              // JS: ORG
  BayunEncryptionPolicyMember = 3,           // JS: MEMBER
  BayunEncryptionPolicyGroup = 4,            // JS: GROUP
  BayunEncryptionPolicyGroupAsymmetric = 5   // JS: GROUP_ASYMMETRIC
};

typedef NS_ENUM(NSInteger, BayunKeyGenerationPolicy) {
  BayunKeyGenerationPolicyDefault = 0,
  BayunKeyGenerationPolicyStatic,
  BayunKeyGenerationPolicyEnvelope,
  BayunKeyGenerationPolicyChain
};

// Declare what you want to expose
@interface BayunSDK : NSObject

@property (nonatomic, strong) NSString * _Nullable sessionId;
@property (nonatomic, readonly) BayunEmployeeStatus employeeStatus;
/** Android parity: getEmployeeStatus(sessionId). */
- (BayunEmployeeStatus)employeeStatusForSessionId:(NSString * _Nullable)sessionId;
/** Android parity: getMinimumCorrectQuestions() — Shamir / login SQA threshold for the current session. */
- (NSInteger)minimumCorrectQuestions;
/** Base URL set at initializeWithAppId (e.g. for Admin Portal and LMS API). */
@property (nonatomic, readonly, copy) NSString * _Nullable baseURL;
/** App ID set at initializeWithAppId (e.g. for application_id header in Admin auth). */
@property (nonatomic, readonly, copy) NSString * _Nullable appId;

+ (NSString *_Nonnull)getVersion;
+ (instancetype _Nonnull)sharedInstance;

+ (void)initializeWithAppId:(NSString *_Nonnull)appId
                  appSecret:(NSString *_Nonnull)appSecret
                    baseURL:(NSString *_Nonnull)baseURL
       bayunServerPublicKey:(NSString *_Nonnull)bayunServerPublicKey
                 completion:(void (^_Nonnull)(BayunSDK * _Nonnull sdk))completion;

- (void)registerEmployeeWithoutPasswordWithSessionId:(NSString *_Nonnull)sessionId
                                         companyName:(NSString *_Nonnull)companyName
                                   companyEmployeeId:(NSString *_Nonnull)companyEmployeeId
                                               email:(NSString *_Nonnull)email
                                 isCompanyOwnedEmail:(BOOL)isCompanyOwnedEmail
                                    questionsAnswers:(NSArray *_Nonnull)questionsAnswers
                                          passphrase:(NSString *_Nonnull)passphrase
                                     totalQuestions:(NSInteger)totalQuestions
                            minimumCorrectQuestions:(NSInteger)minimumCorrectQuestions
                                            callback:(void (^_Nullable)(BayunAuthResponseCode responseCode, NSString * _Nullable sessionId, NSError * _Nullable error))completion
    DEPRECATED_MSG_ATTRIBUTE("Use registerWithSessionId:orgName:orgMemberId:email:isOrgOwnedEmail:questionsAnswers:passphrase:totalQuestions:minimumCorrectQuestions:callback:");

/**
 * JS `app.register` without passcode (user-member / SQA).
 * Prefer this for apps. BayunCore-layer name is `registerUserMember…`.
 */
- (void)registerWithSessionId:(NSString *_Nonnull)sessionId
                      orgName:(NSString *_Nonnull)orgName
                   orgMemberId:(NSString *_Nonnull)orgMemberId
                         email:(NSString *_Nonnull)email
               isOrgOwnedEmail:(BOOL)isOrgOwnedEmail
              questionsAnswers:(NSArray *_Nonnull)questionsAnswers
                    passphrase:(NSString *_Nonnull)passphrase
                 totalQuestions:(NSInteger)totalQuestions
      minimumCorrectQuestions:(NSInteger)minimumCorrectQuestions
                      callback:(void (^_Nullable)(BayunAuthResponseCode responseCode, NSString * _Nullable sessionId, NSError * _Nullable error))completion;

/**
 * JS `app.register` without passcode + email OTP gate (`verifyEmail` in JS).
 * @param verificationRequired When YES, send OTP before register (default OTP UI).
 */
- (void)registerWithSessionId:(NSString *_Nonnull)sessionId
                      orgName:(NSString *_Nonnull)orgName
                   orgMemberId:(NSString *_Nonnull)orgMemberId
                         email:(NSString *_Nonnull)email
               isOrgOwnedEmail:(BOOL)isOrgOwnedEmail
              questionsAnswers:(NSArray *_Nonnull)questionsAnswers
                    passphrase:(NSString *_Nonnull)passphrase
                 totalQuestions:(NSInteger)totalQuestions
      minimumCorrectQuestions:(NSInteger)minimumCorrectQuestions
          verificationRequired:(BOOL)verificationRequired
                      callback:(void (^_Nullable)(BayunAuthResponseCode responseCode, NSString * _Nullable sessionId, NSError * _Nullable error))completion;

/** JS `app.register` with passcode (agentic). */
- (void)registerWithSessionId:(NSString *_Nonnull)sessionId
                      orgName:(NSString *_Nonnull)orgName
                   orgMemberId:(NSString *_Nonnull)orgMemberId
                      passcode:(NSString *_Nonnull)passcode
                      callback:(void (^_Nullable)(BayunAuthResponseCode responseCode, NSString * _Nullable sessionId, NSError * _Nullable error))completion;

/** BayunCore-layer; prefer `registerWithSessionId:…` (email/SQA). */
- (void)registerUserMemberWithSessionId:(NSString *_Nonnull)sessionId
                                orgName:(NSString *_Nonnull)orgName
                             orgMemberId:(NSString *_Nonnull)orgMemberId
                                   email:(NSString *_Nonnull)email
                         isOrgOwnedEmail:(BOOL)isOrgOwnedEmail
                        questionsAnswers:(NSArray *_Nonnull)questionsAnswers
                              passphrase:(NSString *_Nonnull)passphrase
                           totalQuestions:(NSInteger)totalQuestions
                minimumCorrectQuestions:(NSInteger)minimumCorrectQuestions
                                callback:(void (^_Nullable)(BayunAuthResponseCode responseCode, NSString * _Nullable sessionId, NSError * _Nullable error))completion;

/** BayunCore-layer; prefer `registerWithSessionId:…verificationRequired:`. */
- (void)registerUserMemberWithSessionId:(NSString *_Nonnull)sessionId
                                orgName:(NSString *_Nonnull)orgName
                             orgMemberId:(NSString *_Nonnull)orgMemberId
                                   email:(NSString *_Nonnull)email
                         isOrgOwnedEmail:(BOOL)isOrgOwnedEmail
                        questionsAnswers:(NSArray *_Nonnull)questionsAnswers
                              passphrase:(NSString *_Nonnull)passphrase
                           totalQuestions:(NSInteger)totalQuestions
                minimumCorrectQuestions:(NSInteger)minimumCorrectQuestions
                    verificationRequired:(BOOL)verificationRequired
                                callback:(void (^_Nullable)(BayunAuthResponseCode responseCode, NSString * _Nullable sessionId, NSError * _Nullable error))completion;

/** @deprecated Prefer `registerWithSessionId:…`. */
- (void)registerMemberWithoutPasscodeWithSessionId:(NSString *_Nonnull)sessionId
                                           orgName:(NSString *_Nonnull)orgName
                                        orgMemberId:(NSString *_Nonnull)orgMemberId
                                              email:(NSString *_Nonnull)email
                                    isOrgOwnedEmail:(BOOL)isOrgOwnedEmail
                                   questionsAnswers:(NSArray *_Nonnull)questionsAnswers
                                         passphrase:(NSString *_Nonnull)passphrase
                                    totalQuestions:(NSInteger)totalQuestions
                           minimumCorrectQuestions:(NSInteger)minimumCorrectQuestions
                                           callback:(void (^_Nullable)(BayunAuthResponseCode responseCode, NSString * _Nullable sessionId, NSError * _Nullable error))completion
    DEPRECATED_MSG_ATTRIBUTE("Use registerWithSessionId:orgName:orgMemberId:email:isOrgOwnedEmail:questionsAnswers:passphrase:totalQuestions:minimumCorrectQuestions:callback:");

/** @deprecated Prefer `registerWithSessionId:…`. */
- (void)registerMemberWithoutPasscodeWithSessionId:(NSString *_Nonnull)sessionId
                                           orgName:(NSString *_Nonnull)orgName
                                        orgMemberId:(NSString *_Nonnull)orgMemberId
                                              email:(NSString *_Nonnull)email
                                    isOrgOwnedEmail:(BOOL)isOrgOwnedEmail
                                   questionsAnswers:(NSArray *_Nonnull)questionsAnswers
                                         passphrase:(NSString *_Nonnull)passphrase
                                    totalQuestions:(NSInteger)totalQuestions
                           minimumCorrectQuestions:(NSInteger)minimumCorrectQuestions
                             verificationRequired:(BOOL)verificationRequired
                                           callback:(void (^_Nullable)(BayunAuthResponseCode responseCode, NSString * _Nullable sessionId, NSError * _Nullable error))completion
    DEPRECATED_MSG_ATTRIBUTE("Use registerWithSessionId:orgName:orgMemberId:email:isOrgOwnedEmail:questionsAnswers:passphrase:totalQuestions:minimumCorrectQuestions:verificationRequired:callback:");

/** @deprecated Prefer `registerWithSessionId:…`. */
- (void)registerMemberWithoutPasswordWithSessionId:(NSString *_Nonnull)sessionId
                                           orgName:(NSString *_Nonnull)orgName
                                        orgMemberId:(NSString *_Nonnull)orgMemberId
                                              email:(NSString *_Nonnull)email
                                    isOrgOwnedEmail:(BOOL)isOrgOwnedEmail
                                   questionsAnswers:(NSArray *_Nonnull)questionsAnswers
                                         passphrase:(NSString *_Nonnull)passphrase
                                    totalQuestions:(NSInteger)totalQuestions
                           minimumCorrectQuestions:(NSInteger)minimumCorrectQuestions
                                           callback:(void (^_Nullable)(BayunAuthResponseCode responseCode, NSString * _Nullable sessionId, NSError * _Nullable error))completion
    DEPRECATED_MSG_ATTRIBUTE("Use registerWithSessionId:orgName:orgMemberId:email:isOrgOwnedEmail:questionsAnswers:passphrase:totalQuestions:minimumCorrectQuestions:callback:");

/** @deprecated Prefer `registerWithSessionId:orgName:orgMemberId:passcode:callback:`. */
- (void)registerEmployeeWithSessionId:(NSString *_Nonnull)sessionId
                         companyName:(NSString *_Nonnull)companyName
                   companyEmployeeId:(NSString *_Nonnull)companyEmployeeId
                            password:(NSString *_Nonnull)password
                            callback:(void (^_Nullable)(BayunAuthResponseCode responseCode, NSString * _Nullable sessionId, NSError * _Nullable error))completion
    DEPRECATED_MSG_ATTRIBUTE("Use registerWithSessionId:orgName:orgMemberId:passcode:callback:");

/** BayunCore-layer; prefer `registerWithSessionId:…passcode:`. */
- (void)registerAgenticMemberWithSessionId:(NSString *_Nonnull)sessionId
                              companyName:(NSString *_Nonnull)companyName
                        companyEmployeeId:(NSString *_Nonnull)companyEmployeeId
                                 passcode:(NSString *_Nonnull)passcode
                                 callback:(void (^_Nullable)(BayunAuthResponseCode responseCode, NSString * _Nullable sessionId, NSError * _Nullable error))completion;

- (void)loginWithCompanyName:(NSString *_Nonnull)companyName
           companyEmployeeId:(NSString *_Nonnull)companyEmployeeId
                    password:(NSString *_Nonnull)password
         autoCreateEmployee:(BOOL)autoCreateEmployee
                     success:(void (^_Nonnull)(void))success
                     failure:(void (^_Nonnull)(BayunError))failure
    DEPRECATED_MSG_ATTRIBUTE("Use signInWithOrgName:orgMemberId:passcode:autoCreateMember:success:failure:");

/** @deprecated Prefer `signInWithOrgName:…passcode:`. */
- (void)loginWithPasswordWithOrgName:(NSString *_Nonnull)orgName
                         orgMemberId:(NSString *_Nonnull)orgMemberId
                            password:(NSString *_Nonnull)password
                    autoCreateMember:(BOOL)autoCreateMember
                             success:(void (^_Nonnull)(void))success
                             failure:(void (^_Nonnull)(BayunError))failure
    DEPRECATED_MSG_ATTRIBUTE("Use signInWithOrgName:orgMemberId:passcode:autoCreateMember:success:failure:");

/** @deprecated Prefer `signInWithOrgName:…passcode:`. */
- (void)loginWithOrgName:(NSString *_Nonnull)orgName
            orgMemberId:(NSString *_Nonnull)orgMemberId
               passcode:(NSString *_Nonnull)passcode
       autoCreateMember:(BOOL)autoCreateMember
                success:(void (^_Nonnull)(void))success
                failure:(void (^_Nonnull)(BayunError))failure
    DEPRECATED_MSG_ATTRIBUTE("Use signInWithOrgName:orgMemberId:passcode:autoCreateMember:success:failure:");

/** JS `app.signIn` with passcode (agentic). */
- (void)signInWithOrgName:(NSString *_Nonnull)orgName
              orgMemberId:(NSString *_Nonnull)orgMemberId
                 passcode:(NSString *_Nonnull)passcode
         autoCreateMember:(BOOL)autoCreateMember
                  success:(void (^_Nonnull)(void))success
                  failure:(void (^_Nonnull)(BayunError))failure;

/** BayunCore-layer; prefer `signInWithOrgName:…passcode:`. */
- (void)loginAgenticMemberWithOrgName:(NSString *_Nonnull)orgName
                          orgMemberId:(NSString *_Nonnull)orgMemberId
                             passcode:(NSString *_Nonnull)passcode
                   autoCreateMember:(BOOL)autoCreateMember
                              success:(void (^_Nonnull)(void))success
                              failure:(void (^_Nonnull)(BayunError))failure;

/** @deprecated Prefer `signInWithOrgName:…passcode:`. */
- (void)loginAgenticMemberWithCompanyName:(NSString *_Nonnull)companyName
                       companyEmployeeId:(NSString *_Nonnull)companyEmployeeId
                                passcode:(NSString *_Nonnull)passcode
                      autoCreateEmployee:(BOOL)autoCreateEmployee
                                 success:(void (^_Nonnull)(void))success
                                 failure:(void (^_Nonnull)(BayunError))failure
    DEPRECATED_MSG_ATTRIBUTE("Use signInWithOrgName:orgMemberId:passcode:autoCreateMember:success:failure:");

- (void)loginWithoutPasswordWithCompanyName:(NSString *_Nonnull)companyName
                           companyEmployeeId:(NSString *_Nonnull)companyEmployeeId
                                     success:(void (^_Nonnull)(void))success
                                     failure:(void (^_Nonnull)(BayunError))failure
                                   questions:(void (^_Nullable)(NSArray *_Nonnull questions))questionsCallback
                                  passphrase:(void (^_Nullable)(void))passphraseCallback
    DEPRECATED_MSG_ATTRIBUTE("Use signInWithOrgName:orgMemberId:success:failure:questions:passphrase:");

/** JS `app.signIn` without passcode (user-member / SQA). */
- (void)signInWithOrgName:(NSString *_Nonnull)orgName
              orgMemberId:(NSString *_Nonnull)orgMemberId
                  success:(void (^_Nonnull)(void))success
                  failure:(void (^_Nonnull)(BayunError))failure
                questions:(void (^_Nullable)(NSArray *_Nonnull questions))questionsCallback
               passphrase:(void (^_Nullable)(void))passphraseCallback;

/** BayunCore-layer; prefer `signInWithOrgName:…` (no passcode). */
- (void)loginUserMemberWithOrgName:(NSString *_Nonnull)orgName
                       orgMemberId:(NSString *_Nonnull)orgMemberId
                           success:(void (^_Nonnull)(void))success
                           failure:(void (^_Nonnull)(BayunError))failure
                         questions:(void (^_Nullable)(NSArray *_Nonnull questions))questionsCallback
                        passphrase:(void (^_Nullable)(void))passphraseCallback;

/** @deprecated Prefer `signInWithOrgName:…`. */
- (void)loginWithoutPasscodeWithOrgName:(NSString *_Nonnull)orgName
                            orgMemberId:(NSString *_Nonnull)orgMemberId
                                success:(void (^_Nonnull)(void))success
                                failure:(void (^_Nonnull)(BayunError))failure
                              questions:(void (^_Nullable)(NSArray *_Nonnull questions))questionsCallback
                             passphrase:(void (^_Nullable)(void))passphraseCallback
    DEPRECATED_MSG_ATTRIBUTE("Use signInWithOrgName:orgMemberId:success:failure:questions:passphrase:");

/** @deprecated Prefer `signInWithOrgName:…`. */
- (void)loginWithoutPasswordWithOrgName:(NSString *_Nonnull)orgName
                            orgMemberId:(NSString *_Nonnull)orgMemberId
                                success:(void (^_Nonnull)(void))success
                                failure:(void (^_Nonnull)(BayunError))failure
                              questions:(void (^_Nullable)(NSArray *_Nonnull questions))questionsCallback
                             passphrase:(void (^_Nullable)(void))passphraseCallback
    DEPRECATED_MSG_ATTRIBUTE("Use signInWithOrgName:orgMemberId:success:failure:questions:passphrase:");

/** True when SQ/passphrase setup already finished or cannot be retried (pending approval, already exists). */
+ (BOOL)isNonRetryableCredentialSetupError:(BayunError)error;

- (void)validateSecurityQuestionsWithAnswers:(NSArray *_Nonnull)answers
                                   completion:(void (^_Nonnull)(BayunAuthResponseCode responseCode, NSError * _Nullable error))completion;

- (void)validatePassphrase:(NSString *_Nonnull)passphrase
                completion:(void (^_Nonnull)(BayunAuthResponseCode responseCode, NSError * _Nullable error))completion;

- (void)createGroup:(NSString *_Nonnull)groupName
          groupType:(GroupType)groupType
            success:(void (^_Nonnull)(NSString*_Nonnull))success
            failure:(void (^_Nonnull)(BayunError))failure;

/** JSON APIs mirror Android `BayunSDK` group helpers (parse with `NSJSONSerialization`). */
- (void)getMyGroupsWithSuccess:(void (^_Nonnull)(NSString *_Nonnull groupsJson))success
                       failure:(void (^_Nonnull)(BayunError))failure;

- (void)getUnjoinedPublicGroupsWithSuccess:(void (^_Nonnull)(NSString *_Nonnull groupsJson))success
                                   failure:(void (^_Nonnull)(BayunError))failure;

- (void)getGroupById:(NSString *_Nonnull)groupId
             success:(void (^_Nonnull)(NSString *_Nonnull detailsJson))success
             failure:(void (^_Nonnull)(BayunError))failure;

/**
 * Group locking key for Meet SFrame (matches WebRTC / Android getLockingKey).
 * Success JSON: `{"key","signatureKey","signatureVerificationKey"}`.
 */
- (void)getLockingKey:(NSString *_Nonnull)groupId
     encryptionPolicy:(BayunEncryptionPolicy)encryptionPolicy
  keyGenerationPolicy:(BayunKeyGenerationPolicy)keyGenerationPolicy
              success:(void (^_Nonnull)(NSString *_Nonnull keysJson))success
              failure:(void (^_Nonnull)(BayunError))failure;

- (void)addMemberToGroup:(NSString *_Nonnull)groupId
                 orgName:(NSString *_Nonnull)orgName
             orgMemberId:(NSString *_Nonnull)orgMemberId
                 success:(void (^_Nonnull)(void))success
                 failure:(void (^_Nonnull)(BayunError))failure;

- (void)addMembersToGroup:(NSString *_Nonnull)groupId
        participantsJson:(NSString *_Nonnull)participantsJson
                 success:(void (^_Nonnull)(NSString *_Nonnull resultJson))success
                 failure:(void (^_Nonnull)(BayunError))failure;

- (void)joinPublicGroup:(NSString *_Nonnull)groupId
       creatorOrgName:(NSString *_Nonnull)creatorOrgName
    creatorOrgMemberId:(NSString *_Nonnull)creatorOrgMemberId
               success:(void (^_Nonnull)(void))success
               failure:(void (^_Nonnull)(BayunError))failure;

- (void)lockFile:(NSURL *_Nonnull)fileURL
        success:(void (^_Nullable)(void))success
        failure:(void (^_Nullable)(BayunError error))failure;

- (void)lockFile:(NSURL *_Nonnull)fileURL
encryptionPolicy:(BayunEncryptionPolicy)policy
keyGenerationPolicy:(BayunKeyGenerationPolicy)keyGenerationPolicy
         groupId:(NSString *_Nullable)groupId
         success:(void (^_Nullable)(void))success
         failure:(void (^_Nullable)(BayunError error))failure;

- (void)unlockFile:(NSURL *_Nonnull)fileURL
           success:(void (^_Nullable)(void))success
           failure:(void (^_Nullable)(BayunError error))failure;

- (void)unlockData:(NSData *_Nonnull)lockedData
           success:(void (^_Nullable)(NSData *_Nonnull unlockedData))success
           failure:(void (^_Nullable)(BayunError error))failure;

- (void)lockData:(NSData *_Nonnull)plainData
         success:(void (^_Nullable)(NSData *_Nonnull lockedData))success
         failure:(void (^_Nullable)(BayunError error))failure;

- (void)lockData:(NSData *_Nonnull)plainData
 encryptionPolicy:(BayunEncryptionPolicy)policy
keyGenerationPolicy:(BayunKeyGenerationPolicy)keyGenerationPolicy
         groupId:(NSString *_Nullable)groupId
         success:(void (^_Nullable)(NSData *_Nonnull lockedData))success
         failure:(void (^_Nullable)(BayunError error))failure;

/** JS ``lockFileText`` (same framing as ``lockData``). */
- (void)lockFileText:(NSData *_Nonnull)plainData
             success:(void (^_Nullable)(NSData *_Nonnull lockedData))success
             failure:(void (^_Nullable)(BayunError error))failure;

- (void)lockFileText:(NSData *_Nonnull)plainData
   encryptionPolicy:(BayunEncryptionPolicy)policy
keyGenerationPolicy:(BayunKeyGenerationPolicy)keyGenerationPolicy
             groupId:(NSString *_Nullable)groupId
             success:(void (^_Nullable)(NSData *_Nonnull lockedData))success
             failure:(void (^_Nullable)(BayunError error))failure;

/** JS ``unlockFileText``. */
- (void)unlockFileText:(NSData *_Nonnull)lockedData
               success:(void (^_Nullable)(NSData *_Nonnull unlockedData))success
               failure:(void (^_Nullable)(BayunError error))failure;

/** JS ``changePasscode``. */
- (void)changePasscode:(NSString *_Nonnull)currentPasscode
           newPasscode:(NSString *_Nonnull)newPasscode
               success:(void (^_Nullable)(void))success
               failure:(void (^_Nullable)(BayunError error))failure;

/**
 * Logs out user and clears all session data.
 */
- (void)logout;

/** JS ``logoutAll`` — ends every LMS session for this app, then clears local session. */
- (void)logoutAll;

/** JS ``hasStoredSession`` — local member details present for the active session. */
- (BOOL)hasStoredSession;

/**
 * Full logout for host apps: server logout, native session clear, LMS HTTP cookies, and Admin bootstrap prefs.
 * Matches Android `BayunSDK.clearSessionForLogout`.
 */
- (void)clearSessionForLogout;

/** Same as `clearSessionForLogout` with an explicit LMS base URL for cookie wipe. */
- (void)clearSessionForLogoutWithLmsBaseURL:(NSString *_Nullable)lmsBaseURL;

/**
 * Map LMS / native failure text to WebSDK `BayunErrorUserMessages` copy (CF-34).
 * Host apps (BayunS3) should call this before showing auth/registration errors.
 */
+ (NSString *_Nonnull)userFacingMessageForErrorDescription:(NSString *_Nullable)raw;

/**
 * Map a `BayunError` code to the same WebSDK user-facing string as WebRTC.
 */
+ (NSString *_Nonnull)userFacingMessageForBayunError:(BayunError)error;

/**
 * Returns BOOL value for employee active state.
 * Returns YES if employee status is Admin, Approved, or SecurityAdmin.
 * Returns NO if employee status is Registered, Cancelled, or Unknown.
 */
- (BOOL)isEmployeeActive;

/**
 * Gets a value from BayunSDK's internal encrypted storage.
 * This is used by AdminComponent bridge to access stored credentials.
 *
 * @param key The storage key to retrieve
 * @param sessionId The session ID
 * @return The stored value, or nil if not found
 */
- (NSString *_Nullable)getValueFromStorage:(NSString *_Nonnull)key sessionId:(NSString *_Nonnull)sessionId;

/**
 * Prepares session data for Admin Portal (e.g. flushes auth_token/refresh_token from SDK to encrypted BayunSdkPrefs).
 * Call this when opening the Admin screen so the WebView has cookies/tokens available.
 */
- (void)prepareAdminSession;

/**
 * Injects LMS auth_token and refresh_token into the native C++ cookie store (matches Android setLMSAuthTokensForRestoredSession).
 * Use when tokens were restored from cookies or BayunSdkPrefs so lockbox / Admin APIs behave like a live login session.
 */
- (void)setLMSAuthTokensForRestoredSession:(NSString *_Nullable)authToken refreshToken:(NSString *_Nullable)refreshToken;

/**
 * Stores LMS auth_token and refresh_token for Admin Portal. Call this when your app obtains these tokens
 * (e.g. after your own LMS login that sets cookies or returns tokens in the response). BayunAdminViewController
 * only reads these saved values; it does not call the authentication API.
 * Keys used: BayunAdmin_auth_token, BayunAdmin_refresh_token.
 *
 * @param authToken The auth_token value (optional)
 * @param refreshToken The refresh_token value (optional)
 */
- (void)storeLMSAuthTokensForAdminPortal:(NSString *_Nullable)authToken refreshToken:(NSString *_Nullable)refreshToken;

// Legacy API compatibility methods (deprecated - use new API instead)
- (void)registerWithCompanyName:(NSString *_Nonnull)companyName
                uiViewController:(id _Nullable)uiViewController
               companyEmployeeId:(NSString *_Nonnull)companyEmployeeId
                        password:(NSString *_Nonnull)password
              bayunAppCredentials:(id _Nullable)bayunAppCredentials
        authorizeEmployeeCallback:(void (^_Nullable)(NSString *_Nonnull employeePublicKey))authorizeEmployeeCallback
                          success:(void (^_Nonnull)(void))success
                          failure:(void (^_Nonnull)(BayunError))failure;

- (void)registerWithCompanyName:(NSString *_Nonnull)companyName
                uiViewController:(id _Nullable)uiViewController
               companyEmployeeId:(NSString *_Nonnull)companyEmployeeId
                          email:(NSString *_Nonnull)email
            isCompanyOwnedEmail:(BOOL)isCompanyOwnedEmail
            bayunAppCredentials:(id _Nullable)bayunAppCredentials
   newUserCredentialsCallback:(void (^_Nullable)(void))newUserCredentialsCallback
    securityQuestionsCallback:(void (^_Nullable)(NSArray *_Nonnull questions))securityQuestionsCallback
           passphraseCallback:(void (^_Nullable)(void))passphraseCallback
    authorizeEmployeeCallback:(void (^_Nullable)(NSString *_Nonnull employeePublicKey))authorizeEmployeeCallback
                      success:(void (^_Nonnull)(void))success
                      failure:(void (^_Nonnull)(BayunError))failure;

@end
