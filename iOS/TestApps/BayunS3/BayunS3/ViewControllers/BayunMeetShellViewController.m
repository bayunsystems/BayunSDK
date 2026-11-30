//
//  BayunMeetShellViewController.m
//  BayunS3
//  Matches Android bayun_meet_topbar + bayun_meet_bottom_nav (Meetings | Files | Admin).
//

#import "BayunMeetShellViewController.h"
#import "BayunMeetingsViewController.h"
#import "ListFilesViewController.h"
#import "BayunS3AuthFormChrome.h"
#import "BayunAccountRegistry.h"
#import "AppDelegate.h"
#import "Constants.h"
#import <BayunSDK/BayunSDK.h>
#import <BayunSDK/BayunSessionCoordinator.h>
#import <BayunSDK/BayunAdminViewController.h>
#import <BayunSDK/BayunSdkPrefs.h>
#import "SVProgressHUD.h"

typedef NS_ENUM(NSInteger, BayunMeetShellTab) {
    BayunMeetShellTabMeetings = 0,
    BayunMeetShellTabFiles = 1,
    BayunMeetShellTabAdmin = 2, // opens Admin portal; not a content tab
};

@interface BayunMeetShellViewController ()
@property (nonatomic, strong) ListFilesViewController *filesViewController;
@property (nonatomic, strong) BayunMeetingsViewController *meetingsViewController;
@property (nonatomic, strong) UIView *contentContainer;
@property (nonatomic, strong) UILabel *topbarTitleLabel;
@property (nonatomic, strong) UIControl *accountButton;
@property (nonatomic, strong) UILabel *avatarLabel;
@property (nonatomic, strong) NSArray<UIButton *> *tabButtons;
@property (nonatomic, strong) UIButton *adminNavButton;
@property (nonatomic, assign) BayunMeetShellTab selectedTab;
@property (nonatomic, weak) UIViewController *visibleChild;
@end

@implementation BayunMeetShellViewController

+ (instancetype)shellWithFilesViewController:(ListFilesViewController *)filesViewController {
    BayunMeetShellViewController *shell = [[BayunMeetShellViewController alloc] initWithNibName:nil bundle:nil];
    shell.filesViewController = filesViewController;
    return shell;
}

+ (void)installAsRootFromViewController:(UIViewController *)source {
    UIWindow *window = source.view.window;
    if (!window) {
        window = UIApplication.sharedApplication.keyWindow;
    }
    if (!window) {
        id<UIApplicationDelegate> del = UIApplication.sharedApplication.delegate;
        if ([del respondsToSelector:@selector(window)]) {
            window = [del window];
        }
    }
    [self installAsRootInWindow:window];
}

+ (void)installAsRootInWindow:(UIWindow *)window {
    if (!window) {
        NSLog(@"[BayunMeetShell] installAsRootInWindow: no window — cannot show bottom nav shell");
        return;
    }
    UIStoryboard *sb = [UIStoryboard storyboardWithName:@"Main" bundle:nil];
    ListFilesViewController *files = [sb instantiateViewControllerWithIdentifier:@"ListFilesViewController"];
    files.embeddedInMeetShell = YES;
    BayunMeetShellViewController *shell = [self shellWithFilesViewController:files];
    window.rootViewController = shell;
    [window makeKeyAndVisible];
}

