//
//  BayunCore.h
//
//  Created by Preeti Gaur on 11/02/19.
//  Copyright © 2022 Bayun Systems, Inc. All rights reserved.
//

#ifndef BayunCore_h
#define BayunCore_h

#include <cstdint>
#include <memory>
#include <optional>
#include <string>
#include <vector>
#include <functional>
#include "BayunException.h"
#include "BayunEnums.h"
#include "BayunResponses.h"
#include "BinaryData.h"
#include <json/json.h>
extern "C" __attribute__((visibility("default"))) const char* getLibraryVersion(); // Match the return type in the declaration

namespace Bayun {

class BayunCore;
using ShBayunCore = std::shared_ptr<BayunCore>;

class BayunCoreCallback;
using ShBayunCoreCallback = std::shared_ptr<BayunCoreCallback>;

// Forward declarations for callback types
class SecurityQuestions;
using ShSecurityQuestions = std::shared_ptr<SecurityQuestions>;

class BayunError {
public:
    int errorCode;
    std::string errorMessage;
    
    BayunError() : errorCode(-1), errorMessage("Unknown error") {}
    BayunError(int code, const std::string& message) : errorCode(code), errorMessage(message) {}
};
using ShBayunError = std::shared_ptr<BayunError>;

// Callback type definitions for authentication flow
using AuthorizeMemberCallback = std::function<void(const std::string& memberPublicKey)>;
/** @deprecated Use AuthorizeMemberCallback. Backward compatibility. */
using AuthorizeEmployeeCallback = AuthorizeMemberCallback;
using SuccessCallback = std::function<void(ShAuthenticateResponse)>;
using FailureCallback = std::function<void(ShBayunError)>;
using SecurityQuestionsCallback = std::function<void(ShSecurityQuestions)>;
using PassphraseCallback = std::function<void()>;
using NewUserCredentialsCallback = std::function<void()>;



/**
 * LockingKeys Structure.
 */
struct LockingKeys {
  std::string key; /**Locking Key*/
  std::string signatureKey; /**Private Key to be used for signature generation*/
  std::string signatureVerificationKey; /**Public Key to be used for signature verification*/
};

/*! \class BayunCoreConfiguration
 * \brief BayunCoreConfiguration class to configure BayunCore with configurable settings.
 */
class __attribute__((visibility("default"))) BayunCoreConfiguration {
  
  friend class BayunCore;
  
private :
  TracingStatus tracingStatus; /**Distributed tracing status*/
  
public :
  /**
   * BayunCoreConfiguration Constructor
   * @param tracingStatus TracingStatus to enable, disable distributed tracing or use default tracing status as dictated by the server.
   */
  BayunCoreConfiguration(TracingStatus tracingStatus);
};

/*! \class BayunCore
 * \brief BayunCore class provides functions to perform locking and unlocking of binary data, file, text.
 *        It also provides functions to authenticate, deauthenticate with Bayun Lockbox Management Server, change password.
 */
class __attribute__((visibility("default"))) BayunCore {
  
private :
  const std::string baseURL;
  const std::string appId;
  const std::string appSecret;
  const std::string bayunServerPublicKey;
  const std::string caCertPath;
  // File-local auth helpers in BayunCore.cc (not public API).
  friend class BayunCoreAuthInternal;
public:
  /**
   * Configures BayunCore with configurable settings.
   * @param configuration BayunCoreConfiguration class object.
   */
  static void configure(BayunCoreConfiguration* configuration);
  
  /**
   * Initialises BayunCore with baseURL, applicationId, applicationSecret.
   * @param baseURL Provided when an app is registered with Bayun
   * @param appId Provided when an app is registered with Bayun.
   * @param appSecret Provided when an app is registered with Bayun.
   * @param bayunTemp Path to be used for local storage.
   * @param bayunServerPublicKey Provided when an app is registered with Bayun.
   * @param caCertPath Provided only for android lib internally.
   * If an empty path is provided as bayunTemp,  /tmp will be used as the default local storage location.
   * @return BayunCore shared pointer.
   */
  static ShBayunCore getInstance(const std::string& baseURL,
                                 const std::string& appId,
                                 const std::string& appSecret,
                                 const std::string& bayunTemp,
                                 const std::string& bayunServerPublicKey,
                                 const std::optional<std::string>& caCertPath = std::nullopt);

