//
//  BayunAccountRegistry.m
//  BayunS3
//

#import "BayunAccountRegistry.h"
#import "Constants.h"
#import <BayunSDK/BayunSDK.h>
#import <BayunSDK/BayunSdkPrefs.h>
#import <BayunSDK/BayunSessionCoordinator.h>

NSString *const kBayunActiveAccountDidChangeNotification = @"BayunActiveAccountDidChangeNotification";
NSString *const kBayunAccountSessionIdKey = @"sessionId";
NSString *const kBayunAccountOrgNameKey = @"orgName";
NSString *const kBayunAccountOrgMemberIdKey = @"orgMemberId";
NSString *const kBayunAccountLabelKey = @"label";

static NSString *const kRegistryAccountsKey = @"BayunSignedInAccounts";
static NSString *const kRegistryActiveKey = @"BayunActiveAccountSessionId";

@implementation BayunAccountRegistry

+ (NSUInteger)maxAccounts {
    return 5;
}

+ (NSMutableArray<NSDictionary *> *)mutableAccountsFromPrefs {
    id raw = [[BayunSdkPrefs shared] objectForKey:kRegistryAccountsKey];
    if (![raw isKindOfClass:[NSArray class]]) {
        return [NSMutableArray array];
    }
    NSMutableArray *out = [NSMutableArray array];
    for (id row in (NSArray *)raw) {
        if ([row isKindOfClass:[NSDictionary class]] &&
            [[row objectForKey:kBayunAccountSessionIdKey] isKindOfClass:[NSString class]] &&
            [(NSString *)[row objectForKey:kBayunAccountSessionIdKey] length] > 0) {
            [out addObject:row];
        }
    }
    return out;
}

+ (void)saveAccounts:(NSArray<NSDictionary *> *)accounts activeSessionId:(nullable NSString *)activeSessionId {
    [[BayunSdkPrefs shared] setObject:accounts forKey:kRegistryAccountsKey];
    if (activeSessionId.length > 0) {
        [[BayunSdkPrefs shared] setObject:activeSessionId forKey:kRegistryActiveKey];
        [[BayunSdkPrefs shared] setObject:activeSessionId forKey:@"BayunSessionId"];
    } else {
        [[BayunSdkPrefs shared] removeObjectForKey:kRegistryActiveKey];
    }
    [[BayunSdkPrefs shared] synchronize];
}

+ (NSArray<NSDictionary *> *)accounts {
    return [[self mutableAccountsFromPrefs] copy];
}

+ (NSString *)activeSessionId {
    NSString *active = [[BayunSdkPrefs shared] stringForKey:kRegistryActiveKey];
    if (active.length > 0) {
        return active;
    }
    return [[BayunSdkPrefs shared] stringForKey:@"BayunSessionId"];
}

+ (NSString *)labelForOrgName:(NSString *)orgName orgMemberId:(NSString *)orgMemberId sessionId:(NSString *)sessionId {
    if (orgMemberId.length > 0) {
        return orgMemberId;
    }
    if (orgName.length > 0) {
        return orgName;
    }
    if (sessionId.length >= 8) {
        return [sessionId substringToIndex:8];
    }
    return sessionId ?: @"Account";
}