- (void)viewDidLoad {
    [super viewDidLoad];
    [BayunS3AuthFormChrome applyPageBackgroundToView:self.view];

    self.meetingsViewController = [[BayunMeetingsViewController alloc] init];
    [[NSNotificationCenter defaultCenter] addObserver:self
                                             selector:@selector(newFileCreated)
                                                 name:kNewFileCreated
                                               object:nil];
    [[NSNotificationCenter defaultCenter] addObserver:self
                                             selector:@selector(activeAccountDidChange)
                                                 name:kBayunActiveAccountDidChangeNotification
                                               object:nil];
    [BayunAccountRegistry migrateLegacySingleSessionIfNeeded];

    UIView *topbar = [self buildTopBar];
    self.contentContainer = [[UIView alloc] init];
    self.contentContainer.translatesAutoresizingMaskIntoConstraints = NO;
    self.contentContainer.backgroundColor = UIColor.clearColor;

    UIView *bottomNav = [self buildBottomNav];

    [self.view addSubview:topbar];
    [self.view addSubview:self.contentContainer];
    [self.view addSubview:bottomNav];

    UILayoutGuide *safe = self.view.safeAreaLayoutGuide;
    [NSLayoutConstraint activateConstraints:@[
        [topbar.topAnchor constraintEqualToAnchor:safe.topAnchor],
        [topbar.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor],
        [topbar.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor],
        [topbar.heightAnchor constraintEqualToConstant:56],

        [bottomNav.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor],
        [bottomNav.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor],
        [bottomNav.bottomAnchor constraintEqualToAnchor:self.view.bottomAnchor],

        [self.contentContainer.topAnchor constraintEqualToAnchor:topbar.bottomAnchor],
        [self.contentContainer.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor],
        [self.contentContainer.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor],
        [self.contentContainer.bottomAnchor constraintEqualToAnchor:bottomNav.topAnchor],
    ]];

    [self showTab:BayunMeetShellTabMeetings];
    // Warm Files S3 list while user is on Meetings so the first Files open is faster.
    dispatch_async(dispatch_get_main_queue(), ^{
        [self.filesViewController preloadBucketInBackgroundIfNeeded];
    });
}

- (UIView *)buildTopBar {
    UIView *bar = [[UIView alloc] init];
    bar.translatesAutoresizingMaskIntoConstraints = NO;
    bar.backgroundColor = [[UIColor whiteColor] colorWithAlphaComponent:0.92];
    UIView *line = [[UIView alloc] init];
    line.translatesAutoresizingMaskIntoConstraints = NO;
    line.backgroundColor = [BayunS3AuthFormChrome lineColor];
    [bar addSubview:line];

    UIButton *menu = [UIButton buttonWithType:UIButtonTypeSystem];
    menu.translatesAutoresizingMaskIntoConstraints = NO;
    [menu setTitle:@"☰" forState:UIControlStateNormal];
    menu.titleLabel.font = [UIFont systemFontOfSize:22 weight:UIFontWeightRegular];
    [menu setTitleColor:[BayunS3AuthFormChrome inkColor] forState:UIControlStateNormal];
    [menu addTarget:self action:@selector(menuTapped) forControlEvents:UIControlEventTouchUpInside];
    menu.accessibilityIdentifier = @"bayun_meet_menu";
    menu.accessibilityLabel = @"Options menu";

    self.topbarTitleLabel = [[UILabel alloc] init];
    self.topbarTitleLabel.accessibilityIdentifier = @"bayun_meet_topbar_title";
    self.topbarTitleLabel.translatesAutoresizingMaskIntoConstraints = NO;
    self.topbarTitleLabel.font = [UIFont systemFontOfSize:17 weight:UIFontWeightBold];
    self.topbarTitleLabel.textColor = [BayunS3AuthFormChrome inkColor];
    self.topbarTitleLabel.text = @"Meetings";

    // Account chip (initials + chevron) so the control reads as a menu, not a static badge.
    self.accountButton = [[UIControl alloc] init];
    self.accountButton.translatesAutoresizingMaskIntoConstraints = NO;
    self.accountButton.backgroundColor = UIColor.whiteColor;
    self.accountButton.layer.cornerRadius = 18.0;
    self.accountButton.layer.borderWidth = 1.0;
    self.accountButton.layer.borderColor = [BayunS3AuthFormChrome lineColor].CGColor;
    self.accountButton.clipsToBounds = YES;
    self.accountButton.accessibilityIdentifier = @"bayun_meet_accounts";
    self.accountButton.accessibilityLabel = @"Accounts";
    self.accountButton.accessibilityHint = @"Switch account, add account, or log out of all";
    self.accountButton.accessibilityTraits = UIAccessibilityTraitButton;
    [self.accountButton addTarget:self
                           action:@selector(avatarTapped)
                 forControlEvents:UIControlEventTouchUpInside];

    self.avatarLabel = [[UILabel alloc] init];
    self.avatarLabel.translatesAutoresizingMaskIntoConstraints = NO;
    self.avatarLabel.text = [self userInitials];
    self.avatarLabel.font = [UIFont systemFontOfSize:11 weight:UIFontWeightHeavy];
    self.avatarLabel.textColor = [BayunS3AuthFormChrome brandTealDarkColor];
    self.avatarLabel.textAlignment = NSTextAlignmentCenter;
    self.avatarLabel.backgroundColor = [BayunS3AuthFormChrome avatarBackgroundColor];
    self.avatarLabel.layer.cornerRadius = 14;
    self.avatarLabel.clipsToBounds = YES;
    self.avatarLabel.isAccessibilityElement = NO;
    self.avatarLabel.userInteractionEnabled = NO;

    UIImageView *chevron = [[UIImageView alloc] initWithImage:[UIImage systemImageNamed:@"chevron.down"]];
    chevron.translatesAutoresizingMaskIntoConstraints = NO;
    chevron.tintColor = [BayunS3AuthFormChrome brandTealDarkColor];
    chevron.contentMode = UIViewContentModeScaleAspectFit;
    chevron.isAccessibilityElement = NO;

    [self.accountButton addSubview:self.avatarLabel];
    [self.accountButton addSubview:chevron];

    // Android top bar: ☰ + title + account chip only (no notification bell).
    [bar addSubview:menu];
    [bar addSubview:self.topbarTitleLabel];
    [bar addSubview:self.accountButton];

    [NSLayoutConstraint activateConstraints:@[
        [line.leadingAnchor constraintEqualToAnchor:bar.leadingAnchor],
        [line.trailingAnchor constraintEqualToAnchor:bar.trailingAnchor],
        [line.bottomAnchor constraintEqualToAnchor:bar.bottomAnchor],
        [line.heightAnchor constraintEqualToConstant:1],

        [menu.leadingAnchor constraintEqualToAnchor:bar.leadingAnchor constant:8],
        [menu.centerYAnchor constraintEqualToAnchor:bar.centerYAnchor],
        [menu.widthAnchor constraintEqualToConstant:40],
        [menu.heightAnchor constraintEqualToConstant:40],

        [self.topbarTitleLabel.leadingAnchor constraintEqualToAnchor:menu.trailingAnchor constant:4],
        [self.topbarTitleLabel.centerYAnchor constraintEqualToAnchor:bar.centerYAnchor],

        [self.accountButton.trailingAnchor constraintEqualToAnchor:bar.trailingAnchor constant:-12],
        [self.accountButton.centerYAnchor constraintEqualToAnchor:bar.centerYAnchor],
        [self.accountButton.heightAnchor constraintEqualToConstant:36],

        [self.avatarLabel.leadingAnchor constraintEqualToAnchor:self.accountButton.leadingAnchor
                                                      constant:4],
        [self.avatarLabel.centerYAnchor constraintEqualToAnchor:self.accountButton.centerYAnchor],
        [self.avatarLabel.widthAnchor constraintEqualToConstant:28],
        [self.avatarLabel.heightAnchor constraintEqualToConstant:28],

        [chevron.leadingAnchor constraintEqualToAnchor:self.avatarLabel.trailingAnchor constant:4],
        [chevron.trailingAnchor constraintEqualToAnchor:self.accountButton.trailingAnchor
                                               constant:-8],
        [chevron.centerYAnchor constraintEqualToAnchor:self.accountButton.centerYAnchor],
        [chevron.widthAnchor constraintEqualToConstant:12],
        [chevron.heightAnchor constraintEqualToConstant:12],
    ]];
    return bar;
}