  /**
   * Sets DEK used for encrypting secure local storage values.
   * Platform layers should fetch this from Keychain/Keystore and inject before SDK usage.
   */
  static void setLocalStorageDEK(const std::string& dek);

  /**
   * Sets callback provider for DEK used in secure local storage.
   * Provider should return a non-empty DEK sourced from secure platform storage.
   */
  static void setLocalStorageDEKProvider(const std::function<std::string()>& dekProvider);

  /** Last captured LMS auth_token from Set-Cookie (for platform layer to persist if needed, e.g. Admin Portal). */
  static std::string getLMSAuthToken();
  /** Last captured LMS refresh_token from Set-Cookie (for platform layer to persist if needed, e.g. Admin Portal). */
  static std::string getLMSRefreshToken();
  /** X-Bayun-Account for the current LMS jar entry (Admin native fetch / multi-session). */
  static std::string getLMSAccountKey();
  /** Restore X-Bayun-Account mapping for a restored auth/refresh pair. */
  static void setLMSAccountKeyForRestoredSession(const std::string& authToken,
                                                 const std::string& refreshToken,
                                                 const std::string& accountKey);
  /** After account switch: remap shared LMS cookies to this session's X-Bayun-Account. */
  static void activateLMSAccountForSession(const std::string& sessionId);
  /** Injects LMS auth/refresh tokens into C++ cookie store (e.g. when session is restored from cookies / remember-me). Enables getEmployeeLockbox to work for Admin member list. */
  static void setLMSAuthTokensForRestoredSession(const std::string& authToken, const std::string& refreshToken);

  /** Plain userPrivateKey PEM from validateSecurityQuestions (same request); used when secure storage roundtrip breaks OpenSSL load during lockbox decrypt. */
  static void storeLoginUserPrivateKeyPemForSession(const std::string& sessionId, const std::string& pem);
  static std::string getLoginUserPrivateKeyPemForSession(const std::string& sessionId);
  static void clearLoginUserPrivateKeyPemForSession(const std::string& sessionId);

  /**
   * Register a member (JS `app.register`). Named registerMember because bare
   * `register` is still a reserved keyword on Apple clang even with C++17.
   * Non-empty passcode ⇒ agentic member; otherwise user-member (email / security questions).
   * @see Documentation/BayunCPP/PUBLIC_API_JS_ALIGNMENT.md
   */
  static ShAuthenticateResponse
  registerMember(const std::string& sessionId,
                 const std::string& orgName,
                 const std::string& orgMemberId,
                 const std::string& passcode,
                 const std::string& email = "",
                 bool isOrgOwnedEmail = true,
                 const std::vector<ShSecurityQuestionAnswer>& questionsAnswers =
                     std::vector<ShSecurityQuestionAnswer>(),
                 const std::string& passphrase = "",
                 int totalQuestions = 5,
                 int minimumCorrectQuestions = 3);

  /**
   * Sign in a member (JS `app.signIn`).
   * Non-empty passcode ⇒ agentic member; otherwise user-member (security questions / passphrase).
   * @param autoCreateMember Agentic only: create the member if missing.
   */
  static ShAuthenticateResponse
  signIn(const std::string& sessionId,
         const std::string& orgName,
         const std::string& orgMemberId,
         const std::string& passcode = "",
         bool autoCreateMember = false);

  /**
   * Async register with passcode (agentic). Same outcome as `register` with a non-empty passcode.
   */
  static void
  registerAsync(const std::string& sessionId,
                const std::string& orgName,
                const std::string& orgMemberId,
                const std::string& passcode,
                AuthorizeMemberCallback authorizeMemberCallback = nullptr,
                SuccessCallback successCallback = nullptr,
                FailureCallback failureCallback = nullptr,
                SecurityQuestionsCallback securityQuestionsCallback = nullptr,
                PassphraseCallback passphraseCallback = nullptr,
                NewUserCredentialsCallback newUserCredentialsCallback = nullptr);

