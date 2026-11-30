//
// Copyright 2014-2016 Amazon.com,
// Inc. or its affiliates. All Rights Reserved.
//

#import <UIKit/UIKit.h>
#import "AWSCognitoIdentityProvider.h"

@interface SignInViewController : UIViewController

@property (nonatomic, strong) NSString *usernameText;

/// YES when opened from Accounts → Add account (Keep me signed in required; dismiss back to shell on success/cancel).
@property (nonatomic, assign) BOOL addingAccountMode;

/// Clears the “Signing in…” overlay left from a prior login (Sign In VC is reused after logout).
- (void)resetAuthUIAfterLogout;

@end