- (UIView *)buildBottomNav {
    UIView *nav = [[UIView alloc] init];
    nav.translatesAutoresizingMaskIntoConstraints = NO;
    nav.backgroundColor = UIColor.whiteColor;
    UIView *line = [[UIView alloc] init];
    line.translatesAutoresizingMaskIntoConstraints = NO;
    line.backgroundColor = [BayunS3AuthFormChrome lineColor];
    [nav addSubview:line];

    UIStackView *stack = [[UIStackView alloc] init];
    stack.translatesAutoresizingMaskIntoConstraints = NO;
    stack.axis = UILayoutConstraintAxisHorizontal;
    stack.distribution = UIStackViewDistributionFillEqually;
    stack.spacing = 4;

    // Android order: Meetings | Files | Admin (Chats omitted until ready)
    NSArray *titles = @[@"Meetings", @"Files", @"Admin"];
    NSArray *icons = @[@"📹", @"📁", @"🛡"];
    // Stable ids for UITests — visible titles include emoji + newline so label @"Files"/@"Admin" never match.
    NSArray *a11yIds = @[@"bayun_meet_tab_meetings", @"bayun_meet_tab_files", @"BayunAdminButton"];
    NSMutableArray *buttons = [NSMutableArray array];
    for (NSUInteger i = 0; i < titles.count; i++) {
        UIButton *btn = [UIButton buttonWithType:UIButtonTypeSystem];
        btn.tag = (NSInteger)i;
        btn.titleLabel.numberOfLines = 2;
        btn.titleLabel.textAlignment = NSTextAlignmentCenter;
        NSString *title = [NSString stringWithFormat:@"%@\n%@", icons[i], titles[i]];
        [btn setTitle:title forState:UIControlStateNormal];
        btn.titleLabel.font = [UIFont systemFontOfSize:11 weight:UIFontWeightSemibold];
        [btn setTitleColor:[BayunS3AuthFormChrome mutedTextColor] forState:UIControlStateNormal];
        btn.layer.cornerRadius = 12;
        btn.accessibilityIdentifier = a11yIds[i];
        btn.accessibilityLabel = titles[i];
        if (i == BayunMeetShellTabAdmin) {
            self.adminNavButton = btn;
            [btn addTarget:self action:@selector(openAdminComponent) forControlEvents:UIControlEventTouchUpInside];
        } else {
            [btn addTarget:self action:@selector(tabTapped:) forControlEvents:UIControlEventTouchUpInside];
            [buttons addObject:btn];
        }
        [stack addArrangedSubview:btn];
    }
    self.tabButtons = buttons;
    [nav addSubview:stack];

    [NSLayoutConstraint activateConstraints:@[
        [line.topAnchor constraintEqualToAnchor:nav.topAnchor],
        [line.leadingAnchor constraintEqualToAnchor:nav.leadingAnchor],
        [line.trailingAnchor constraintEqualToAnchor:nav.trailingAnchor],
        [line.heightAnchor constraintEqualToConstant:1],
        [stack.topAnchor constraintEqualToAnchor:line.bottomAnchor constant:8],
        [stack.leadingAnchor constraintEqualToAnchor:nav.leadingAnchor constant:6],
        [stack.trailingAnchor constraintEqualToAnchor:nav.trailingAnchor constant:-6],
        [stack.bottomAnchor constraintEqualToAnchor:nav.safeAreaLayoutGuide.bottomAnchor constant:-8],
        [stack.heightAnchor constraintEqualToConstant:52],
    ]];
    return nav;
}