  /**
   * Async sign-in with passcode (agentic). Same outcome as `signIn` with a non-empty passcode.
   */
  static void
  signInAsync(const std::string& sessionId,
              const std::string& orgName,
              const std::string& orgMemberId,
              const std::string& passcode,
              bool autoCreateMember,
              AuthorizeMemberCallback authorizeMemberCallback = nullptr,
              SuccessCallback successCallback = nullptr,
              FailureCallback failureCallback = nullptr,
              SecurityQuestionsCallback securityQuestionsCallback = nullptr,
              PassphraseCallback passphraseCallback = nullptr,
              NewUserCredentialsCallback newUserCredentialsCallback = nullptr);

  /**
   * Authorizes member public key. This API is to be used on the server side.
   * @param memberPublicKey MemberPublicKey to be authorized.
   * @param orgName OrgName of the member.
   * @param orgMemberId OrgMemberId of the member.
   * @return BayunAuthResponseCode.
   */
  static BayunAuthResponseCode authorizeMember(std::string& memberPublicKey,
                                               std::string& orgName,
                                               std::string& orgMemberId);
  
  
  /**
   * Returns member public key of the member to be authorized. This API is to be used on the server side.
   * @param orgName OrgName of the member.
   * @param orgMemberId OrgMemberId of the member.
   * @return Unauthorized MemberPublicKey.
   */
  static std::string unauthorizedMemberPublicKey(std::string& orgName,
                                                 std::string& orgMemberId);

  /**
   * Validates user passphrase.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param passphrase Passphrase to validate.
   * @return A pointer to AuthenticateResponse.
   */
  static ShAuthenticateResponse validatePassphrase(const std::string& sessionId,
                                                   const std::string& passphrase);
  
  
  /**
   * Validates user security questions' answers
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param answers Security questions' answers.
   * @return A pointer to AuthenticateResponse.
   * @see SecurityQuestionAnswer
   */
  static ShAuthenticateResponse validateSecurityQuestions(
    const std::string& sessionId,
    const std::vector<ShSecurityQuestionAnswer>& answers);

  /**
   * JS otpApi.sendVerificationOtp — POST /lms/admin/verifyUserEmail.
   * Returns true when LMS signals OTP send was skipped; otherwise OTP was sent.
   */
  static bool sendEmailVerificationOtp(const std::string& email);

  /** JS otpApi.verifyEmailOtp — POST /lms/admin/verifyEmailOtp. Throws BayunException on failure. */
  static void verifyEmailOtp(const std::string& email, const std::string& otp);

  /**
   * Returns locking key along with keys for signature generation and signature verification for an encryption policy.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param encryptionPolicy BayunEncryptionPolicy determines the base key  to be used to generate the locking key.
   * @param keyGenerationPolicy BayunKeyGenerationPolicy determines the policy to generate the locking key.
   * @param groupId  GroupId is required if encryptionPolicy is BayunEncryptionPolicyGroup.
   * If encryption-policy is other than BayunEncryptionPolicyGroup then groupId should be an empty string.
   * @return Returns LockingKeys structure. The LockingKeys structure contains key, signatureKey,  signatureVerificationKey.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/bayuncoresdk-operations/4.4-get-locking-key
   */
  static LockingKeys getLockingKey(const std::string& sessionId,
                                   BayunEncryptionPolicy encryptionPolicy,
                                   BayunKeyGenerationPolicy keyGenerationPolicy,
                                   const std::string& groupId);
  
  /**
   * Locks text with default encryption-policy, key-generation-policy dictated by server settings.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param plainText  Text to be locked.
   * @return Locked text.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/bayuncoresdk-operations/lock-unlock-text#4.2.1-lock-text
   */
  static std::string lockText(const std::string& sessionId,
                              const std::string& plainText);
  
  /**
   * Locks text based on encryption-policy, , key-generation-policy.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param plainText  Text to be locked.
   * @param encryptionPolicy  BayunEncryptionPolicy determines the base key to be used in locking operation.
   * @param keyGenerationPolicy BayunKeyGenerationPolicy determines the policy to generate the locking key.
   * @param groupId  GroupId is required if encryptionPolicy is BayunEncryptionPolicyGroup.
   * If encryption-policy is other than BayunEncryptionPolicyGroup then groupId should be empty string.
   * @return Locked text.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/bayuncoresdk-operations/lock-unlock-text#4.2.2-lock-text-with-encryption-policy-key-generation-policy
   */
  static std::string lockText(const std::string& sessionId,
                              const std::string& plainText,
                              BayunEncryptionPolicy encryptionPolicy,
                              BayunKeyGenerationPolicy keyGenerationPolicy,
                              const std::string& groupId);
  
