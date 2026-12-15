/*
 *  Copyright © 2022 Bayun Systems, Inc. All rights reserved.
 */

#ifndef AuthenticateResponse_h
#define AuthenticateResponse_h

#include <string>
#include <memory>
#include <vector>
#include "BayunEnums.h"

namespace Bayun {

/**
 * \class GroupParticipant
 */
class __attribute__((visibility("default"))) GroupParticipant {
public:
  const std::string orgMemberId; /**Org member id of the group participant.*/
  const std::string orgName; /**Org name of the group participant.*/
  
  virtual ~GroupParticipant() = default;
  
  GroupParticipant(const std::string& _orgMemberId,
              const std::string& _orgName)
  : orgMemberId(_orgMemberId),
  orgName(_orgName) {}
};
using ShGroupParticipant = std::shared_ptr<GroupParticipant>;


/**
 * \class AddParticipantErrObject
 */
class __attribute__((visibility("default"))) AddParticipantErrObject {
public:
  std::string errorMessage;
  std::vector<ShGroupParticipant> participantsList;
  
  virtual ~AddParticipantErrObject() = default;
  
  /**
   * AddParticipantErrObject Constructor
   */
  AddParticipantErrObject(const std::string _errorMessage, const std::vector<ShGroupParticipant> _participantsList) :
  errorMessage(_errorMessage),
  participantsList(_participantsList){}
};
using ShAddParticipantErrObject = std::shared_ptr<AddParticipantErrObject>;

/** Backward compatibility: group-context "Member" is now "Participant". */
using GroupMember = GroupParticipant;
using ShGroupMember = ShGroupParticipant;
using AddMemberErrObject = AddParticipantErrObject;
using ShAddMemberErrObject = ShAddParticipantErrObject;


/**
 * \class SecurityQuestionInfo
 */
class  __attribute__((visibility("default"))) SecurityQuestionInfo {
public:
  const std::string questionId; // Security question id.
  const std::string question; // Security question.
  
  virtual ~SecurityQuestionInfo() = default;
protected:
  SecurityQuestionInfo(const std::string& _questionId,
                       const std::string& _question):
  questionId(_questionId),
  question(_question) {};
  
  // Default constructor is disabled.
  SecurityQuestionInfo() = delete;
};
using ShSecurityQuestionInfo = std::shared_ptr<SecurityQuestionInfo>;


/*!\class AuthenticateResponse
 * \brief Returns authentication responseCode and session if the authentication
 * is successful.
 */
class __attribute__((visibility("default"))) AuthenticateResponse {
public:
  // Bayun creates and returns a unique sessionId in the successful
  // authentication response if an empty sessionId i.e " " is provided to the
  // authenticate function call.
  // Same sessionId should be provided in all the subsequent calls to the Bayun
  // APIs as an argument.
  const std::string sessionId;
  
  // Response code is returned in the successful authentication response.
  const BayunAuthResponseCode responseCode;
  
  // Security Questions are returned if two factor authentication is enabled
  const std::vector<ShSecurityQuestionInfo> securityQuestions;
  
  // memberPublicKey is returned if its authorization is pending from the authorization server
  const std::string memberPublicKey;
  /** @deprecated Use memberPublicKey. Backward compatibility getter. */
  const std::string& getEmployeePublicKey() const { return memberPublicKey; }

  virtual ~AuthenticateResponse() = default;
protected:
  // Use BayunCore::authenticate to get an instance.
  AuthenticateResponse(const std::string& sessionId,
                       BayunAuthResponseCode responseCode,
                       const std::vector<ShSecurityQuestionInfo>& securityQuestions,
                       const std::string& memberPublicKey);
  
  // Default constructor is disabled.
  AuthenticateResponse() = delete;
};
using ShAuthenticateResponse = std::shared_ptr<AuthenticateResponse>;


/**
 * \class ChangePasswordResponse
 * \brief Returns response if the password is changed successfully.
 */
class __attribute__((visibility("default"))) ChangePasswordResponse {
public:
  virtual ~ChangePasswordResponse() = default;
protected:
  // Use BayunCore::changePasscode to get an instance.
  ChangePasswordResponse() = default;
};
using ShChangePasswordResponse = std::shared_ptr<ChangePasswordResponse>;


/**
 * \class ValidatePassphraseResponse
 * \brief Returns BayunAuthResponseCode if the passphrase is validated successfully.
 */
class __attribute__((visibility("default"))) ValidatePassphraseResponse {
public:
  const std::string sessionId;
  
