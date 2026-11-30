//
//  Utilities.m
//  Bayun
//
//  Created by Preeti Gaur on 11/06/2015.
//  Copyright (c) 2015 Bayun Systems, Inc. All rights reserved.
//

#import "Utilities.h"
#import "Constants.h"
#import "NSDate+TimeAgoConversion.h"
#import <BayunSDK/BayunSDK.h>


@implementation Utilities

+ (id)getFileSize:(id)value {
    double convertedValue = [value doubleValue];
    int multiplyFactor = 0;
    
    NSArray *tokens = [NSArray arrayWithObjects:@"Bytes",@"KB",@"MB",@"GB",@"TB",nil];
    while (convertedValue > 1024) {
        convertedValue /= 1024;
        multiplyFactor++;
    }
    return [NSString stringWithFormat:@"%4.0f %@",convertedValue, [tokens objectAtIndex:multiplyFactor]];
}

+ (NSString*)getCurrentTimeStampDateString:(NSDate*) date {
    NSDateFormatter *formatter = [[NSDateFormatter alloc] init];
    formatter.timeZone = [NSTimeZone systemTimeZone];
    [formatter setDateFormat:@"dd-MM-yyyy HH:mm:ss"];
    
    NSString *dateAsString = [formatter stringFromDate:date];
    return [[formatter dateFromString:dateAsString] timeAgo];
}

+ (void)clearKeychainAndUserDefaults {
    [[NSUserDefaults standardUserDefaults] setBool:NO forKey:kIsUserLoggedIn];
    [[NSUserDefaults standardUserDefaults] setValue:nil forKey:kCompany];
    [[NSUserDefaults standardUserDefaults] setInteger:0 forKey:kSelectedKeyGenPolicy];
    [[NSUserDefaults standardUserDefaults] setInteger:0 forKey:kSelectedEncryptionPolicy];
    [[NSUserDefaults standardUserDefaults]synchronize];
}

+ (void)logoutUser:(AWSCognitoIdentityUser *)user {
    [[SecureAuthentication sharedInstance] signOut:user];
    [[user getDetails] continueWithBlock:^id _Nullable(AWSTask<AWSCognitoIdentityUserGetDetailsResponse *> * _Nonnull task) {
        dispatch_async(dispatch_get_main_queue(), ^{
            if (task.error) {
                [Utilities clearKeychainAndUserDefaults];
                [[BayunSDK sharedInstance] clearSessionForLogoutWithLmsBaseURL:kBayunBaseURL];
                [SVProgressHUD showErrorWithStatus:task.error.userInfo[NSLocalizedDescriptionKey]];
            } else {
                // Previously only the error path cleared Bayun + `kIsUserLoggedIn`, so users stayed "logged in" across restarts.
                [Utilities clearKeychainAndUserDefaults];
                [[BayunSDK sharedInstance] clearSessionForLogoutWithLmsBaseURL:kBayunBaseURL];
            }
        });
        return nil;
    }];
}

+ (NSString*)errorStringForBayunError:(BayunError)bayunError {
  // same user strings as WebSDK BayunErrorUserMessages / WebRTC
  if (bayunError == BayunErrorAuthenticationFailed) {
    return @"Authentication failed.";
  } else if (bayunError == BayunErrorInvalidAppSecret) {
    return @"Invalid credentials entered.";
  } else if(bayunError == BayunErrorPasscodeAuthenticationCanceledByUser) {
    return @"Passcode Authentication Canceled By User.";
  } else if(bayunError == BayunErrorOneOrMoreIncorrectAnswers) {
    return @"One or more wrong answers entered.";
  } else if(bayunError == BayunErrorInvalidPasscode) {
    return @"Incorrect passcode";
  } else if(bayunError == BayunErrorInvalidPassword) {
    return @"Incorrect passcode";
  } else if(bayunError == BayunErrorInvalidPassphrase) {
    return @"Incorrect passphrase";
  } else if (bayunError ==  BayunErrorCompanyDoesNotExists) {
    return @"Org doesn't exist for given Org Name.";
  } else if(bayunError == BayunErrorInvalidCredentials) {
    return @"Invalid credentials";
  } else if(bayunError == BayunErrorInvalidAppId) {
    return @"App doesn't exist for given App Id.";
  }else if(bayunError == BayunErrorDevicePasscodeNotSet) {
    return @"Device Passcode Is Not Set.";
  } else if(bayunError == BayunErrorAppNotLinked) {
    return @"App not linked with Member account. Please link the app through admin panel.";
  } else if(bayunError == BayunErrorUserInActive) {
    return @"Please contact your admin to activate your account";
  } else if(bayunError == BayunErrorCouldNotConnectToServer) {
    return @"Could not connect to server.";
  } else if (bayunError == BayunErrorEmployeeAlreadyExists) {
    return @"Member Already Exist";
  } else if (bayunError == BayunErrorEmployeeDoesNotExists) {
    return @"Member does not exists for given org member id and/or org name.";
  } else if (bayunError == BayunErrorEmployeeAccountHasPasswordEnabled) {
    return @"User passcode verification is enabled for this account.";
  } else if (bayunError == BayunErrorUserAlreadyExists) {
    return @"User Already Exist";
  } else if (bayunError == BayunErrorLinkEmployeeUserAccount) {
    return @"Login to Admin Panel to link this User Account with an existing Member Account to continue using the SDK APIs.";
  } else if (bayunError == BayunErrorUserAccountHasPasswordEnabled) {
    return @"User passcode verification is enabled for this account.";
  } else if (bayunError == BayunErrorEmployeeNotLinkedToApp) {
    return @"App not linked with Member account. Please link the app through admin panel.";
  } else if (bayunError == BayunErrorUserIsNotRegistered) {
    return @"User Is Not Registered";
  } else if (bayunError == BayunErrorEmployeeAppNotRegistered) {
    return @"Member Account is not registered to use the App, first Register and then try again";
  } else if (bayunError == BayunErrorEmployeeAuthorizationIsPending) {
    return @"Account Pending Authorization. Wait for the application service to authorize, and then try logging in again";
  } else if (bayunError == BayunErrorRegistrationFailedAppNotApproved) {
    return @"This application is not approved. Please contact your admin to approve the application.";
  } else if (bayunError == BayunErrorReAuthenticationNeeded) {
    return @"Bayun session is expired. Please login again to continue.";
  } else if (bayunError == BayunErrorAtleastThreeAnswersRequired) {
    return @"Please answer at least 3 questions.";
  } else if (bayunError == BayunErrorAccessDenied) {
    return @"Access denied.";
  }  else  {
    return @"Something Went Wrong";
  }
}