- (void)tabTapped:(UIButton *)sender {
    [self showTab:(BayunMeetShellTab)sender.tag];
}

- (void)menuTapped {
    // Present from shell so the sheet opens immediately (do not load Files/S3 first).
    [self.filesViewController presentOptionsMenuFromPresenter:self];
}

- (void)avatarTapped {
    __weak typeof(self) weakSelf = self;
    [BayunAccountRegistry presentAccountSwitcherFrom:self
                                        onAddAccount:^{
        AppDelegate *appDelegate = (AppDelegate *)UIApplication.sharedApplication.delegate;
        [appDelegate startAddAccountAuthentication];
    }
                                         onLogoutAll:^{
        [weakSelf logoutAllAccounts];
    }
                                          onDidSwitch:^(__unused NSDictionary *account) {
        [weakSelf activeAccountDidChange];
        [weakSelf.filesViewController reloadAfterAccountSwitch];
    }];
}

- (void)activeAccountDidChange {
    self.avatarLabel.text = [self userInitials];
}

- (void)logoutAllAccounts {
    NSArray *accounts = [BayunAccountRegistry accounts];
    for (NSDictionary *row in accounts) {
        NSString *sid = row[kBayunAccountSessionIdKey];
        if (sid.length == 0) {
            continue;
        }
        [[BayunSDK sharedInstance] setSessionId:sid];
        [[BayunSDK sharedInstance] clearSessionForLogoutWithLmsBaseURL:kBayunBaseURL];
    }
    [BayunAccountRegistry removeAllAccounts];
    [[NSUserDefaults standardUserDefaults] setBool:NO forKey:kIsUserLoggedIn];
    [[NSUserDefaults standardUserDefaults] synchronize];
    AppDelegate *appDelegate = (AppDelegate *)UIApplication.sharedApplication.delegate;
    [appDelegate startPasswordAuthentication];
}