  // BayunAuthResponseCode i.e Success returned in the successful passphrase validation response.
  virtual BayunAuthResponseCode getResponseCode() const = 0;
  
  // Prints the response to stderr.
  virtual void printResponse() const = 0;
  
  virtual ~ValidatePassphraseResponse() = default;
protected:
  // Use BayunCore::validatePassphrase to get an instance.
  ValidatePassphraseResponse(const std::string& sessionId);
  
  // Default constructor is disabled.
  ValidatePassphraseResponse() = delete;
};
using ShValidatePassphraseResponse = std::shared_ptr<ValidatePassphraseResponse>;



/**
 * \class ValidateSecurityQuesResponse
 * \brief Returns BayunAuthResponseCode if the security questions are validated successfully.
 */
class __attribute__((visibility("default"))) ValidateSecurityQuesResponse {
public:
  const std::string sessionId;
  
  // BayunAuthResponseCode i.e Success is returned in the successful passphrase validation response.
  virtual BayunAuthResponseCode getResponseCode() const = 0;
  
  // Prints response to stderr.
  virtual void printResponse() const = 0;
  
  virtual ~ValidateSecurityQuesResponse() = default;
  
protected:
  ValidateSecurityQuesResponse(const std::string& sessionId);
  
  // Default constructor is disabled.
  ValidateSecurityQuesResponse() = delete;
};
using ShValidateSecurityQuesResponse = std::shared_ptr<ValidateSecurityQuesResponse>;

/**
 * \class EnableTwoFactorAuthenticationResponse
 * \brief Returns BayunAuthResponseCode if the two factor authentication is enabled successfully.
 */
class __attribute__((visibility("default"))) EnableTwoFactorAuthenticationResponse {
public:
  const std::string sessionId;
  
  // Response code is returned in the successful authentication response.
  const BayunAuthResponseCode responseCode;
  
  
  virtual ~EnableTwoFactorAuthenticationResponse() = default;
  
protected:
  // Use BayunCore::authenticate to get an instance.
  EnableTwoFactorAuthenticationResponse(const std::string& sessionId,
                                        BayunAuthResponseCode responseCode);
  
  // Default constructor is disabled.
  EnableTwoFactorAuthenticationResponse() = delete;
};
using ShEnableTwoFactorAuthenticationResponse = std::shared_ptr<EnableTwoFactorAuthenticationResponse>;


/**
 * \class SetSecurityQuesResponse
 * \brief Returns BayunAuthResponseCode if the security questions are set successfully.
 */
class __attribute__((visibility("default"))) SetSecurityQuestionsResponse {
public:
  // Response code is returned in the successful passphrase validation response.
  virtual BayunAuthResponseCode getResponseCode() const = 0;
  
  // Prints response to stderr.
  virtual void printResponse() const = 0;
  
  virtual ~SetSecurityQuestionsResponse() = default;
  
protected:
  // Use BayunCore::setSecurityQuestions to get an instance.
  SetSecurityQuestionsResponse() = default;
};
using ShSetSecurityQuestionsResponse = std::shared_ptr<SetSecurityQuestionsResponse>;

/**
 * \class SetPassphraseResponse
 * \brief Returns BayunAuthResponseCode if the security questions are set successfully.
 */
class __attribute__((visibility("default"))) SetPassphraseResponse {
public:
  // Writes a response to stderr.
  virtual void printResponse() const = 0;
  
  // Response code is returned in the successful passphrase validation response.
  virtual BayunAuthResponseCode getResponseCode() const = 0;
  