+ (BayunError)bayunErrorFromNSError:(NSError *)error fallback:(BayunError)fallback {
  if (!error) {
    return fallback;
  }
  NSString *desc = error.localizedDescription ?: @"";
  NSString *lower = [desc lowercaseString];
  if ([lower containsString:@"account registered, but not approved"] ||
      [lower containsString:@"member not approved yet"]) {
    // Distinct WebSDK copy handled in userFacingMessageForNSError; keep pending enum until xcframework ships MemberNotApprovedYet
    return BayunErrorEmployeeAuthorizationIsPending;
  }
  if ([lower containsString:@"org app approval"] ||
      [lower containsString:@"application is not approved"] ||
      [lower containsString:@"app is not approved"]) {
    return BayunErrorRegistrationFailedAppNotApproved;
  }
  if ([lower containsString:@"account pending authorization"] ||
      [lower containsString:@"member authorization is pending"] ||
      [lower containsString:@"employee authorization is pending"] ||
      [lower containsString:@"employee approval is pending"]) {
    return BayunErrorEmployeeAuthorizationIsPending;
  }
  if ([lower containsString:@"already exist"] || [lower containsString:@"already registered"]) {
    return BayunErrorUserAlreadyExists;
  }
  id codeObj = error.userInfo[@"BayunErrorCode"];
  if ([codeObj respondsToSelector:@selector(integerValue)]) {
    BayunError mapped = (BayunError)[codeObj integerValue];
    if (mapped != BayunErrorSomethingWentWrong) {
      return mapped;
    }
  }
  if ([lower containsString:@"invalid app secret"]) {
    return BayunErrorInvalidAppSecret;
  }
  if ([lower containsString:@"invalid app id"]) {
    return BayunErrorInvalidAppId;
  }
  if ([lower containsString:@"incorrect passcode"] || [lower containsString:@"invalid passcode"]) {
    return BayunErrorInvalidPasscode;
  }
  return fallback;
}

+ (NSString *)userFacingMessageForNSError:(NSError *)error
                        fallbackBayunError:(BayunError)fallback {
  NSString *desc = error.localizedDescription ?: @"";
  NSString *lower = [desc lowercaseString];
  // Prefer exact WebSDK LMS copy when present on the NSError 
  if ([lower containsString:@"account registered, but not approved"] ||
      [lower containsString:@"member not approved yet"]) {
    return @"Account registered, but not approved yet. Wait for your admin to approve and try logging in (do not register again)";
  }
  if ([lower containsString:@"account pending authorization"] ||
      [lower containsString:@"member authorization is pending"] ||
      [lower containsString:@"employee authorization is pending"]) {
    return @"Account Pending Authorization. Wait for the application service to authorize, and then try logging in again";
  }
  if ([lower containsString:@"app is not linked to the org"]) {
    return @"App is not linked to the Org. Try to Register your account with the App and wait for an Admin to approve";
  }
  if ([lower containsString:@"does not have permission to create a new org"] ||
      [lower containsString:@"app does not have the correct role"]) {
    return @"App does not have permission to create a new Org. Check with your admin or the app-provider";
  }
  if ([lower containsString:@"membercreationappkeypairid"] ||
      [lower containsString:@"not allowed to register with, or create, a new member"]) {
    return @"App is not allowed to register with, or create, a new member. Check with your admin or the app-provider";
  }
  // Prefer SDK remapper when xcframework exposes it, else local map
  if ([BayunSDK respondsToSelector:@selector(userFacingMessageForErrorDescription:)]) {
    NSString *sdkMapped = [BayunSDK userFacingMessageForErrorDescription:desc];
    if (sdkMapped.length > 0 && ![sdkMapped isEqualToString:desc]
        && ![sdkMapped isEqualToString:@"Something Went Wrong"]) {
      return sdkMapped;
    }
  }
  BayunError code = [self bayunErrorFromNSError:error fallback:fallback];
  if ([BayunSDK respondsToSelector:@selector(userFacingMessageForBayunError:)]) {
    NSString *byCode = [BayunSDK userFacingMessageForBayunError:code];
    if (byCode.length > 0 && ![byCode isEqualToString:@"Something Went Wrong"]) {
      return byCode;
    }
  }
  NSString *mapped = [self errorStringForBayunError:code];
  if (mapped.length > 0 && ![mapped isEqualToString:@"Something Went Wrong"]) {
    return mapped;
  }
  if (desc.length > 0) {
    return desc;
  }
  return [self errorStringForBayunError:fallback];
}


@end
