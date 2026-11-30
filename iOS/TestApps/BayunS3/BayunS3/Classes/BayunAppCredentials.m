//
//  BayunAppCredentials.m
//  BayunS3
//

#import "BayunAppCredentials.h"
#import "Constants.h"
#import "SecureAuthentication.h"
#import <BayunSDK/BayunSDK.h>

NSString *const kBayunOverrideAppIdKey = @"bayun_app_id";
NSString *const kBayunOverrideAppSecretKey = @"bayun_app_secret";

@implementation BayunAppCredentials

+ (NSString *)defaultAppId {
    return kBayunAppId;
}

+ (NSString *)defaultAppSecret {
    return kBayunAppSecret;
}

+ (NSString *)resolvedAppId {
    // Prefer values saved from the login/register App Id gear; else bundled default.
    NSString *override = [[NSUserDefaults standardUserDefaults] stringForKey:kBayunOverrideAppIdKey];
    if (override.length > 0) {
        return override;
    }
    return [self defaultAppId];
}

+ (NSString *)resolvedAppSecret {
    NSString *override = [[NSUserDefaults standardUserDefaults] stringForKey:kBayunOverrideAppSecretKey];
    if (override.length > 0) {
        return override;
    }
    return [self defaultAppSecret];
}

+ (void)saveOverrideAppId:(NSString *)appId appSecret:(NSString *)appSecret {
    NSUserDefaults *defaults = [NSUserDefaults standardUserDefaults];
    [defaults setObject:appId ?: @"" forKey:kBayunOverrideAppIdKey];
    [defaults setObject:appSecret ?: @"" forKey:kBayunOverrideAppSecretKey];
    [defaults synchronize];
}

+ (void)resetToDefaults {
    NSUserDefaults *defaults = [NSUserDefaults standardUserDefaults];
    [defaults removeObjectForKey:kBayunOverrideAppIdKey];
    [defaults removeObjectForKey:kBayunOverrideAppSecretKey];
    [defaults synchronize];
}

+ (void)reinitializeBayunSDK {
    NSString *appId = [self resolvedAppId];
    NSString *appSecret = [self resolvedAppSecret];
    [SecureAuthentication sharedInstance].appId = appId;
    [SecureAuthentication sharedInstance].appSecret = appSecret;
    [BayunSDK initializeWithAppId:appId
                        appSecret:appSecret
                          baseURL:kBayunBaseURL
             bayunServerPublicKey:kBayunServerKey
                       completion:^(BayunSDK *sdk) {
        NSLog(@"[BayunAppCredentials] Bayun SDK re-initialized with appId prefix=%@",
              appId.length > 8 ? [appId substringToIndex:8] : appId);
    }];
}

+ (CGFloat)floatingSettingsButtonClearance {
    // Android: 8dp margin + 48dp button + gap before the card.
    return 64.0;
}

+ (void)installFloatingSettingsButtonOnViewController:(UIViewController *)viewController
                                    accessibilityId:(NSString *)accessibilityId
                                             target:(id)target
                                             action:(SEL)action {
    if (!viewController.view || !target || !action) {
        return;
    }
    static const NSInteger kBayunAppSettingsButtonTag = 880011;
    UIView *existing = [viewController.view viewWithTag:kBayunAppSettingsButtonTag];
    if (existing) {
        [viewController.view bringSubviewToFront:existing];
        return;
    }

    UIColor *cogTint = [UIColor colorWithRed:0x66 / 255.0 green:0x70 / 255.0 blue:0x85 / 255.0 alpha:1.0];
    UIImage *cog = nil;
    if (@available(iOS 13.0, *)) {
        UIImageSymbolConfiguration *cfg =
            [UIImageSymbolConfiguration configurationWithPointSize:20 weight:UIImageSymbolWeightRegular];
        cog = [UIImage systemImageNamed:@"gearshape" withConfiguration:cfg];
    }
    if (!cog) {
        cog = [[UIImage imageNamed:@"settings_cog"] imageWithRenderingMode:UIImageRenderingModeAlwaysTemplate];
    }

    UIButton *btn = [UIButton buttonWithType:UIButtonTypeSystem];
    btn.tag = kBayunAppSettingsButtonTag;
    btn.translatesAutoresizingMaskIntoConstraints = NO;
    if (@available(iOS 15.0, *)) {
        btn.configuration = nil;
    }
    [btn setImage:cog forState:UIControlStateNormal];
    btn.tintColor = cogTint;
    btn.contentEdgeInsets = UIEdgeInsetsMake(10, 10, 10, 10);
    btn.imageView.contentMode = UIViewContentModeScaleAspectFit;
    btn.accessibilityIdentifier = accessibilityId.length ? accessibilityId : @"bayun_app_settings";
    btn.accessibilityLabel = @"Bayun App Credentials";
    [btn addTarget:target action:action forControlEvents:UIControlEventTouchUpInside];
    [viewController.view addSubview:btn];
    UILayoutGuide *safe = viewController.view.safeAreaLayoutGuide;
    [NSLayoutConstraint activateConstraints:@[
        [btn.topAnchor constraintEqualToAnchor:safe.topAnchor constant:8],
        [btn.trailingAnchor constraintEqualToAnchor:safe.trailingAnchor constant:-8],
        [btn.widthAnchor constraintEqualToConstant:48],
        [btn.heightAnchor constraintEqualToConstant:48],
    ]];
    [viewController.view bringSubviewToFront:btn];
}