  virtual ~SetPassphraseResponse() = default;
  
protected:
  // Use BayunCore::setPassphrase to get an instance.
  SetPassphraseResponse() = default;
};
using ShSetPassphraseResponse = std::shared_ptr<SetPassphraseResponse>;

/**
 * \class CreateGroupResponse
 * \brief Returns groupId of the new group created.
 */
class __attribute__((visibility("default"))) CreateGroupResponse {
  public :
  // GroupId of the new group created
  virtual std::string getGroupId() const = 0;
  
  // Writes a response to stderr.
  virtual void printResponse() const = 0;
  
  virtual ~CreateGroupResponse() = default;
protected:
  // Use BayunCore::createGroup to get an instance.
  CreateGroupResponse() = default;
};
using ShCreateGroupResponse = std::shared_ptr<CreateGroupResponse>;

/**
 * \class GroupInfo
 */
class __attribute__((visibility("default"))) GroupInfo {
public:
  const std::string groupId; /**GroupId of the group.*/
  const std::string name; /**Name of the group.*/
  const GroupType type; /**Type of Group, Public or Private.*/
  
  virtual ~GroupInfo() = default;
protected:
  GroupInfo(const std::string& _id,
            const std::string& _name,
            GroupType _type)
  : groupId(_id),
  name(_name),
  type(_type) {};
  
  // Default constructor is disabled.
  GroupInfo() = delete;
};
using ShGroupInfo = std::shared_ptr<GroupInfo>;

/**
 * \class MyGroupsResponse
 * \brief Returns all the groups, both public and private, the user is a member of.
 */
class __attribute__((visibility("default"))) MyGroupsResponse {
public:
  /**
   * Returns all the groups, both public and private, the user is a member of.
   * @return Vector of GroupInfo objects
   */
  virtual std::vector<ShGroupInfo> getGroups() const = 0;
  
  // Prints response to stderr.
  virtual void printResponse() const = 0;
  
  virtual ~MyGroupsResponse() = default;
  
protected:
  // Use BayunCore::getMyGroups to get an instance
  MyGroupsResponse() = default;
};
using ShMyGroupsResponse = std::shared_ptr<MyGroupsResponse>;


/**
 * \class UnjoinedPublicGroupsResponse
 * \brief Returns all the public groups of the company the employee is not a member of.
 */
class __attribute__((visibility("default"))) UnjoinedPublicGroupsResponse {
public:
  /**
   * Returns all the public groups of the company the employee is not a member of.
   * @return Vector of GroupInfo objects
   */
  virtual std::vector<ShGroupInfo> getGroups() const = 0;
  
  // Prints response to stderr.
  virtual void printResponse() const = 0;
  
  virtual ~UnjoinedPublicGroupsResponse() = default;
protected:
  // Use BayunCore::unjoinedPublicGroups to get an instance
  UnjoinedPublicGroupsResponse() = default;
};
using ShUnjoinedPublicGroupsResponse = std::shared_ptr<UnjoinedPublicGroupsResponse>;


/*! \class JoinPublicGroupResponse
 * \brief Returns all the public groups of the company the employee is not a member of.
 */
class __attribute__((visibility("default"))) JoinPublicGroupResponse {
public:
  const std::string sessionId;
  
  // Prints response to stderr.
  virtual void printResponse() const = 0;
  
  virtual ~JoinPublicGroupResponse() = default;
protected:
  JoinPublicGroupResponse(const std::string& sessionId);
  
  // Default constructor is disabled.
  JoinPublicGroupResponse() = delete;
};
using ShJoinPublicGroupResponse = std::shared_ptr<JoinPublicGroupResponse>;


/**
 * \class AddGroupMemberResponse
 * \brief Returns response after adding a new member to the group.
 */
class __attribute__((visibility("default"))) AddGroupMemberResponse {
  public :
  // Prints response to stderr.
  virtual void printResponse() const = 0;
  
