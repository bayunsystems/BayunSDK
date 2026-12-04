//
//  AppDelegate.m
//  BayunS3
//
//  Created by Preeti Gaur on 27/06/16.
//  Copyright © 2016 Bayun Systems, Inc. All rights reserved.
//

#import "AppDelegate.h"
#import "ListFilesViewController.h"
#import "BayunMeetShellViewController.h"
#import <Reachability/Reachability.h>
#import "AWSS3/AWSS3TransferUtility.h"
#import <AWSCore/AWSCore.h>
#import "AWSCognitoIdentityUserPool.h"
#import "SecureAuthentication.h"
#import <BayunSDK/BayunSDK.h>
#import <BayunSDK/BayunSessionCoordinator.h>
#import <BayunSDK/BayunSdkPrefs.h>
#import "Constants.h"
#import "BayunAppCredentials.h"
#import "BayunAccountRegistry.h"

@interface AppDelegate ()

@property (strong,nonatomic) NSMutableDictionary *mutableDictionary;
@property (strong, nonatomic) NSMutableArray *array;

@end

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {
    [AWSDDLog sharedInstance].logLevel = AWSDDLogLevelVerbose;
    
    // Override point for customization after application launch.
    
  [[UINavigationBar appearance] setTintColor:[UIColor whiteColor]];
  [[UIApplication sharedApplication] setStatusBarStyle:UIStatusBarStyleLightContent];
  [[UINavigationBar appearance] setBarTintColor:[UIColor colorWithRed:3/255.0f green:97/255.0f blue:134/255.0f alpha:1.0]];

  if (@available(iOS 15.0, *)) {
    UINavigationBarAppearance *navBarAppearance = [[UINavigationBarAppearance alloc] init];
    [navBarAppearance configureWithOpaqueBackground];
    navBarAppearance.backgroundColor = [UIColor colorWithRed:3/255.0f green:97/255.0f blue:134/255.0f alpha:1.0];
    [UINavigationBar appearance].standardAppearance = navBarAppearance;
    [UINavigationBar appearance].scrollEdgeAppearance = [UINavigationBar appearance].standardAppearance;
  }
        
    
    Reachability *networkReachability = [Reachability reachabilityForInternetConnection];
    [[NSNotificationCenter defaultCenter] addObserver:self
                                             selector:@selector(reachabilityDidChange:)
                                                 name:kReachabilityChangedNotification
                                               object:nil];
    [networkReachability startNotifier];
    self.isNetworkReachable = networkReachability.currentReachabilityStatus;
    
    [SVProgressHUD setDefaultStyle:SVProgressHUDStyleDark];
    
    //create a pool
    AWSServiceConfiguration *serviceConfiguration = [[AWSServiceConfiguration alloc] initWithRegion:CognitoIdentityUserPoolRegion
                                                                                credentialsProvider:nil];
    
    AWSCognitoIdentityUserPoolConfiguration *configuration = [[AWSCognitoIdentityUserPoolConfiguration alloc] initWithClientId:CognitoIdentityUserPoolAppClientId  clientSecret:CognitoIdentityUserPoolAppClientSecret poolId:CognitoIdentityUserPoolId];
    
    [AWSCognitoIdentityUserPool registerCognitoIdentityUserPoolWithConfiguration:serviceConfiguration
                                                           userPoolConfiguration:configuration forKey:@"UserPool"];
    
    AWSCognitoIdentityUserPool *pool = [AWSCognitoIdentityUserPool CognitoIdentityUserPoolForKey:@"UserPool"];
    pool.delegate = self;
    
    //Configure AWSServiceManager defaultServiceConfiguration
    AWSCognitoCredentialsProvider *credentialsProvider = [[AWSCognitoCredentialsProvider alloc]
                                                          initWithRegionType:CognitoIdentityUserPoolRegion
                                                          identityPoolId:CognitoIdentityPoolId];
    
    AWSServiceConfiguration *awsServiceConfiguration = [[AWSServiceConfiguration alloc] initWithRegion:CognitoIdentityUserPoolRegion credentialsProvider:credentialsProvider];
    
    [AWSServiceManager defaultServiceManager].defaultServiceConfiguration = awsServiceConfiguration;

    AWSS3TransferUtilityConfiguration *tuConfig = [AWSS3TransferUtilityConfiguration new];
    tuConfig.timeoutIntervalForResource = 200;
  
    [AWSS3TransferUtility registerS3TransferUtilityWithConfiguration:awsServiceConfiguration transferUtilityConfiguration:tuConfig forKey:@"UserPool"];

    [SecureAuthentication sharedInstance].companyName = kDefaultOrgName;
    NSString *resolvedAppId = [BayunAppCredentials resolvedAppId];
    NSString *resolvedAppSecret = [BayunAppCredentials resolvedAppSecret];
    [SecureAuthentication sharedInstance].appId = resolvedAppId;
    [SecureAuthentication sharedInstance].appSecret = resolvedAppSecret;
  
    // Initialize new Bayun SDK (honors pre-login App Id / Secret overrides).
    // Wall time for website "SDK load" claims: call start → completion (local; excludes login).
    CFAbsoluteTime bayunInitStart = CFAbsoluteTimeGetCurrent();
    [BayunSDK initializeWithAppId:resolvedAppId
                         appSecret:resolvedAppSecret
                           baseURL:kBayunBaseURL
              bayunServerPublicKey:kBayunServerKey
                        completion:^(BayunSDK *sdk) {
        double initializeMs = (CFAbsoluteTimeGetCurrent() - bayunInitStart) * 1000.0;
        NSLog(@"[BayunSDKLatency] initialize_ms=%.2f (local getInstance; excludes auth)", initializeMs);
        NSLog(@"Bayun SDK initialized successfully initialize_ms=%.2f", initializeMs);
        
        // Restore sessionId if user is already logged in (both flags required — avoids stale "logged in" after logout if one key was missed).
        BOOL markedLoggedIn = [[NSUserDefaults standardUserDefaults] boolForKey:kIsUserLoggedIn];
        NSString *savedSessionId = [[BayunSdkPrefs shared] stringForKey:@"BayunSessionId"];
        BOOL keepSignedIn = [[NSUserDefaults standardUserDefaults] objectForKey:kBayunKeepMeSignedIn] == nil
            ? YES
            : [[NSUserDefaults standardUserDefaults] boolForKey:kBayunKeepMeSignedIn];
        if (!keepSignedIn) {
            if (savedSessionId.length > 0) {
                [[BayunSdkPrefs shared] removeObjectForKey:@"BayunSessionId"];
                [[BayunSdkPrefs shared] synchronize];
            }
            if (markedLoggedIn) {
                NSLog(@"[AppDelegate] Clearing kIsUserLoggedIn: keep-me-signed-in is off");
                [[NSUserDefaults standardUserDefaults] setBool:NO forKey:kIsUserLoggedIn];
                [[NSUserDefaults standardUserDefaults] synchronize];
            }
            markedLoggedIn = NO;
            savedSessionId = nil;
        }
        if (markedLoggedIn && savedSessionId.length == 0) {
            NSLog(@"[AppDelegate] Clearing kIsUserLoggedIn: marked logged in but no BayunSessionId");
            [[NSUserDefaults standardUserDefaults] setBool:NO forKey:kIsUserLoggedIn];
            [[NSUserDefaults standardUserDefaults] synchronize];
        } else if (markedLoggedIn && savedSessionId.length > 0) {
            [BayunAccountRegistry migrateLegacySingleSessionIfNeeded];
            NSString *active = [BayunAccountRegistry activeSessionId];
            if (active.length > 0) {
                savedSessionId = active;
            }
            [[BayunSDK sharedInstance] setSessionId:savedSessionId];
            NSLog(@"[AppDelegate] Restored sessionId from BayunSdkPrefs: %@", savedSessionId);
            // Prefer org name/member id from SDK (actual login org); fall back to legacy company keys.
            NSString *orgName = [[BayunSDK sharedInstance] getValueFromStorage:@"orgName" sessionId:savedSessionId];
            if (!orgName.length) orgName = [[BayunSDK sharedInstance] getValueFromStorage:@"companyName" sessionId:savedSessionId];
            if (!orgName.length) orgName = [[BayunSDK sharedInstance] getValueFromStorage:@"CompanyName" sessionId:savedSessionId];
            if (orgName.length) {
                [[BayunSdkPrefs shared] setObject:orgName forKey:@"orgName"];
                [[BayunSdkPrefs shared] setObject:orgName forKey:@"ORG_NAME"];
                [[BayunSdkPrefs shared] setObject:orgName forKey:@"companyName"];
                [[BayunSdkPrefs shared] synchronize];
                NSLog(@"[AppDelegate] Restored orgName from SDK for Admin: %@", orgName);
            }
            NSString *orgMemberId = [[BayunSDK sharedInstance] getValueFromStorage:@"orgMemberId" sessionId:savedSessionId];
            // Legacy company→org dual-write fallback only.
            if (!orgMemberId.length) orgMemberId = [[BayunSDK sharedInstance] getValueFromStorage:@"companyEmployeeId" sessionId:savedSessionId];
            if (!orgMemberId.length) {
                NSString *existing = [[BayunSdkPrefs shared] stringForKey:@"orgMemberId"];
                if (existing.length && [existing rangeOfCharacterFromSet:[NSCharacterSet letterCharacterSet]].location != NSNotFound
                    && [existing rangeOfString:@"#"].location == NSNotFound) {
                    orgMemberId = existing;
                }
            }
            if (orgMemberId.length > 0
                && [orgMemberId rangeOfString:@"#"].location == NSNotFound
                && [orgMemberId rangeOfCharacterFromSet:[NSCharacterSet letterCharacterSet]].location != NSNotFound) {
                [[BayunSdkPrefs shared] setObject:orgMemberId forKey:@"orgMemberId"];
                [[BayunSdkPrefs shared] setObject:orgMemberId forKey:@"ORG_MEMBER_ID"];
                [[BayunSdkPrefs shared] setObject:orgMemberId forKey:@"companyEmployeeId"]; // legacy dual-write
                [[BayunSdkPrefs shared] synchronize];
            }
            [BayunSessionCoordinator prepareForAdminPortal];
        }
    }];
  
  if (![[NSUserDefaults standardUserDefaults] boolForKey:kIsUserLoggedIn]) {
    [self startPasswordAuthentication];
  } else {
    // Storyboard initial root is bare ListFiles (Admin/More, no bottom bar).
    // Logged-in launches must use Meet shell like Android ListFileActivity.
    [BayunMeetShellViewController installAsRootInWindow:self.window];
  }
    return YES;
}