+ (void)applyActiveAccountPrefsFromSessionId:(NSString *)sessionId {
    if (sessionId.length == 0) {
        return;
    }
    [[BayunSDK sharedInstance] setSessionId:sessionId];
    [[BayunSdkPrefs shared] setObject:sessionId forKey:@"BayunSessionId"];
    [[BayunSdkPrefs shared] setObject:sessionId forKey:kRegistryActiveKey];

    NSString *orgName = [[BayunSDK sharedInstance] getValueFromStorage:@"orgName" sessionId:sessionId];
    if (!orgName.length) {
        orgName = [[BayunSDK sharedInstance] getValueFromStorage:@"companyName" sessionId:sessionId];
    }
    NSString *orgMemberId = [[BayunSDK sharedInstance] getValueFromStorage:@"orgMemberId" sessionId:sessionId];
    if (!orgMemberId.length) {
        orgMemberId = [[BayunSDK sharedInstance] getValueFromStorage:@"companyEmployeeId" sessionId:sessionId];
    }
    if (orgName.length) {
        [[NSUserDefaults standardUserDefaults] setValue:orgName forKey:kOrg];
        [[NSUserDefaults standardUserDefaults] setValue:orgName forKey:kCompany];
        [[BayunSdkPrefs shared] setObject:orgName forKey:@"orgName"];
        [[BayunSdkPrefs shared] setObject:orgName forKey:@"ORG_NAME"];
        [[BayunSdkPrefs shared] setObject:orgName forKey:@"companyName"];
    }
    if (orgMemberId.length) {
        [[BayunSdkPrefs shared] setObject:orgMemberId forKey:@"orgMemberId"];
        [[BayunSdkPrefs shared] setObject:orgMemberId forKey:@"ORG_MEMBER_ID"];
        [[BayunSdkPrefs shared] setObject:orgMemberId forKey:@"companyEmployeeId"];
    }
    [[BayunSdkPrefs shared] synchronize];
    [[NSUserDefaults standardUserDefaults] synchronize];
    [BayunSessionCoordinator prepareForAdminPortal];
}

+ (void)migrateLegacySingleSessionIfNeeded {
    NSMutableArray *accounts = [self mutableAccountsFromPrefs];
    if (accounts.count > 0) {
        return;
    }
    NSString *sid = [[BayunSdkPrefs shared] stringForKey:@"BayunSessionId"];
    if (sid.length == 0) {
        return;
    }
    BOOL keep = [[NSUserDefaults standardUserDefaults] objectForKey:kBayunKeepMeSignedIn] == nil
        ? YES
        : [[NSUserDefaults standardUserDefaults] boolForKey:kBayunKeepMeSignedIn];
    if (!keep) {
        return;
    }
    NSString *orgName = [[BayunSdkPrefs shared] stringForKey:@"orgName"];
    NSString *orgMemberId = [[BayunSdkPrefs shared] stringForKey:@"orgMemberId"];
    if (!orgName.length) {
        orgName = [[BayunSDK sharedInstance] getValueFromStorage:@"orgName" sessionId:sid];
    }
    if (!orgMemberId.length) {
        orgMemberId = [[BayunSDK sharedInstance] getValueFromStorage:@"orgMemberId" sessionId:sid];
    }
    NSDictionary *row = @{
        kBayunAccountSessionIdKey: sid,
        kBayunAccountOrgNameKey: orgName ?: @"",
        kBayunAccountOrgMemberIdKey: orgMemberId ?: @"",
        kBayunAccountLabelKey: [self labelForOrgName:orgName orgMemberId:orgMemberId sessionId:sid],
    };
    [self saveAccounts:@[row] activeSessionId:sid];
}

