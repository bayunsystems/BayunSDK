//
//  BayunAccountRegistry.h
//  BayunS3
//
//  Host-side multi-account list (web AccountSwitcher parity).
//  Crypto bags stay in the SDK under each sessionId; this only tracks which
//  persistent accounts are signed in and which one is active in the UI.
//

#import <Foundation/Foundation.h>
#import <UIKit/UIKit.h>

NS_ASSUME_NONNULL_BEGIN

/// Posted after the active account changes (switch / add / logout).
extern NSString *const kBayunActiveAccountDidChangeNotification;

/// Dictionary keys for account rows.
extern NSString *const kBayunAccountSessionIdKey;
extern NSString *const kBayunAccountOrgNameKey;
extern NSString *const kBayunAccountOrgMemberIdKey;
extern NSString *const kBayunAccountLabelKey;

@interface BayunAccountRegistry : NSObject

/// Web MAX_ACCOUNTS = 5.
+ (NSUInteger)maxAccounts;

/// Persistent ("Keep me signed in") accounts, most-recently-active first.
+ (NSArray<NSDictionary *> *)accounts;

+ (nullable NSString *)activeSessionId;

/// Insert or refresh an account after a successful login. Re-login of the same
/// org+member retires the older session of that identity. Caps at maxAccounts.
+ (void)upsertAccountWithSessionId:(NSString *)sessionId
                           orgName:(nullable NSString *)orgName
                       orgMemberId:(nullable NSString *)orgMemberId
                      staySignedIn:(BOOL)staySignedIn;

/// Make sessionId the active UI/SDK account (setSessionId + Admin prefs).
/// Returns NO if the session is not in the registry.
+ (BOOL)switchToSessionId:(NSString *)sessionId;

/// Remove one account from the registry (does not call SDK logout).
+ (void)removeAccountWithSessionId:(NSString *)sessionId;

+ (void)removeAllAccounts;

/// Seed registry from a lone BayunSessionId left by older app builds.
+ (void)migrateLegacySingleSessionIfNeeded;

/// Present web-like Accounts sheet: switch, Add account, Log out of all.
+ (void)presentAccountSwitcherFrom:(UIViewController *)presenter
                     onAddAccount:(void (^)(void))onAddAccount
                      onLogoutAll:(void (^)(void))onLogoutAll
                   onDidSwitch:(nullable void (^)(NSDictionary *account))onDidSwitch;

@end

NS_ASSUME_NONNULL_END
