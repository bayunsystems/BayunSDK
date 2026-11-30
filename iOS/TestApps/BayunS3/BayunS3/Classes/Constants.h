//
//  Constants.h
//  Bayun
//
//  Created by Preeti Gaur on 02/06/2015.
//  Copyright (c) 2015 Bayun Systems, Inc. All rights reserved.
//

#import <Foundation/Foundation.h>
// AWSRegionType forward declaration (actual import in Constants.m)
// This avoids importing AWS headers in .pch file
typedef NS_ENUM(NSInteger, AWSRegionType);

@interface Constants : NSObject

extern NSString *const kOrg;
extern NSString *const kCompany;
extern NSString *const kSelectedEncryptionPolicy;
extern NSString *const kSelectedKeyGenPolicy;

extern NSString *const kIsUserLoggedIn;
/// User preference: persist session across launches (mirrors web "Keep me signed in").
extern NSString *const kBayunKeepMeSignedIn;
/// Optional Face ID / biometric unlock before restoring a persisted session (default off).
extern NSString *const kBayunBiometricLogin;
extern NSString *const kPlaceholderTextView ;
extern NSString *const kNewFileCreated;

extern NSString *const kDeleteFile;
extern NSString *const kInvalidCompany;
extern NSString *const kGroupDeleted;
extern NSString *const kGroupJoined;
extern NSString *const kMemberRemovedSuccessfully;
extern NSString *const kMemberAddedSuccessfully;
extern NSString *const kMemberAlreadyExists;
extern NSString *const kMemberDoesNotExists;
extern NSString *const kEmployeeDoesNotExist;
extern NSString *const kGroupJoined;
extern NSString *const kFileDeletedSuccessfully;
extern NSString *const kPermissionDenied;
extern NSString *const kErrorMsgDevicePasscodeNotSet;

extern NSString *const kErrorMsgNoTextToSave;
extern NSString *const kErrorMsgFileNotSaved;
extern NSString *const kErrorMsgFileNameExists;
extern NSString *const kErrorMsgInternetConnection;
extern NSString *const kErrorMsgRequestTimeOut;
extern NSString *const kErrorMsgCouldNotConnectToServer;
extern NSString *const kErrorMsgAccessDenied;
extern NSString *const kErrorMsgSomethingWentWrong;
extern NSString *const kErrorMsgFileDeletionFailed;
extern NSString *const kErrorMsgFileDecryptionFailed;
extern NSString *const kErrorMsgPasscodeAuthenticationFailed;
extern NSString *const kErrorMsgInvalidAppSecret;
extern NSString *const kErrorMsgBayunReauthenticationNeeded;

extern NSString *const kErrorMsgIncorrectPassphrase;
extern NSString *const kErrorMsgInvalidCredentials;
extern NSString *const kErrorMsgInvalidAnswers;
extern NSString *const kErrorMsgUserInActive;
extern NSString *const kErrorMsgAppNotLinked;
extern NSString *const kErrorMsgIncorrectPassword;
extern NSString *const kErrorMsgAuthenticationFailed;

extern NSString *const kErrorMsgGroupDeletionFailed;
extern NSString *const kErrorMsgDeleteGroupForNonMember;

extern NSString *const kConfirmationMsgToJoinPublicGroup;
extern NSString *const kConfirmationMsgToDeleteGroup;
extern NSString *const kConfirmationMsgToLeaveGroup;



extern AWSRegionType const CognitoIdentityUserPoolRegion;
extern NSString *const CognitoIdentityUserPoolId;
extern NSString *const CognitoIdentityUserPoolAppClientId;
extern NSString *const CognitoIdentityUserPoolAppClientSecret;
extern NSString *const CognitoIdentityPoolId;

extern NSString *const kBayunBaseURL;
extern NSString *const kBayunAppId;
extern NSString *const kBayunAppSecret;
extern NSString *const kDefaultOrgName;
extern NSString *const kDefaultCompanyName;
extern NSString *const kBayunApplicationSalt;
extern NSString *const kBayunServerKey;

/// Meet Socket.IO signaling origin (Android `meet_signaling_url` / WebRTC-E2EE).
extern NSString *const kMeetSignalingURL;
/// Meet HTTP base used by web peers (`meet_webrtc_base_url`).
extern NSString *const kMeetWebRtcBaseURL;

@end