+ (void)upsertAccountWithSessionId:(NSString *)sessionId
                           orgName:(NSString *)orgName
                       orgMemberId:(NSString *)orgMemberId
                      staySignedIn:(BOOL)staySignedIn {
    if (sessionId.length == 0 || !staySignedIn) {
        // Temporary session: do not enter the multi-account list (web parity).
        if (sessionId.length > 0) {
            [[BayunSDK sharedInstance] setSessionId:sessionId];
        }
        return;
    }

    [self migrateLegacySingleSessionIfNeeded];

    NSString *resolvedOrg = orgName;
    NSString *resolvedMember = orgMemberId;
    if (!resolvedOrg.length) {
        resolvedOrg = [[BayunSDK sharedInstance] getValueFromStorage:@"orgName" sessionId:sessionId];
    }
    if (!resolvedMember.length) {
        resolvedMember = [[BayunSDK sharedInstance] getValueFromStorage:@"orgMemberId" sessionId:sessionId];
    }

    NSMutableArray *accounts = [self mutableAccountsFromPrefs];
    // Same identity → retire older session(s).
    if (resolvedOrg.length > 0 && resolvedMember.length > 0) {
        NSMutableArray *kept = [NSMutableArray array];
        for (NSDictionary *row in accounts) {
            NSString *o = [row[kBayunAccountOrgNameKey] description];
            NSString *m = [row[kBayunAccountOrgMemberIdKey] description];
            BOOL same = [o.lowercaseString isEqualToString:resolvedOrg.lowercaseString] &&
                        [m.lowercaseString isEqualToString:resolvedMember.lowercaseString];
            if (!same) {
                [kept addObject:row];
            }
        }
        accounts = kept;
    }
    // Drop duplicate sessionId.
    NSMutableArray *withoutSid = [NSMutableArray array];
    for (NSDictionary *row in accounts) {
        if (![row[kBayunAccountSessionIdKey] isEqualToString:sessionId]) {
            [withoutSid addObject:row];
        }
    }
    accounts = withoutSid;

    NSDictionary *row = @{
        kBayunAccountSessionIdKey: sessionId,
        kBayunAccountOrgNameKey: resolvedOrg ?: @"",
        kBayunAccountOrgMemberIdKey: resolvedMember ?: @"",
        kBayunAccountLabelKey: [self labelForOrgName:resolvedOrg orgMemberId:resolvedMember sessionId:sessionId],
    };
    [accounts insertObject:row atIndex:0];

    while (accounts.count > [self maxAccounts]) {
        [accounts removeLastObject];
    }

    [self saveAccounts:accounts activeSessionId:sessionId];
    [self applyActiveAccountPrefsFromSessionId:sessionId];
    [[NSUserDefaults standardUserDefaults] setBool:YES forKey:kIsUserLoggedIn];
    [[NSUserDefaults standardUserDefaults] synchronize];
    [[NSNotificationCenter defaultCenter] postNotificationName:kBayunActiveAccountDidChangeNotification object:nil];
}

+ (BOOL)switchToSessionId:(NSString *)sessionId {
    if (sessionId.length == 0) {
        return NO;
    }
    BOOL found = NO;
    NSMutableArray *accounts = [self mutableAccountsFromPrefs];
    NSDictionary *selected = nil;
    NSMutableArray *reordered = [NSMutableArray array];
    for (NSDictionary *row in accounts) {
        if ([row[kBayunAccountSessionIdKey] isEqualToString:sessionId]) {
            found = YES;
            selected = row;
        } else {
            [reordered addObject:row];
        }
    }
    if (!found || !selected) {
        return NO;
    }
    [reordered insertObject:selected atIndex:0];
    [self saveAccounts:reordered activeSessionId:sessionId];
    [self applyActiveAccountPrefsFromSessionId:sessionId];
    [[NSNotificationCenter defaultCenter] postNotificationName:kBayunActiveAccountDidChangeNotification object:nil];
    return YES;
}

+ (void)removeAccountWithSessionId:(NSString *)sessionId {
    if (sessionId.length == 0) {
        return;
    }
    NSMutableArray *accounts = [self mutableAccountsFromPrefs];
    NSMutableArray *kept = [NSMutableArray array];
    for (NSDictionary *row in accounts) {
        if (![row[kBayunAccountSessionIdKey] isEqualToString:sessionId]) {
            [kept addObject:row];
        }
    }
    NSString *active = [self activeSessionId];
    NSString *nextActive = nil;
    if ([active isEqualToString:sessionId]) {
        nextActive = kept.firstObject[kBayunAccountSessionIdKey];
    } else {
        nextActive = active;
    }
    [self saveAccounts:kept activeSessionId:nextActive];
    if (nextActive.length > 0) {
        [self applyActiveAccountPrefsFromSessionId:nextActive];
    }
    [[NSNotificationCenter defaultCenter] postNotificationName:kBayunActiveAccountDidChangeNotification object:nil];
}

+ (void)removeAllAccounts {
    [self saveAccounts:@[] activeSessionId:nil];
    [[BayunSdkPrefs shared] removeObjectForKey:@"BayunSessionId"];
    [[BayunSdkPrefs shared] synchronize];
    [[NSNotificationCenter defaultCenter] postNotificationName:kBayunActiveAccountDidChangeNotification object:nil];
}