- (void)startAddAccountAuthentication {
    UIStoryboard *storyboard = [UIStoryboard storyboardWithName:@"Main" bundle:nil];
    UINavigationController *nav = [storyboard instantiateViewControllerWithIdentifier:@"signinController"];
    SignInViewController *signIn = nav.viewControllers.firstObject;
    signIn.addingAccountMode = YES;
    nav.modalPresentationStyle = UIModalPresentationFullScreen;
    UIViewController *root = self.window.rootViewController;
    while (root.presentedViewController) {
        root = root.presentedViewController;
    }
    UIBarButtonItem *cancel = [[UIBarButtonItem alloc] initWithBarButtonSystemItem:UIBarButtonSystemItemCancel
                                                                            target:self
                                                                            action:@selector(dismissAddAccount)];
    signIn.navigationItem.leftBarButtonItem = cancel;
    [root presentViewController:nav animated:YES completion:nil];
}

- (void)dismissAddAccount {
    UIViewController *root = self.window.rootViewController;
    while (root.presentedViewController) {
        root = root.presentedViewController;
    }
    [root dismissViewControllerAnimated:YES completion:nil];
}

//set up password authentication ui to retrieve username and password from the user
-(id<AWSCognitoIdentityPasswordAuthentication>) startPasswordAuthentication {
  NSLog(@"startPasswordAuthentication");
    UIStoryboard *storyboard = [UIStoryboard storyboardWithName:@"Main" bundle:nil];
    
    if(!self.navigationController){
        self.navigationController = [storyboard instantiateViewControllerWithIdentifier:@"signinController"];
    }
    
    if(!self.signInViewController){
        self.signInViewController = self.navigationController.viewControllers[0];
    }
    
    dispatch_async(dispatch_get_main_queue(), ^{
        [SVProgressHUD dismiss];
        [self.signInViewController resetAuthUIAfterLogout];
        //rewind to login screen
        [self.navigationController popToRootViewControllerAnimated:NO];

        // Prefer replacing Meet shell as root so Files preload / HUD cannot keep running under login.
        if (self.window && self.window.rootViewController != self.navigationController) {
            UIViewController *presented = self.window.rootViewController.presentedViewController;
            if (presented) {
                [self.window.rootViewController dismissViewControllerAnimated:NO completion:nil];
            }
            self.window.rootViewController = self.navigationController;
            [self.window makeKeyAndVisible];
            return;
        }

        //display login screen if it isn't already visible
        if(!(self.navigationController.isViewLoaded && self.navigationController.view.window))
        {
          self.navigationController.modalPresentationStyle = UIModalPresentationFullScreen;
          UIViewController *root = self.window.rootViewController;
          // If Meet shell is root (or already presenting), present Sign In on the top-most VC.
          while (root.presentedViewController) {
            root = root.presentedViewController;
          }
          if (root == self.navigationController) {
            return;
          }
          [root presentViewController:self.navigationController animated:YES completion:nil];
        }
    });
    return self.signInViewController;
}