  virtual ~AddGroupMemberResponse() = default;
protected:
  // Use BayunCore::addGroupMember to get an instance.
  AddGroupMemberResponse() = default;
};
using ShAddGroupMemberResponse = std::shared_ptr<AddGroupMemberResponse>;

/** Group-context "Member" → "Participant" API naming. Same type as AddGroupMemberResponse. */
using AddGroupParticipantResponse = AddGroupMemberResponse;
using ShAddGroupParticipantResponse = ShAddGroupMemberResponse;

/**
 * \class AddGroupParticipantsResponse
 * \brief Returns response after adding new participants to the group.
 */
class __attribute__((visibility("default"))) AddGroupParticipantsRespInternal {
  public :
  // Prints response to stderr.
  virtual void printResponse() const = 0;
  
  // Get Error Objects for participants could not be added to the group.
  virtual std::vector<ShAddParticipantErrObject> getAddParticipantErrObject() const = 0;
  
  // Get count of the participants added in the group.
  virtual std::string getAddedParticipantsCount() const = 0;
  
  virtual ~AddGroupParticipantsRespInternal() = default;
  
  protected:
  // Use BayunCore::addGroupParticipants to get an instance.
  AddGroupParticipantsRespInternal() = default;
};
using ShAddGroupParticipantsRespInternal = std::shared_ptr<AddGroupParticipantsRespInternal>;

/** Backward compatibility: REST/impl still use "Members" name for same type. */
using AddGroupMembersRespInternal = AddGroupParticipantsRespInternal;
using ShAddGroupMembersRespInternal = ShAddGroupParticipantsRespInternal;


/**
 * \class RemoveGroupMemberResponse
 * \brief Returns response after removing a participant from the group.
 */
class __attribute__((visibility("default"))) RemoveGroupMemberResponse {
  public :
  virtual void printResponse() const = 0;
  virtual ~RemoveGroupMemberResponse() = default;
protected:
  RemoveGroupMemberResponse() = default;
};
using ShRemoveGroupMemberResponse = std::shared_ptr<RemoveGroupMemberResponse>;

/**
 * \class RemoveGroupMembersResponse
 * \brief Returns response after removing a list of participants from the group.
 */
class __attribute__((visibility("default"))) RemoveGroupMembersResponse {
  public :
  virtual void printResponse() const = 0;
  virtual ~RemoveGroupMembersResponse() = default;
protected:
  RemoveGroupMembersResponse() = default;
};
using ShRemoveGroupMembersResponse = std::shared_ptr<RemoveGroupMembersResponse>;

/**
 * \class RemoveGroupMembersExceptListResponse
 * \brief Returns response after removing participants except list from the group.
 */
class __attribute__((visibility("default"))) RemoveGroupMembersExceptListResponse {
  public :
  virtual void printResponse() const = 0;
  virtual ~RemoveGroupMembersExceptListResponse() = default;
protected:
  RemoveGroupMembersExceptListResponse() = default;
};
using ShRemoveGroupMembersExceptListResponse = std::shared_ptr<RemoveGroupMembersExceptListResponse>;

/** Backward compatibility: Participant names alias Member types. */
using RemoveGroupParticipantResponse = RemoveGroupMemberResponse;
using ShRemoveGroupParticipantResponse = ShRemoveGroupMemberResponse;
using RemoveGroupParticipantsResponse = RemoveGroupMembersResponse;
using ShRemoveGroupParticipantsResponse = ShRemoveGroupMembersResponse;
using RemoveGroupParticipantsExceptListResponse = RemoveGroupMembersExceptListResponse;
using ShRemoveGroupParticipantsExceptListResponse = ShRemoveGroupMembersExceptListResponse;


/**
 * \class GroupByIdResponse
 * \brief Returns groupId, name, type, groupParticipants.
 */
class __attribute__((visibility("default"))) GroupByIdResponse {
public:
  /**
   * Returns group participants.
   * @return Vector of GroupParticipant objects.
   */
  
  // Get groupId of the group.
  virtual std::string getGroupId() const = 0;
  
  // Get the name of the group.
  virtual std::string getName() const = 0;
  
  // Get the group type.
  virtual GroupType getType() const = 0;
  
  // Get the group participants.
  virtual std::vector<ShGroupParticipant> getGroupParticipants() const = 0;
  