- (void)showTab:(BayunMeetShellTab)tab {
    if (tab == BayunMeetShellTabAdmin) {
        return;
    }
    self.selectedTab = tab;
    UIViewController *next = self.meetingsViewController;
    NSString *title = @"Meetings";
    switch (tab) {
        case BayunMeetShellTabMeetings:
            next = self.meetingsViewController;
            title = @"Meetings";
            break;
        case BayunMeetShellTabFiles:
            next = self.filesViewController;
            title = @"Files";
            // If first list load is still in flight, show spinner immediately (before child appear).
            if (!self.filesViewController.hasCompletedInitialBucketLoad) {
                [SVProgressHUD setDefaultMaskType:SVProgressHUDMaskTypeClear];
                [SVProgressHUD showWithStatus:@"Loading files..."];
            }
            break;
        case BayunMeetShellTabAdmin:
            break;
    }
    self.topbarTitleLabel.text = title;
    [self swapChildTo:next];
    [self updateTabHighlight];
}

- (void)swapChildTo:(UIViewController *)child {
    if (self.visibleChild == child) {
        return;
    }
    if (self.visibleChild) {
        [self.visibleChild willMoveToParentViewController:nil];
        [self.visibleChild.view removeFromSuperview];
        [self.visibleChild removeFromParentViewController];
    }
    [self addChildViewController:child];
    child.view.translatesAutoresizingMaskIntoConstraints = NO;
    [self.contentContainer addSubview:child.view];
    [NSLayoutConstraint activateConstraints:@[
        [child.view.topAnchor constraintEqualToAnchor:self.contentContainer.topAnchor],
        [child.view.leadingAnchor constraintEqualToAnchor:self.contentContainer.leadingAnchor],
        [child.view.trailingAnchor constraintEqualToAnchor:self.contentContainer.trailingAnchor],
        [child.view.bottomAnchor constraintEqualToAnchor:self.contentContainer.bottomAnchor],
    ]];
    [child didMoveToParentViewController:self];
    self.visibleChild = child;
}

- (void)updateTabHighlight {
    UIColor *activeBg = [UIColor colorWithRed:0.933f green:0.973f blue:0.980f alpha:1.0];
    UIColor *activeText = [BayunS3AuthFormChrome brandTealDarkColor];
    UIColor *muted = [BayunS3AuthFormChrome mutedTextColor];
    // tabButtons are Meetings/Files only (tags 0/1) — same as selectedTab.
    [self.tabButtons enumerateObjectsUsingBlock:^(UIButton *btn, NSUInteger idx, BOOL *stop) {
        BOOL active = (btn.tag == self.selectedTab);
        btn.backgroundColor = active ? activeBg : UIColor.clearColor;
        [btn setTitleColor:active ? activeText : muted forState:UIControlStateNormal];
    }];
    if (self.adminNavButton) {
        self.adminNavButton.backgroundColor = UIColor.clearColor;
        [self.adminNavButton setTitleColor:muted forState:UIControlStateNormal];
    }
}

- (NSString *)userInitials {
    NSString *member = [[BayunSdkPrefs shared] stringForKey:@"orgMemberId"];
    if (!member.length) {
        member = [[BayunSdkPrefs shared] stringForKey:@"ORG_MEMBER_ID"];
    }
    if (!member.length) {
        return @"BM";
    }
    NSArray *parts = [member componentsSeparatedByCharactersInSet:[NSCharacterSet whitespaceCharacterSet]];
    if (parts.count >= 2) {
        NSString *a = parts[0];
        NSString *b = parts[1];
        if (a.length && b.length) {
            return [[a substringToIndex:1] stringByAppendingString:[b substringToIndex:1]].uppercaseString;
        }
    }
    if (member.length >= 2) {
        return [[member substringToIndex:2] uppercaseString];
    }
    return member.uppercaseString;
}

- (void)openAdminComponent {
    [BayunSessionCoordinator prepareForAdminPortal];
    BayunAdminViewController *adminVC = [[BayunAdminViewController alloc] initWithDefaultPage:BayunAdminDefaultPageEmployees];
    UINavigationController *navController = [[UINavigationController alloc] initWithRootViewController:adminVC];
    navController.modalPresentationStyle = UIModalPresentationFullScreen;
    [self presentViewController:navController animated:YES completion:nil];
}

- (void)newFileCreated {
    dispatch_async(dispatch_get_main_queue(), ^{
        [self showTab:BayunMeetShellTabFiles];
    });
}

- (void)dealloc {
    [[NSNotificationCenter defaultCenter] removeObserver:self];
}

@end
