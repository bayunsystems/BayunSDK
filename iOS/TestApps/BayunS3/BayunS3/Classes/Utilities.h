//
//  Utilities.h
//  Bayun
//
//  Created by Preeti Gaur on 11/06/2015.
//  Copyright (c) 2015 Bayun Systems, Inc. All rights reserved.
//

#import <Foundation/Foundation.h>
#import <UIKit/UIBarItem.h>
#import "SecureAuthentication.h"
#import <BayunSDK/BayunError.h>

typedef NS_ENUM(NSInteger, alertViewTag) {
    alertViewTagNameFile = 0,
    alertViewTagSaveFile
};

@interface Utilities : NSObject

+ (void)clearKeychainAndUserDefaults;
+ (id)getFileSize:(id)value;
+ (NSString*)getCurrentTimeStampDateString:(NSDate*) date;
+ (void)logoutUser:(AWSCognitoIdentityUser *)user;
+ (NSString*)errorStringForBayunError:(BayunError)bayunError;

/// Prefer BayunErrorCode / known LMS phrases over raw SDK "Registration failed: (code: N)".
+ (BayunError)bayunErrorFromNSError:(NSError * _Nullable)error fallback:(BayunError)fallback;
+ (NSString *)userFacingMessageForNSError:(NSError * _Nullable)error
                        fallbackBayunError:(BayunError)fallback;

@end