  /**
   * Unlocks the locked text.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param lockedText Locked text to be unlocked.
   * @return Returns unlocked text.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/bayuncoresdk-operations/lock-unlock-text#4.2.3-unlock-text
   */
  static std::string unlockText(const std::string& sessionId,
                                const std::string& lockedText);
  
  /**
   * Locks binary data with default encryption-policy, key-generation-policy dictated by server settings.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param data Data to be locked.
   * @param len Length of the data to be locked.
   * @return A pointer to BinaryData.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/bayuncoresdk-operations/lock-unlock-binarydata#4.3.1-lock-data
   */
  static ShLockedData lockData(const std::string& sessionId,
                               const unsigned char* data,
                               std::size_t len);
  
  /**
   * Locks binary data based on encryption-policy, keyGenerationPolicy.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param data  Binary data to be locked.
   * @param len Length of the data to be locked.
   * @param encryptionPolicy  BayunEncryptionPolicy determines the base key to be used in locking operation.
   * @param keyGenerationPolicy BayunKeyGenerationPolicy determines the policy to generate the locking key.
   * @param groupId  GroupId is required if encryptionPolicy is BayunEncryptionPolicyGroup.
   * If encryption-policy is other than BayunEncryptionPolicyGroup then groupId should be empty string.
   * @return A pointer to BinaryData.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/bayuncoresdk-operations/lock-unlock-binarydata#4.3.2-lock-data-with-encryption-policy-key-generation-policy
   */
  static ShLockedData lockData(const std::string& sessionId,
                               const unsigned char* data,
                               std::size_t len,
                               BayunEncryptionPolicy encryptionPolicy,
                               BayunKeyGenerationPolicy keyGenerationPolicy,
                               const std::string& groupId);
  
  /**
   * Unlocks binary data.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param lockedData  Data to be unlocked.
   * @param lockedDataLength  Length of data to be unlocked.
   * @return A pointer to BinaryData.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/bayuncoresdk-operations/lock-unlock-binarydata#4.3.3-unlock-data
   */
  static ShUnlockedData unlockData(const std::string& sessionId,
                                   const unsigned char* lockedData,
                                   std::size_t lockedDataLength);

  /**
   * Locks binary file bytes with JS `lockFileText` framing (same AEAD path as `lockData`).
   * Prefer this name for parity with web `lockFileText`; implementation matches `lockData`.
   */
  static ShLockedData lockFileText(const std::string& sessionId,
                                   const unsigned char* data,
                                   std::size_t len);
  static ShLockedData lockFileText(const std::string& sessionId,
                                   const unsigned char* data,
                                   std::size_t len,
                                   BayunEncryptionPolicy encryptionPolicy,
                                   BayunKeyGenerationPolicy keyGenerationPolicy,
                                   const std::string& groupId);

  /** Unlocks bytes produced by `lockFileText` / web `lockFileText` (same as `unlockData`). */
  static ShUnlockedData unlockFileText(const std::string& sessionId,
                                       const unsigned char* lockedData,
                                       std::size_t lockedDataLength);
  
  /**
   * Locks a file with default encryption-policy, key-generation-policy dictated by server settings.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param filePath  Path of the file to be locked.
   * @return Locked file path.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/bayuncoresdk-operations/lock-unlock-file#4.1.1-lock-file
   */
  static std::string lockFile(const std::string& sessionId,
                              const std::string& filePath);
  