+ (void)presentAccountSwitcherFrom:(UIViewController *)presenter
                     onAddAccount:(void (^)(void))onAddAccount
                      onLogoutAll:(void (^)(void))onLogoutAll
                   onDidSwitch:(void (^)(NSDictionary *account))onDidSwitch {
    [self migrateLegacySingleSessionIfNeeded];
    NSArray *accounts = [self accounts];
    NSString *active = [self activeSessionId];

    // Hidden while there is no persistent account (web: temporary sessions have no switcher).
    if (accounts.count == 0) {
        UIAlertController *empty = [UIAlertController alertControllerWithTitle:@"Accounts"
                                                                       message:@"Turn on “Keep Me Signed In” when you sign in to switch between accounts."
                                                                preferredStyle:UIAlertControllerStyleActionSheet];
        [empty addAction:[UIAlertAction actionWithTitle:@"OK" style:UIAlertActionStyleCancel handler:nil]];
        if (UI_USER_INTERFACE_IDIOM() == UIUserInterfaceIdiomPad) {
            empty.popoverPresentationController.sourceView = presenter.view;
            empty.popoverPresentationController.sourceRect = CGRectMake(CGRectGetMidX(presenter.view.bounds), 56, 1, 1);
        }
        [presenter presentViewController:empty animated:YES completion:nil];
        return;
    }

    UIAlertController *sheet = [UIAlertController alertControllerWithTitle:@"Accounts"
                                                                   message:nil
                                                            preferredStyle:UIAlertControllerStyleActionSheet];

    for (NSDictionary *row in accounts) {
        NSString *sid = row[kBayunAccountSessionIdKey];
        NSString *label = row[kBayunAccountLabelKey] ?: sid;
        NSString *org = row[kBayunAccountOrgNameKey];
        NSString *title = org.length > 0 ? [NSString stringWithFormat:@"%@ · %@", label, org] : label;
        if ([sid isEqualToString:active]) {
            title = [title stringByAppendingString:@" ✓"];
        }
        [sheet addAction:[UIAlertAction actionWithTitle:title
                                                  style:UIAlertActionStyleDefault
                                                handler:^(__unused UIAlertAction *action) {
            if ([sid isEqualToString:active]) {
                return;
            }
            if ([BayunAccountRegistry switchToSessionId:sid]) {
                if (onDidSwitch) {
                    onDidSwitch(row);
                }
            }
        }]];
    }

    BOOL atCapacity = accounts.count >= [self maxAccounts];
    NSString *addTitle = atCapacity
        ? [NSString stringWithFormat:@"Add account (max %lu)", (unsigned long)[self maxAccounts]]
        : @"Add account";
    UIAlertAction *add = [UIAlertAction actionWithTitle:addTitle
                                                  style:UIAlertActionStyleDefault
                                                handler:^(__unused UIAlertAction *action) {
        if (!atCapacity && onAddAccount) {
            onAddAccount();
        }
    }];
    add.enabled = !atCapacity;
    [sheet addAction:add];

    if (accounts.count > 1 && onLogoutAll) {
        [sheet addAction:[UIAlertAction actionWithTitle:@"Log out of all accounts"
                                                  style:UIAlertActionStyleDestructive
                                                handler:^(__unused UIAlertAction *action) {
            onLogoutAll();
        }]];
    }

    [sheet addAction:[UIAlertAction actionWithTitle:@"Cancel" style:UIAlertActionStyleCancel handler:nil]];

    if (UI_USER_INTERFACE_IDIOM() == UIUserInterfaceIdiomPad) {
        sheet.popoverPresentationController.sourceView = presenter.view;
        sheet.popoverPresentationController.sourceRect = CGRectMake(CGRectGetMaxX(presenter.view.bounds) - 44, 56, 1, 1);
    }
    [presenter presentViewController:sheet animated:YES completion:nil];
}

@end