- (void)applicationWillResignActive:(UIApplication *)application {
    // Sent when the application is about to move from active to inactive state. This can occur for certain types of temporary interruptions (such as an incoming phone call or SMS message) or when the user quits the application and it begins the transition to the background state.
    // Use this method to pause ongoing tasks, disable timers, and throttle down OpenGL ES frame rates. Games should use this method to pause the game.
}

- (void)applicationDidEnterBackground:(UIApplication *)application {
    // Use this method to release shared resources, save user data, invalidate timers, and store enough application state information to restore your application to its current state in case it is terminated later.
    // If your application supports background execution, this method is called instead of applicationWillTerminate: when the user quits.
}

- (void)applicationWillEnterForeground:(UIApplication *)application {
    // Called as part of the transition from the background to the inactive state; here you can undo many of the changes made on entering the background.
}

- (void)applicationDidBecomeActive:(UIApplication *)application {
    // If launch installed shell before window existed, or storyboard still shows bare ListFiles.
    if ([[NSUserDefaults standardUserDefaults] boolForKey:kIsUserLoggedIn]
        && self.window
        && ![self.window.rootViewController isKindOfClass:[BayunMeetShellViewController class]]) {
        [BayunMeetShellViewController installAsRootInWindow:self.window];
    }
}

- (void)applicationWillTerminate:(UIApplication *)application {
    // Called when the application is about to terminate. Save data if appropriate. See also applicationDidEnterBackground:.
    // Saves changes in the application's managed object context before the application terminates.
}


#pragma mark - Network Reachability Delegate

/*
 * @desc - Gets called as soon as network switches.
 * @param - notification object which caused this method to be called
 */
- (void)reachabilityDidChange:(NSNotification *)notification {
    Reachability *reachability = (Reachability *)[notification object];
    if ([reachability isReachable]) {
        self.isNetworkReachable = YES;
    } else {
        self.isNetworkReachable = NO;
    }
}

@end
