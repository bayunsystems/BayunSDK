//
//  Constants.m
//  Bayun
//
//  Created by Preeti Gaur on 02/06/2015.
//  Copyright (c) 2015 Bayun Systems, Inc. All rights reserved.
//

#import "Constants.h"
#import "AWSServiceEnum.h"

@implementation Constants

NSString *const kIsUserLoggedIn = @"Is user loggedIn";
NSString *const kBayunKeepMeSignedIn = @"BayunKeepMeSignedIn";
NSString *const kBayunBiometricLogin = @"BayunBiometricLogin";
NSString *const kOrg = @"Organization name";
NSString *const kCompany = @"Company name";
NSString *const kSelectedEncryptionPolicy = @"EncryptionPolicy";
NSString *const kSelectedKeyGenPolicy = @"KeyGenPolicy";
NSString *const kInvalidCompany = @"Invalid Company";
NSString *const kNewFileCreated = @"New file is created";
NSString *const kDeleteFile = @"Delete File";
NSString *const kGroupDeleted = @"Group deleted.";
NSString *const kGroupJoined = @"Group joined.";
NSString *const kMemberRemovedSuccessfully = @"Member removed from the group successfully";
NSString *const kMemberAddedSuccessfully = @"Member added to the group successfully";
NSString *const kMemberAlreadyExists = @"Member already exists in Group";
NSString *const kMemberDoesNotExists = @"Member doesnot exists in Group";
NSString *const kEmployeeDoesNotExist = @"Employee doesnot exist";
NSString *const kFileDeletedSuccessfully = @"File is deleted sucessfully.";
NSString *const kPermissionDenied = @"Permission Denied";

NSString *const  kPlaceholderTextView =@"Enter text to encrypt and save securely.\n\nOnly members of your organization can decrypt and view this text.";

NSString *const kErrorMsgNoTextToSave = @"No text to be saved";
NSString *const kErrorMsgFileNotSaved = @"File could not be saved. Please try again.";
NSString *const kErrorMsgFileNameExists = @"File name already exists.";
NSString *const kErrorMsgInternetConnection = @"Internet appears to be offline";
NSString *const kErrorMsgRequestTimeOut = @"Could not connect to the server. Please try again.";
NSString *const kErrorMsgCouldNotConnectToServer = @"Server is not accessible";
NSString *const kErrorMsgAccessDenied = @"Access denied.";
NSString *const kErrorMsgDevicePasscodeNotSet = @"Device Passcode Is Not Set.";

NSString *const kErrorMsgUserInActive = @"Please contact your admin to activate your account";
NSString *const kErrorMsgSomethingWentWrong = @"Something Went Wrong";
NSString *const kErrorMsgFileDeletionFailed = @"File could not be deleted. Please try again.";
NSString *const kErrorMsgFileDecryptionFailed = @"File could not be opened.";
NSString *const kErrorMsgPasscodeAuthenticationFailed = @"Passcode Authentication Canceled By User.";

NSString *const kErrorMsgGroupDeletionFailed = @"Sorry, cannot delete group at the moment";
NSString *const kErrorMsgDeleteGroupForNonMember = @"Cannot delete group as you are not a member.";

NSString *const kErrorMsgIncorrectPassphrase = @"Incorrect passphrase";
NSString *const kErrorMsgIncorrectPassword = @"Incorrect passcode";
NSString *const kErrorMsgAuthenticationFailed = @"Authentication failed.";
NSString *const kErrorMsgInvalidCredentials = @"Invalid credentials";
NSString *const kErrorMsgInvalidAnswers = @"One or more wrong answers entered.";
NSString *const kErrorMsgInvalidAppSecret = @"Invalid credentials entered.";
NSString *const kErrorMsgBayunReauthenticationNeeded = @"Bayun session is expired. Please login again to continue.";
NSString *const kErrorMsgAppNotLinked = @"App not linked with Member account. Please link the app through admin panel.";

NSString *const kConfirmationMsgToJoinPublicGroup = @"Do you want to join the Public Group?";
NSString *const kConfirmationMsgToDeleteGroup = @"Are you sure you want to delete the Group?";
NSString *const kConfirmationMsgToLeaveGroup = @"Are you sure you want to leave the Group?";

AWSRegionType const CognitoIdentityUserPoolRegion = AWSRegionUSWest2;
NSString *const CognitoIdentityUserPoolId = @"YOUR_COGNITO_USER_POOL_ID";
NSString *const CognitoIdentityUserPoolAppClientId = @"YOUR_COGNITO_APP_CLIENT_ID";
NSString *const CognitoIdentityUserPoolAppClientSecret = @"YOUR_COGNITO_APP_CLIENT_SECRET";
NSString *const CognitoIdentityPoolId = @"YOUR_COGNITO_IDENTITY_POOL_ID";