  /**
   * Locks a file based on encryption-policy, keyGenerationPolicy.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param filePath  Path of the file to be locked.
   * @param encryptionPolicy  BayunEncryptionPolicy determines the base key to be used in locking operation.
   * @param keyGenerationPolicy BayunKeyGenerationPolicy determines the policy to generate the locking key.
   * @param groupId  GroupId is required if encryptionPolicy is BayunEncryptionPolicyGroup.
   * If encryption-policy is other than BayunEncryptionPolicyGroup then groupId * should be empty string.
   * @return locked file path.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/bayuncoresdk-operations/lock-unlock-file#4.1.2-lock-file-with-encryption-policy-key-generation-policy
   */
  static std::string lockFile(const std::string& sessionId,
                              const std::string& filePath,
                              BayunEncryptionPolicy encryptionPolicy,
                              BayunKeyGenerationPolicy keyGenerationPolicy,
                              const std::string& groupId);
  
  /**
   * Unlocks a locked file.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param filePath  Path of the file to be unlocked.
   * @return Unlocked file path.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/bayuncoresdk-operations/lock-unlock-file#4.1.3-unlock-file
   */
  static std::string unlockFile(const std::string& sessionId,
                                const std::string& filePath);
  
  /**
   * Changes passcode (JS `app.changePasscode` / `BayunCore.changePasscode`).
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param currentPasscode Current passcode.
   * @param newPasscode New passcode.
   * @return A pointer to ChangePasswordResponse.
   */
  static ShChangePasswordResponse changePasscode(const std::string& sessionId,
                                                 const std::string& currentPasscode,
                                                 const std::string& newPasscode);
  
  /**
   * Creates a new group.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param groupName Group name(Optional).
   * @param groupType Type of group i.e Public or Private.
   * @return A pointer to CreateGroupResponse.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/groups/create-group
   */
  static ShCreateGroupResponse createGroup(const std::string& sessionId,
                                           const std::string& groupName,
                                           GroupType groupType);
  
  /**
   * Returns all the groups the user is a member of (JS `getMyGroups`).
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @return A pointer to MyGroupsResponse.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/groups/get-my-groups
   */
  static ShMyGroupsResponse getMyGroups(const std::string& sessionId);
  
  /**
   * Returns all the public groups of the company the employee is not a member of.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @return A pointer to UnjoinedPublicGroupsResponse.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/groups/get-unjoined-public-groups
   */
  static ShUnjoinedPublicGroupsResponse unjoinedPublicGroups(const std::string& sessionId);

  
  /**
   * Used to join any public group of the company.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param groupId GroupId of the public group.
   * @param creatorCompanyName Optional; LMS publicGroupKey supplies creator when empty (JS parity).
   * @param creatorCompanyEmployeeId Optional; same as creatorCompanyName.
   * @return A pointer to JoinPublicGroupResponse.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/groups/join-public-group
   */
  static ShJoinPublicGroupResponse joinPublicGroup(const std::string& sessionId,
                                                   const std::string& groupId,
                                                   const std::string& creatorCompanyName,
                                                   const std::string& creatorCompanyEmployeeId);
  
  /**
   * Returns details of a group (JS `getGroupById`). Details include groupId, name, type, groupParticipants.
   * Any existing participant of the group can retrieve details of the group, including the list of all the group participants.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param groupId GroupId of the Group.
   * @return A pointer to GroupByIdResponse.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/groups/get-group-by-id
   */
  static ShGroupByIdResponse getGroupById(const std::string& sessionId,
                                          const std::string& groupId);
  
  /**
   * Adds a new participant to the group.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param groupId GroupId of the group.
   * @param groupParticipant Participant to be added in the group.
   * @return A pointer to AddGroupParticipantResponse.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/groups/add-group-participant
   */
  static ShAddGroupParticipantResponse addGroupParticipant(const std::string& sessionId,
                                                 const std::string& groupId,
                                                 GroupParticipant& groupParticipant);
  /**
   * Adds new participants to the group.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param groupId GroupId of the group.
   * @param groupParticipants Participants to be added in the group.
   * @return A pointer to AddGroupParticipantsResponse.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/groups/add-group-participants
   */
  static ShAddGroupParticipantsRespInternal addGroupParticipants(const std::string& sessionId,
                                                   const std::string& groupId,
                                                   const std::vector<GroupParticipant>& groupParticipants);
  /**
   * Removes an existing group participant.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param groupId GroupId of the group.
   * @param groupParticipant Participant to be removed from the group.
   * @return A pointer to RemoveGroupParticipantResponse.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/groups/remove-group-participant
   */
  static ShRemoveGroupParticipantResponse removeGroupParticipant(const std::string& sessionId,
                                                       const std::string& groupId,
                                                       GroupParticipant& groupParticipant);
  