+ (void)presentSettingsFromViewController:(UIViewController *)presenter {
    if (!presenter) {
        return;
    }
    UIAlertController *alert =
        [UIAlertController alertControllerWithTitle:@"Bayun App Credentials"
                                            message:@"Used before login/register. Changing App Id requires matching App Secret."
                                     preferredStyle:UIAlertControllerStyleAlert];
    [alert addTextFieldWithConfigurationHandler:^(UITextField *textField) {
        textField.placeholder = @"App Id";
        textField.autocapitalizationType = UITextAutocapitalizationTypeNone;
        textField.autocorrectionType = UITextAutocorrectionTypeNo;
        textField.clearButtonMode = UITextFieldViewModeWhileEditing;
        textField.accessibilityIdentifier = @"bayun_settings_app_id";
        textField.text = [self resolvedAppId];
    }];
    [alert addTextFieldWithConfigurationHandler:^(UITextField *textField) {
        textField.placeholder = @"App Secret";
        textField.autocapitalizationType = UITextAutocapitalizationTypeNone;
        textField.autocorrectionType = UITextAutocorrectionTypeNo;
        textField.clearButtonMode = UITextFieldViewModeWhileEditing;
        textField.accessibilityIdentifier = @"bayun_settings_app_secret";
        textField.text = [self resolvedAppSecret];
    }];
    UIAlertAction *save = [UIAlertAction actionWithTitle:@"Save" style:UIAlertActionStyleDefault handler:^(UIAlertAction *action) {
        NSString *appId = [alert.textFields[0].text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
        NSString *appSecret = [alert.textFields[1].text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
        if (appId.length == 0 || appSecret.length == 0) {
            UIAlertController *err =
                [UIAlertController alertControllerWithTitle:@"Missing values"
                                                    message:@"Both App Id and App Secret are required."
                                             preferredStyle:UIAlertControllerStyleAlert];
            [err addAction:[UIAlertAction actionWithTitle:@"OK" style:UIAlertActionStyleDefault handler:nil]];
            [presenter presentViewController:err animated:YES completion:nil];
            return;
        }
        [self saveOverrideAppId:appId appSecret:appSecret];
        [self reinitializeBayunSDK];
    }];
    UIAlertAction *reset = [UIAlertAction actionWithTitle:@"Reset defaults" style:UIAlertActionStyleDestructive handler:^(UIAlertAction *action) {
        [self resetToDefaults];
        [self reinitializeBayunSDK];
    }];
    UIAlertAction *cancel = [UIAlertAction actionWithTitle:@"Cancel" style:UIAlertActionStyleCancel handler:nil];
    [alert addAction:save];
    [alert addAction:reset];
    [alert addAction:cancel];
    alert.view.accessibilityIdentifier = @"bayun_app_credentials_settings";
    [presenter presentViewController:alert animated:YES completion:nil];
}

@end