// Test server (YOUR_LMS_HOST) — passcode / mobile smoke (valid app from admin)
// NSString *const kBayunBaseURL = @"https://YOUR_LMS_HOST/";
// NSString *const kBayunAppId = @"YOUR_APP_ID";
// NSString *const kBayunApplicationSalt = @"YOUR_APPLICATION_SALT";
// NSString *const kBayunAppSecret = @"YOUR_APP_SECRET";
// NSString *const kBayunServerKey = @"-----BEGIN PUBLIC KEY-----,YOUR_BAYUN_SERVER_PUBLIC_KEY_BASE64,-----END PUBLIC KEY-----,";
// NSString *const kDefaultOrgName = @"your-org.example";
// NSString *const kDefaultCompanyName = @"your-org.example";

// Sandbox LMS — store / TestFlight / Play internal (BayunS3 Consumer app)
// NSString *const kBayunBaseURL = @"https://YOUR_LMS_HOST/";
// NSString *const kBayunAppId = @"YOUR_APP_ID";
// NSString *const kBayunApplicationSalt = @"YOUR_APPLICATION_SALT";
// NSString *const kBayunAppSecret = @"YOUR_APP_SECRET";
// NSString *const kBayunServerKey = @"-----BEGIN PUBLIC KEY-----,YOUR_BAYUN_SERVER_PUBLIC_KEY_BASE64,-----END PUBLIC KEY-----,";
// NSString *const kDefaultOrgName = @"your-org.example";

// Test LMS (YOUR_LMS_HOST) — YOUR_LMS Meet app (same as BayunTestApp / CrossPlatformUnlockTest / member@your-org.example)
NSString *const kBayunBaseURL = @"https://YOUR_LMS_HOST/";
NSString *const kBayunAppId = @"YOUR_APP_ID";
NSString *const kBayunApplicationSalt = @"YOUR_APPLICATION_SALT";
NSString *const kBayunAppSecret = @"YOUR_APP_SECRET";
NSString *const kBayunServerKey = @"-----BEGIN PUBLIC KEY-----,YOUR_BAYUN_SERVER_PUBLIC_KEY_BASE64,-----END PUBLIC KEY-----,";
NSString *const kDefaultOrgName = @"apple.com";

// Previous Consumer app on test LMS (kept for reference):
// NSString *const kBayunAppId = @"YOUR_APP_ID";
// NSString *const kBayunAppSecret = @"YOUR_APP_SECRET";
// NSString *const kDefaultOrgName = @"your-org.example";

// Older YOUR_LMS_HOST app (OTP / S3 local testing — superseded by Consumer block above):
// NSString *const kBayunBaseURL = @"https://YOUR_LMS_HOST/";
// NSString *const kBayunAppId = @"YOUR_APP_ID";
// NSString *const kBayunApplicationSalt = @"YOUR_APPLICATION_SALT";
// NSString *const kBayunAppSecret = @"YOUR_APP_SECRET";
// NSString *const kBayunServerKey = @"-----BEGIN PUBLIC KEY-----,YOUR_BAYUN_SERVER_PUBLIC_KEY_BASE64,-----END PUBLIC KEY-----,";
// NSString *const kDefaultOrgName = @"your-org.example";

// Local LMS — separate-keys Consumer app (simulator → host :8080)
// NSString *const kBayunBaseURL = @"http://localhost:8080/";
// NSString *const kBayunAppId = @"YOUR_APP_ID";
// NSString *const kBayunApplicationSalt = @"YOUR_APPLICATION_SALT";
// NSString *const kBayunAppSecret = @"YOUR_APP_SECRET";
// NSString *const kBayunServerKey = @"-----BEGIN PUBLIC KEY-----,YOUR_BAYUN_SERVER_PUBLIC_KEY_BASE64,-----END PUBLIC KEY-----,";
// NSString *const kDefaultOrgName = @"your-org.example";

// Older local app credentials (superseded by prefer-local block above):
// NSString *const kBayunBaseURL = @"http://localhost:8080";
// NSString *const kBayunAppId = @"YOUR_APP_ID";
// NSString *const kBayunApplicationSalt = @"YOUR_APPLICATION_SALT";
// NSString *const kBayunAppSecret = @"YOUR_APP_SECRET";
// NSString *const kBayunServerKey = @"-----BEGIN PUBLIC KEY-----,YOUR_BAYUN_SERVER_PUBLIC_KEY_BASE64,-----END PUBLIC KEY-----,";
// NSString *const kDefaultCompanyName = @"Metacube";

// Meet signaling (same host as Android strings meet_signaling_url / WebRTC-E2EE).
NSString *const kMeetSignalingURL = @"https://test.bayun.dev";
NSString *const kMeetWebRtcBaseURL = @"https://test.bayun.dev/webrtc";

@end