  /**
   * Removes a list of group participants from the group.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param groupId GroupId of the group.
   * @param groupParticipants List of participants to be removed from the group.
   * @return A pointer to RemoveGroupParticipantsResponse.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/groups/remove-group-participants
   */
  static ShRemoveGroupParticipantsResponse removeGroupParticipants(const std::string& sessionId,
                                                         const std::string& groupId,
                                                         std::vector<GroupParticipant>& groupParticipants);
  
  /**
   * Removes all the participants of the group except the list of participants.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param groupId GroupId of the group.
   * @param groupParticipants List of participants that should not be removed from the group.
   * @param removeCallingParticipant Flag to determine whether to remove the calling participant from the group.
   * @return A pointer to RemoveGroupParticipantsExceptListResponse.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/groups/remove-group-participants-except-list
   */
  static ShRemoveGroupParticipantsExceptListResponse removeGroupParticipantsExceptList(const std::string& sessionId,
                                                                             const std::string& groupId,
                                                                             std::vector<GroupParticipant>& groupParticipants,
                                                                             bool removeCallingParticipant);
  
  /**
   * Used to leave a group the user is a member of.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param groupId GroupId of the group.
   * @return A pointer to LeaveGroupResponse.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/groups/leave-group
   */
  static ShLeaveGroupResponse leaveGroup(const std::string& sessionId,
                                         const std::string& groupId);
  
  /**
   * Used to delete a group the user is a member of. Any existing member of the group can delete the group.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @param groupId GroupId of the group.
   * @return A pointer to DeleteGroupResponse.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/groups/delete-group
   */
  static ShDeleteGroupResponse deleteGroup(const std::string& sessionId,
                                           const std::string& groupId);
  /**
   * Logs out user. This function can be used at the time of logging out of app.
   * @param sessionId Unique SessionId which is received in the login/register function response.
   * @see https://bayun.gitbook.io/bayuncoresdk-cpp/3-authentication/3.5-logout
   */
  static void logout(const std::string& sessionId);

  /**
   * Ends every LMS session for this app (JS `logoutAll` → POST `/logoutAll`), then clears
   * local data for `sessionId`. Prefer refreshing an expired token before calling when possible.
   */
  static void logoutAll(const std::string& sessionId);

  /**
   * Whether local member details exist for `sessionId` (JS `hasStoredSession`).
   * Does not hit the network.
   */
  static bool hasStoredSession(const std::string& sessionId);

  /** JS RecoveryKeyUtil.serializeUserRecoveryKeyFile — Base64(Thrift) with recoveryKeyId. */
  static std::string serializeUserRecoveryKeyFile(const std::string& recoveryKey, int64_t recoveryKeyId);

  /** JS RecoveryKeyUtil.deserializeUserRecoveryKeyFile — returns JSON {recoveryKey, recoveryKeyId}. */
  static std::string deserializeUserRecoveryKeyFile(const std::string& content);

    
  static std::string replace_all(std::string s, std::string from, std::string to);
  
  
   /**
   * BayunCore Constructor
   * Use the getInstance method to create an instance.
   * @param baseURL Provided when an app is registered with Bayun.
   * @param appId Provided when an app is registered with Bayun.
   * @param appSecret Provided when an app is registered with Bayun.
   * @param bayunTemp Path to be used for local storage.
   * If an empty path is provided as bayunTemp,  /tmp will be used as the default local storage location.
   */
  BayunCore(const std::string& baseURL,
            const std::string& appId,
            const std::string& appSecret,
            const std::string& bayunTemp,
            const std::string& bayunServerPublicKey,
            const std::optional<std::string>& caCertPath = ""
          );
  
  /**
   BayunCore Destructor
   */
  ~BayunCore();
};

/**
 * Fetches and processes the employee/member lockbox from the server.
 * @param sessionId Unique SessionId which is received in the login/register function response.
 * @return true if lockbox was fetched and processed successfully, false otherwise.
 */
bool getEmployeeLockbox(const std::string& sessionId);

}  // namespace Bayun

#endif /* BayunCore_h */