  // Prints response to stderr.
  virtual void printResponse() const = 0;
  
  
  virtual ~GroupByIdResponse() = default;
protected:
  // Use BayunCore::getGroupById to get an instance.
  GroupByIdResponse() = default;
};
using ShGroupByIdResponse = std::shared_ptr<GroupByIdResponse>;


/**
 * \class LeaveGroupResponse
 * \brief Returns response if the group is left successfully.
 */
class __attribute__((visibility("default"))) LeaveGroupResponse {
  public :
  // Prints response to stderr.
  virtual void printResponse() const = 0;
  
  virtual ~LeaveGroupResponse() = default;
protected:
  // Use BayunCore::leaveGroup to get an instance.
  LeaveGroupResponse() = default;
};
using ShLeaveGroupResponse = std::shared_ptr<LeaveGroupResponse>;



/**
 * \class DeleteGroupResponse
 * \brief Returns response if the group is deleted successfully.
 */
class __attribute__((visibility("default"))) DeleteGroupResponse {
public:
  // Prints response to stderr.
  virtual void printResponse() const = 0;
  
  virtual ~DeleteGroupResponse() = default;
  protected :
  // Use BayunCore::deleteGroup to get an instance.
  DeleteGroupResponse() = default;
};
using ShDeleteGroupResponse = std::shared_ptr<DeleteGroupResponse>;


/**
 * \class SecurityQuestionAnswer
 */
class __attribute__((visibility("default"))) SecurityQuestionAnswer {
  public :
  std::string questionId; /**Security question id. QuestionId is mandatory when validating the answers and is not required when setting the security questions and answers*/
  std::string question; /**Security question. Question text is mandatory when setting security questions and answers and is not required when validating the same*/
  std::string answer; /**Security question's answer*/
  std::string answerHash; /**Security question's answer hash for validation*/
  
  // Create SecurityQuestionAnswer using this constructor.
  // For Set SQA (registerWithoutPassword / setSecurityQuestions), questionId may be empty —
  // native assigns "1".."N" by array index (JS createSecurityQuestions parity).
  // For Validate SQA, questionId must be the server-provided id.
  SecurityQuestionAnswer(const std::string& _questionId,
                         const std::string& _question,
                         const std::string& _answer)
  : questionId(_questionId),
  question(_question),
  answer(_answer),
  answerHash("") {}

  /**
   * Set SQA only (JS parity): question text + answer.
   * questionId is left empty; registerWithoutPassword and setSecurityQuestions
   * assign "1".."N" by array index.
   * Do not use this for validateSecurityQuestions — that needs server questionIds.
   */
  SecurityQuestionAnswer(const std::string& _question,
                         const std::string& _answer)
  : questionId(""),
  question(_question),
  answer(_answer),
  answerHash("") {}
  
  // Create SecurityQuestionAnswer with answer hash for validation
  SecurityQuestionAnswer(const std::string& _questionId,
                         const std::string& _question,
                         const std::string& _answer,
                         const std::string& _answerHash)
  : questionId(_questionId),
  question(_question),
  answer(_answer),
  answerHash(_answerHash) {}
  
  // Default constructor is disabled.
  SecurityQuestionAnswer() = delete;
  
  virtual ~SecurityQuestionAnswer() = default;
};
using ShSecurityQuestionAnswer = std::shared_ptr<SecurityQuestionAnswer>;

/**
 * \class AddGroupMembersResponse
 */
class __attribute__((visibility("default"))) AddGroupMembersResponse {

  public :
  std::vector<ShAddMemberErrObject> addMemberErrObjects;
  std::string addedMembersCount;
  
  // Create SecurityQuestionAnswer using this constructor.
  AddGroupMembersResponse(const std::vector<ShAddMemberErrObject> _addMemberErrObjects,
                          const std::string addedMembersCount)
  : addMemberErrObjects(_addMemberErrObjects), addedMembersCount(addedMembersCount) {}

  // Default constructor is disabled.
  AddGroupMembersResponse() = delete;

  virtual ~AddGroupMembersResponse() = default;
};
using ShAddGroupMembersResponse = std::shared_ptr<AddGroupMembersResponse>;


}  // namespace Bayun

#endif /* AuthenticateResponse_h */
