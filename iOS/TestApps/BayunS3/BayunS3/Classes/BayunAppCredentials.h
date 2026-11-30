//
//  BayunAppCredentials.h
//  BayunS3 — pre-login App Id / App Secret overrides (WebRTC settings parity).
//

#import <Foundation/Foundation.h>
#import <UIKit/UIKit.h>

NS_ASSUME_NONNULL_BEGIN

extern NSString *const kBayunOverrideAppIdKey;
extern NSString *const kBayunOverrideAppSecretKey;

@interface BayunAppCredentials : NSObject

+ (NSString *)defaultAppId;
+ (NSString *)defaultAppSecret;
+ (NSString *)resolvedAppId;
+ (NSString *)resolvedAppSecret;

+ (void)saveOverrideAppId:(NSString *)appId appSecret:(NSString *)appSecret;
+ (void)resetToDefaults;

/// Re-run BayunSDK initialize + SecureAuthentication with resolved credentials.
+ (void)reinitializeBayunSDK;

/// Gear / settings UI on login and register screens.
+ (void)presentSettingsFromViewController:(UIViewController *)presenter;

/// Top-trailing floating gear (Android ImageButton parity). Use when the nav bar is hidden.
+ (void)installFloatingSettingsButtonOnViewController:(UIViewController *)viewController
                                    accessibilityId:(NSString *)accessibilityId
                                             target:(id)target
                                             action:(SEL)action;

/// Space below the floating gear so the login/register card does not sit under it.
+ (CGFloat)floatingSettingsButtonClearance;

@end

NS_ASSUME_NONNULL_END
