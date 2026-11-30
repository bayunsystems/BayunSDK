//
// Copyright 2014-2016 Amazon.com,
// Inc. or its affiliates. All Rights Reserved.
//

#import "SignInViewController.h"
#import "SecureAuthentication.h"
#import <BayunSDK/BayunSDK.h>
#import <BayunSDK/BayunSessionCoordinator.h>
#import <BayunSDK/BayunSdkPrefs.h>
#import "Utilities.h"
#import "Constants.h"
#import "BayunS3AuthFormChrome.h"
#import "DLAVAlertViewTheme.h"
#import "DLAVAlertView.h"
#import "BayunEmailOrgExtract.h"
#import <BayunSDK/SecurityQuestionAnswerWrapper.h>
#import "BayunAppCredentials.h"
#import "MeetCallViewController.h"
#import "BayunMeetShellViewController.h"
#import "BayunAccountRegistry.h"

@interface SignInViewController () <UITextFieldDelegate, UIGestureRecognizerDelegate>

@property (nonatomic, assign) BOOL signInWithBayunOnly;
@property (strong, nonatomic) IBOutlet UITextField *password;
@property (strong, nonatomic) IBOutlet UITextField *username;
@property (strong, nonatomic) IBOutlet UITextField *companyNameTextfield;
@property (weak, nonatomic) IBOutlet UIButton *signInWithPwdBtn;
@property (strong, nonatomic) NSString *defaultCompanyName;
@property (weak, nonatomic) IBOutlet NSLayoutConstraint *signInTopConstraintToUsername;
@property (weak, nonatomic) IBOutlet NSLayoutConstraint *signInTopConstraintToPwd;
@property (nonatomic, strong) AWSTaskCompletionSource<AWSCognitoIdentityPasswordAuthenticationDetails *> *passwordAuthenticationCompletion;
@property (weak, nonatomic) IBOutlet UIButton *signInWithBayunButton;
@property (strong, nonatomic) IBOutlet UIButton *primarySignInButton;
@property (weak, nonatomic) IBOutlet UIButton *setCompanyButton;
@property (strong, nonatomic) IBOutlet UIButton *registerLinkButton;
@property (nonatomic) CGFloat keyboardViewOffset;

@property (nonatomic, strong) UIStackView *bayunOptionsStack;
@property (nonatomic, strong) UISwitch *setOrgSwitch;
@property (nonatomic, strong) UISwitch *keepMeSignedInSwitch;
@property (nonatomic, strong) UISwitch *biometricLoginSwitch;
@property (nonatomic, strong) UISwitch *loginWithPasswordSwitch;
@property (nonatomic, strong) UITextField *explicitCompanyField;
@property (nonatomic, strong) UITextField *loginEmailField;
@property (nonatomic, strong) UIScrollView *authScrollView;
@property (nonatomic, strong) UIView *formCard;
@property (nonatomic, strong) UIStackView *formStack;
@property (nonatomic, strong) UIView *loginEmailBox;
@property (nonatomic, strong) UIView *explicitCompanyBox;
@property (nonatomic, strong) UIView *usernameBox;
@property (nonatomic, strong) UIView *passwordBox;
@property (nonatomic, strong) UIView *setOrgRow;
@property (nonatomic, strong) UIView *keepSignedInRow;
@property (nonatomic, strong) UIView *biometricLoginRow;
@property (nonatomic, strong) UIView *loginWithPasswordRow;
@property (nonatomic, strong) UIView *registerLinkRow;
@property (nonatomic, strong) NSLayoutConstraint *passwordHeightConstraint;
@property (nonatomic, strong) NSArray *cachedSecurityQuestionsForLogin;
@property (nonatomic, copy) NSString *pendingLoginOrgName;
@property (nonatomic, copy) NSString *pendingLoginOrgMemberId;
/// Android RegisterActivity parity: delay SQA UI so VerifyPassphrase can cancel it.
@property (nonatomic, copy, nullable) void (^pendingLoginQuestionsPresentation)(void);
@property (nonatomic, strong) UIView *authLoadingOverlay;
@property (nonatomic, strong) UIView *loginTopBar;
@property (nonatomic, strong) UIView *guestSection;
@property (nonatomic, strong) UIView *guestDivider;
@property (nonatomic, strong) UITextField *guestRoomField;

@end

@implementation SignInViewController

- (IBAction)signInWithBayunBtnIsPressed:(UIButton *)sender {
    if (sender.isSelected) {
        self.signInWithBayunOnly = false;
    } else {
        self.signInWithBayunOnly = true;
    }
    [sender setSelected:!sender.isSelected];
    [self updateBayunLoginChrome];
}

- (void)viewDidLoad {
    [super viewDidLoad];
    [self.signInWithPwdBtn setHidden:true];
    self.signInTopConstraintToUsername.priority = 500;
    self.signInTopConstraintToPwd.priority = 900;
    self.keyboardViewOffset = 0;
    self.username.delegate = self;
    self.password.delegate = self;
    self.defaultCompanyName = kDefaultOrgName;
    [[NSUserDefaults standardUserDefaults] setValue:self.defaultCompanyName forKey:kOrg];
    [[NSUserDefaults standardUserDefaults] setValue:self.defaultCompanyName forKey:kCompany];
    [[NSUserDefaults standardUserDefaults] synchronize];

    self.signInWithBayunOnly = YES;
    [self.signInWithBayunButton setSelected:YES];

    self.password.placeholder = @"Passcode";
    self.password.keyboardType = UIKeyboardTypeASCIICapable;
    self.password.autocorrectionType = UITextAutocorrectionTypeNo;
    self.password.autocapitalizationType = UITextAutocapitalizationTypeNone;
    self.password.secureTextEntry = YES;

    [self installModernBayunLoginLayout];
    [self updateBayunLoginChrome];
    [self installAccessibilityIdentifiersForUITests];
}

- (void)bayunAppCredentialsSettingsTapped:(id)sender {
    (void)sender;
    [BayunAppCredentials presentSettingsFromViewController:self];
}

- (void)purgeLegacyStoryboardChrome {
    // After fields/buttons are adopted into the card, drop leftover IB views
    // (CognitoLogo, labels, Set Company). Their constraints otherwise compress
    // the logo into a green strip and pin LOGIN to the bottom of the screen.
    for (UIView *v in [self.view.subviews copy]) {
        if (v == self.authScrollView || v == self.formCard || v == self.loginTopBar
            || v == self.authLoadingOverlay || v.tag == 880011
            || v.tag == 880020 || v.tag == 880021 || v.tag == 880030) {
            continue;
        }
        [v removeFromSuperview];
    }
    self.signInWithBayunButton.hidden = YES;
    self.setCompanyButton.hidden = YES;
    self.signInWithPwdBtn.hidden = YES;
}

- (void)installModernBayunLoginLayout {
    if (self.formCard) {
        return;
    }
    // Android activity_login root is #F5F5F5; form content uses page bg under teal top bar.
    self.view.backgroundColor = [UIColor colorWithRed:0xF5 / 255.0 green:0xF5 / 255.0 blue:0xF5 / 255.0 alpha:1.0];
    [self installLoginTopBar];

    self.authScrollView = [BayunS3AuthFormChrome makeScrollViewInView:self.view];
    self.authScrollView.backgroundColor = [BayunS3AuthFormChrome pageBackgroundColor];
    self.formCard = [BayunS3AuthFormChrome makeCardContainer];
    self.formStack = [BayunS3AuthFormChrome makeVerticalFormStack];
    [self.authScrollView addSubview:self.formCard];
    [self.formCard addSubview:self.formStack];

    self.loginEmailField = [BayunS3AuthFormChrome makeFormTextField];
    self.loginEmailField.placeholder = @"Email Address";
    self.loginEmailField.keyboardType = UIKeyboardTypeEmailAddress;
    self.loginEmailField.autocapitalizationType = UITextAutocapitalizationTypeNone;
    self.loginEmailField.autocorrectionType = UITextAutocorrectionTypeNo;
    self.loginEmailField.returnKeyType = UIReturnKeyNext;
    self.loginEmailField.delegate = self;
    [self.loginEmailField addTarget:self action:@selector(onLoginFieldEditingChanged:) forControlEvents:UIControlEventEditingChanged];
    self.loginEmailBox = [BayunS3AuthFormChrome boxedTextField:self.loginEmailField];

    if (!self.explicitCompanyField) {
        self.explicitCompanyField = [BayunS3AuthFormChrome makeFormTextField];
        self.explicitCompanyField.placeholder = @"Organization name";
        self.explicitCompanyField.text = self.defaultCompanyName;
    }
    self.explicitCompanyField.returnKeyType = UIReturnKeyDone;
    self.explicitCompanyField.delegate = self;
    self.explicitCompanyBox = [BayunS3AuthFormChrome boxedTextField:self.explicitCompanyField];

    [BayunS3AuthFormChrome releaseStoryboardLayoutForView:self.username];
    [BayunS3AuthFormChrome releaseStoryboardLayoutForView:self.password];
    [BayunS3AuthFormChrome releaseStoryboardLayoutForView:self.primarySignInButton];
    [BayunS3AuthFormChrome releaseStoryboardLayoutForView:self.registerLinkButton];
    [self.username removeFromSuperview];
    [self.password removeFromSuperview];
    [self.primarySignInButton removeFromSuperview];
    [self.registerLinkButton removeFromSuperview];

    UITextField *userField = [BayunS3AuthFormChrome makeFormTextField];
    userField.placeholder = @"Login Id / Email Address";
    userField.keyboardType = UIKeyboardTypeEmailAddress;
    userField.autocapitalizationType = UITextAutocapitalizationTypeNone;
    userField.autocorrectionType = UITextAutocorrectionTypeNo;
    userField.returnKeyType = UIReturnKeyNext;
    userField.delegate = self;
    [userField addTarget:self action:@selector(onLoginFieldEditingChanged:) forControlEvents:UIControlEventEditingChanged];
    self.username = userField;
    self.usernameBox = [BayunS3AuthFormChrome boxedTextField:self.username];

    UITextField *passField = [BayunS3AuthFormChrome makeFormTextField];
    passField.placeholder = @"Passcode";
    passField.keyboardType = UIKeyboardTypeASCIICapable;
    passField.autocorrectionType = UITextAutocorrectionTypeNo;
    passField.autocapitalizationType = UITextAutocapitalizationTypeNone;
    passField.secureTextEntry = YES;
    passField.returnKeyType = UIReturnKeyDone;
    passField.delegate = self;
    self.password = passField;
    self.passwordBox = [BayunS3AuthFormChrome boxedTextField:self.password];

    UIButton *loginButton = [UIButton buttonWithType:UIButtonTypeCustom];
    loginButton.translatesAutoresizingMaskIntoConstraints = NO;
    [loginButton addTarget:self action:@selector(signInPressed:) forControlEvents:UIControlEventTouchUpInside];
    self.primarySignInButton = loginButton;

    self.setOrgSwitch = [[UISwitch alloc] init];
    [self.setOrgSwitch addTarget:self action:@selector(onBayunOptionChanged:) forControlEvents:UIControlEventValueChanged];

    self.keepMeSignedInSwitch = [[UISwitch alloc] init];
    BOOL savedKeep = [[NSUserDefaults standardUserDefaults] objectForKey:kBayunKeepMeSignedIn] == nil
                         ? YES
                         : [[NSUserDefaults standardUserDefaults] boolForKey:kBayunKeepMeSignedIn];
    self.keepMeSignedInSwitch.on = savedKeep;
    [self.keepMeSignedInSwitch addTarget:self action:@selector(onKeepMeSignedInChanged:) forControlEvents:UIControlEventValueChanged];

    self.biometricLoginSwitch = [[UISwitch alloc] init];
    BOOL savedBio = [[NSUserDefaults standardUserDefaults] boolForKey:kBayunBiometricLogin];
    self.biometricLoginSwitch.on = savedKeep && savedBio;
    self.biometricLoginSwitch.enabled = savedKeep;

    self.loginWithPasswordSwitch = [[UISwitch alloc] init];
    [self.loginWithPasswordSwitch addTarget:self action:@selector(onBayunOptionChanged:) forControlEvents:UIControlEventValueChanged];

    self.setOrgRow = [BayunS3AuthFormChrome switchRowWithLabel:@"Set org name & member ID"
                                                switchControl:self.setOrgSwitch];
    self.keepSignedInRow = [BayunS3AuthFormChrome switchRowWithLabel:@"Keep Me Signed In"
                                                      switchControl:self.keepMeSignedInSwitch];
    self.biometricLoginRow = [BayunS3AuthFormChrome switchRowWithLabel:@"Biometric Login"
                                                         switchControl:self.biometricLoginSwitch];
    self.loginWithPasswordRow = [BayunS3AuthFormChrome switchRowWithLabel:@"Login Agentic Member"
                                                           switchControl:self.loginWithPasswordSwitch];

    [BayunS3AuthFormChrome stylePrimaryButton:self.primarySignInButton title:@"LOGIN"];
    [BayunS3AuthFormChrome styleLinkButton:self.registerLinkButton title:@"Register a Bayun account"];
    [self.registerLinkButton setTitleColor:[BayunS3AuthFormChrome brandTealColor]
                                  forState:UIControlStateNormal];
    self.registerLinkButton.hidden = NO;
    self.registerLinkButton.enabled = YES;
    self.registerLinkButton.userInteractionEnabled = YES;
    self.registerLinkRow = [BayunS3AuthFormChrome centeredLinkRow:self.registerLinkButton];

    // Android content_main: 28sp brand title + subtitle above the card (below teal top bar).
    UILabel *meetTitle = [[UILabel alloc] init];
    meetTitle.translatesAutoresizingMaskIntoConstraints = NO;
    meetTitle.tag = 880020;
    meetTitle.text = @"Bayun Meet";
    meetTitle.font = [UIFont systemFontOfSize:28 weight:UIFontWeightBold];
    meetTitle.textColor = [BayunS3AuthFormChrome brandTealColor];
    meetTitle.textAlignment = NSTextAlignmentCenter;
    [self.view addSubview:meetTitle];

    UILabel *meetSub = [[UILabel alloc] init];
    meetSub.translatesAutoresizingMaskIntoConstraints = NO;
    meetSub.tag = 880021;
    meetSub.text = @"Secure meetings, chat & encrypted files";
    meetSub.font = [UIFont systemFontOfSize:15 weight:UIFontWeightRegular];
    meetSub.textColor = [UIColor colorWithRed:0.35f green:0.40f blue:0.43f alpha:1.0f];
    meetSub.textAlignment = NSTextAlignmentCenter;
    meetSub.numberOfLines = 0;
    [self.view addSubview:meetSub];

    [NSLayoutConstraint activateConstraints:@[
      [meetTitle.topAnchor constraintEqualToAnchor:self.loginTopBar.bottomAnchor constant:16],
      [meetTitle.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor constant:20],
      [meetTitle.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor constant:-20],
      [meetSub.topAnchor constraintEqualToAnchor:meetTitle.bottomAnchor constant:6],
      [meetSub.leadingAnchor constraintEqualToAnchor:meetTitle.leadingAnchor],
      [meetSub.trailingAnchor constraintEqualToAnchor:meetTitle.trailingAnchor],
    ]];

    // Title ~28 + sub ~20 + gaps ≈ 78 below top bar.
    [BayunS3AuthFormChrome pinFormCard:self.formCard
                             formStack:self.formStack
                          inScrollView:self.authScrollView
                           topConstant:56 + 16 + 78];
    // Re-pin card top to title/subtitle (safe area already includes status bar; top bar sits in safe area).
    for (NSLayoutConstraint *c in self.view.constraints) {
        if (c.firstItem == self.formCard && c.firstAttribute == NSLayoutAttributeTop) {
            c.active = NO;
        }
    }
    [self.formCard.topAnchor constraintEqualToAnchor:meetSub.bottomAnchor constant:22].active = YES;

    [self purgeLegacyStoryboardChrome];
    [self installGuestJoinSection];

    self.setOrgSwitch.on = NO;
    self.loginWithPasswordSwitch.on = NO;
    self.bayunOptionsStack = self.formStack;
    [self rebuildLoginStack];
    if (!self.authLoadingOverlay) {
        self.authLoadingOverlay = [BayunS3AuthFormChrome attachLoadingOverlayToView:self.view];
    }
    [self.view bringSubviewToFront:self.loginTopBar];
    if (self.authLoadingOverlay) {
        [self.view bringSubviewToFront:self.authLoadingOverlay];
    }

    // Tap outside fields/controls to dismiss the keyboard.
    BOOL hasDismissTap = NO;
    for (UIGestureRecognizer *gr in self.view.gestureRecognizers) {
        if ([gr isKindOfClass:[UITapGestureRecognizer class]] &&
            gr.delegate == (id)self) {
            hasDismissTap = YES;
            break;
        }
    }
    if (!hasDismissTap) {
        UITapGestureRecognizer *tap = [[UITapGestureRecognizer alloc] initWithTarget:self
                                                                              action:@selector(hideKeyboard)];
        tap.cancelsTouchesInView = NO;
        tap.delegate = self;
        [self.view addGestureRecognizer:tap];
    }
}

- (void)installLoginTopBar {
    if (self.loginTopBar) {
        return;
    }
    UIView *bar = [[UIView alloc] init];
    bar.translatesAutoresizingMaskIntoConstraints = NO;
    bar.tag = 880030;
    bar.backgroundColor = [BayunS3AuthFormChrome brandTealColor];
    self.loginTopBar = bar;

    UILabel *title = [[UILabel alloc] init];
    title.translatesAutoresizingMaskIntoConstraints = NO;
    title.text = @"Bayun Meet";
    title.font = [UIFont systemFontOfSize:18 weight:UIFontWeightBold];
    title.textColor = UIColor.whiteColor;
    title.textAlignment = NSTextAlignmentCenter;

    UIButton *settings = [UIButton buttonWithType:UIButtonTypeSystem];
    settings.translatesAutoresizingMaskIntoConstraints = NO;
    settings.tag = 880011;
    settings.accessibilityIdentifier = @"bayun_login_settings";
    if (@available(iOS 15.0, *)) { settings.configuration = nil; }
    UIImage *cog = nil;
    if (@available(iOS 13.0, *)) {
        UIImageSymbolConfiguration *cfg =
            [UIImageSymbolConfiguration configurationWithPointSize:18 weight:UIImageSymbolWeightRegular];
        cog = [UIImage systemImageNamed:@"gearshape" withConfiguration:cfg];
    }
    [settings setImage:cog forState:UIControlStateNormal];
    settings.tintColor = UIColor.whiteColor;
    [settings addTarget:self action:@selector(bayunAppCredentialsSettingsTapped:) forControlEvents:UIControlEventTouchUpInside];

    [bar addSubview:title];
    [bar addSubview:settings];
    [self.view addSubview:bar];

    UILayoutGuide *safe = self.view.safeAreaLayoutGuide;
    [NSLayoutConstraint activateConstraints:@[
        [bar.topAnchor constraintEqualToAnchor:self.view.topAnchor],
        [bar.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor],
        [bar.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor],
        [bar.bottomAnchor constraintEqualToAnchor:safe.topAnchor constant:48],

        [title.centerXAnchor constraintEqualToAnchor:bar.centerXAnchor],
        [title.bottomAnchor constraintEqualToAnchor:bar.bottomAnchor constant:-12],

        [settings.trailingAnchor constraintEqualToAnchor:bar.trailingAnchor constant:-8],
        [settings.centerYAnchor constraintEqualToAnchor:title.centerYAnchor],
        [settings.widthAnchor constraintEqualToConstant:40],
        [settings.heightAnchor constraintEqualToConstant:40],
    ]];
}

/// Guest join lives inside the login card (Android content_main), not a second card.
- (void)installGuestJoinSection {
    if (self.guestSection) {
        return;
    }
    UIView *divider = [[UIView alloc] init];
    divider.translatesAutoresizingMaskIntoConstraints = NO;
    divider.backgroundColor = [BayunS3AuthFormChrome cardBorderColor];
    [divider.heightAnchor constraintEqualToConstant:1].active = YES;
    self.guestDivider = divider;

    UIView *section = [[UIView alloc] init];
    section.translatesAutoresizingMaskIntoConstraints = NO;
    self.guestSection = section;

    UILabel *title = [[UILabel alloc] init];
    title.translatesAutoresizingMaskIntoConstraints = NO;
    title.text = @"Join as guest";
    title.font = [UIFont systemFontOfSize:17 weight:UIFontWeightBold];
    title.textColor = [BayunS3AuthFormChrome inkColor];

    UILabel *guestHint = [[UILabel alloc] init];
    guestHint.translatesAutoresizingMaskIntoConstraints = NO;
    guestHint.text = @"Enter a Room Id to join without signing in.";
    guestHint.font = [UIFont systemFontOfSize:13];
    guestHint.textColor = [UIColor colorWithRed:0.35f green:0.40f blue:0.43f alpha:1.0f];
    guestHint.numberOfLines = 2;

    UITextField *room = [BayunS3AuthFormChrome makeFormTextField];
    room.placeholder = @"Room Id";
    room.autocapitalizationType = UITextAutocapitalizationTypeNone;
    room.autocorrectionType = UITextAutocorrectionTypeNo;
    room.returnKeyType = UIReturnKeyGo;
    room.delegate = self;
    room.enablesReturnKeyAutomatically = YES;
    self.guestRoomField = room;
    UIView *roomBox = [BayunS3AuthFormChrome boxedTextField:room];

    UIButton *join = [UIButton buttonWithType:UIButtonTypeCustom];
    join.translatesAutoresizingMaskIntoConstraints = NO;
    [BayunS3AuthFormChrome stylePrimaryButton:join title:@"Join"];
    join.titleLabel.font = [UIFont systemFontOfSize:15 weight:UIFontWeightBold];
    join.layer.cornerRadius = 24;
    [join addTarget:self action:@selector(joinAsGuestTapped) forControlEvents:UIControlEventTouchUpInside];

    [section addSubview:title];
    [section addSubview:guestHint];
    [section addSubview:roomBox];
    [section addSubview:join];

    [NSLayoutConstraint activateConstraints:@[
        [title.topAnchor constraintEqualToAnchor:section.topAnchor],
        [title.leadingAnchor constraintEqualToAnchor:section.leadingAnchor],
        [title.trailingAnchor constraintEqualToAnchor:section.trailingAnchor],
        [guestHint.topAnchor constraintEqualToAnchor:title.bottomAnchor constant:4],
        [guestHint.leadingAnchor constraintEqualToAnchor:title.leadingAnchor],
        [guestHint.trailingAnchor constraintEqualToAnchor:title.trailingAnchor],
        [roomBox.topAnchor constraintEqualToAnchor:guestHint.bottomAnchor constant:14],
        [roomBox.leadingAnchor constraintEqualToAnchor:section.leadingAnchor],
        [roomBox.bottomAnchor constraintEqualToAnchor:section.bottomAnchor],
        [join.leadingAnchor constraintEqualToAnchor:roomBox.trailingAnchor constant:10],
        [join.trailingAnchor constraintEqualToAnchor:section.trailingAnchor],
        [join.centerYAnchor constraintEqualToAnchor:roomBox.centerYAnchor],
        [join.widthAnchor constraintEqualToConstant:96],
        [join.heightAnchor constraintEqualToConstant:48],
    ]];
}

- (void)joinAsGuestTapped {
    NSString *roomId = [self.guestRoomField.text stringByTrimmingCharactersInSet:
                        [NSCharacterSet whitespaceAndNewlineCharacterSet]];
    if (roomId.length == 0) {
        UIAlertController *alert = [UIAlertController alertControllerWithTitle:nil
                                                                       message:@"Please provide the Room Id"
                                                                preferredStyle:UIAlertControllerStyleAlert];
        [alert addAction:[UIAlertAction actionWithTitle:@"OK" style:UIAlertActionStyleDefault handler:nil]];
        [self presentViewController:alert animated:YES completion:nil];
        return;
    }
    MeetCallViewController *vc = [MeetCallViewController guestWithRoomId:roomId];
    UINavigationController *nav = [[UINavigationController alloc] initWithRootViewController:vc];
    nav.modalPresentationStyle = UIModalPresentationFullScreen;
    [self presentViewController:nav animated:YES completion:nil];
}

- (void)showAuthLoaderWithStatus:(NSString *)status then:(void (^)(void))work {
    [self.view endEditing:YES];
    self.primarySignInButton.enabled = NO;
    [BayunS3AuthFormChrome showLoadingOverlay:self.authLoadingOverlay status:status thenRun:work];
}

- (void)hideAuthLoader {
    [BayunS3AuthFormChrome hideLoadingOverlay:self.authLoadingOverlay];
    self.primarySignInButton.enabled = YES;
}

- (void)resetAuthUIAfterLogout {
    self.pendingLoginQuestionsPresentation = nil;
    [self hideAuthLoader];
    [SVProgressHUD dismiss];
}

- (void)onLoginFieldEditingChanged:(UITextField *)sender {
    (void)sender;
    [self syncSetOrgToggleEnabled];
    if (!self.setOrgSwitch.isOn) {
        return;
    }
    // Do not re-derive org/member when the user is editing explicit org/member fields.
    // UITests (and Android parity flows) set short org + linked member ids after enabling
    // explicit org; autofill from contact email must not overwrite them on every keystroke.
    if (sender != self.loginEmailField && sender != self.username) {
        return;
    }
    if (sender == self.loginEmailField) {
        NSString *contactEmail = [self.loginEmailField.text stringByTrimmingCharactersInSet:
                                  [NSCharacterSet whitespaceAndNewlineCharacterSet]];
        if (contactEmail.length == 0) {
            return;
        }
    }
    if (sender == self.username) {
        NSString *member = [self.username.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
        if (member.length > 0 && ![member containsString:@"@"] && self.loginEmailField.text.length == 0) {
            return;
        }
    }
    [self applyLoginEmailOrgMemberAutofill];
}

- (void)syncSetOrgToggleEnabled {
    BOOL hasLoginId = self.username.text.length > 0 || self.loginEmailField.text.length > 0;
    self.setOrgSwitch.enabled = hasLoginId;
    if (!hasLoginId && self.setOrgSwitch.isOn) {
        self.setOrgSwitch.on = NO;
        [self updateBayunLoginChrome];
    }
}

- (void)applyLoginEmailOrgMemberAutofill {
    if (!self.setOrgSwitch.isOn) {
        return;
    }
    NSString *email = [self.loginEmailField.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
    if (email.length == 0) {
        email = [self.username.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
        if ([email containsString:@"@"]) {
            self.loginEmailField.text = email;
        } else {
            return;
        }
    }
    NSString *derivedOrg = nil;
    NSString *derivedMember = nil;
    [BayunEmailOrgExtract orgName:&derivedOrg orgMemberId:&derivedMember fromEmail:email];
    if (derivedOrg.length > 0) {
        self.explicitCompanyField.text = derivedOrg;
    }
    if (derivedMember.length > 0) {
        self.username.text = derivedMember;
    }
}

- (void)installAccessibilityIdentifiersForUITests {
    self.username.accessibilityIdentifier = @"editTextUserId";
    self.password.accessibilityIdentifier = @"editTextUserPassword";
    self.companyNameTextfield.accessibilityIdentifier = @"editTextOrgName";
    self.primarySignInButton.accessibilityIdentifier = @"buttonLogIn";
    self.setOrgSwitch.accessibilityIdentifier = @"switch_set_org";
    self.loginWithPasswordSwitch.accessibilityIdentifier = @"switch_login_with_password";
    self.explicitCompanyField.accessibilityIdentifier = @"editTextOrgName";
    self.loginEmailField.accessibilityIdentifier = @"editTextLoginEmail";
    self.registerLinkButton.accessibilityIdentifier = @"textViewRegisterBayun";
}

- (void)onBayunOptionChanged:(UISwitch *)sender {
    if (sender == self.setOrgSwitch && self.setOrgSwitch.isOn) {
        NSString *combined = [self.username.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
        if (self.loginEmailField.text.length == 0 && [combined containsString:@"@"]) {
            self.loginEmailField.text = combined;
        }
        [self applyLoginEmailOrgMemberAutofill];
    } else if (sender == self.setOrgSwitch && !self.setOrgSwitch.isOn) {
        NSString *emailField = [self.loginEmailField.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
        if (emailField.length > 0) {
            self.username.text = emailField;
        }
        self.loginEmailField.text = @"";
    }
    [self updateBayunLoginChrome];
}

- (void)rebuildLoginStack {
    if (!self.formStack) {
        return;
    }
    BOOL explicit = self.setOrgSwitch.isOn;
    BOOL showPwd = self.loginWithPasswordSwitch.isOn;
    NSMutableArray<UIView *> *rows = [NSMutableArray array];
    if (explicit) {
        [rows addObject:self.loginEmailBox];
        [rows addObject:self.explicitCompanyBox];
    }
    [rows addObject:self.usernameBox];
    if (showPwd) {
        [rows addObject:self.passwordBox];
    }
    [rows addObject:self.setOrgRow];
    [rows addObject:self.keepSignedInRow];
    [rows addObject:self.biometricLoginRow];
    [rows addObject:self.loginWithPasswordRow];
    [rows addObject:self.primarySignInButton];
    [rows addObject:self.registerLinkRow ?: self.registerLinkButton];
    if (self.guestDivider && self.guestSection) {
        [rows addObject:self.guestDivider];
        [rows addObject:self.guestSection];
    }
    [BayunS3AuthFormChrome setStack:self.formStack arrangedViews:rows];
    UIView *lastField = showPwd ? self.passwordBox : self.usernameBox;
    [BayunS3AuthFormChrome applyLoginFormSpacingOnStack:self.formStack
                                              lastField:lastField
                                             lastSwitch:self.loginWithPasswordRow
                                            loginButton:self.primarySignInButton];
    if (self.guestDivider) {
        [self.formStack setCustomSpacing:18 afterView:(self.registerLinkRow ?: self.registerLinkButton)];
        [self.formStack setCustomSpacing:16 afterView:self.guestDivider];
    }
}

- (void)onKeepMeSignedInChanged:(UISwitch *)sender {
    BOOL keepOn = sender.isOn;
    self.biometricLoginSwitch.enabled = keepOn;
    if (!keepOn) {
        self.biometricLoginSwitch.on = NO;
    }
}

- (void)updateBayunLoginChrome {
    BOOL bayun = self.signInWithBayunOnly;
    if (!self.formStack) {
        return;
    }
    self.formStack.hidden = !bayun;
    self.keepMeSignedInSwitch.enabled = bayun;
    self.biometricLoginSwitch.enabled = bayun && self.keepMeSignedInSwitch.isOn;
    self.loginWithPasswordSwitch.enabled = bayun;
    [self syncSetOrgToggleEnabled];

    if (bayun) {
        BOOL explicit = self.setOrgSwitch.isOn;
        self.username.placeholder = explicit ? @"Member ID" : @"Login Id / Email Address";
    } else {
        self.username.placeholder = @"Username";
    }
    [self rebuildLoginStack];
    [self.view layoutIfNeeded];
}

- (BOOL)resolveBayunOrg:(NSString *__strong *)orgNameOut
            orgMemberId:(NSString *__strong *)orgMemberIdOut
                  error:(NSString *__strong *)errOut {
    if (self.setOrgSwitch.on) {
        NSString *orgName = [self.explicitCompanyField.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
        NSString *orgMemberId = [self.username.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
        if (orgName.length == 0 || orgMemberId.length == 0) {
            *errOut = @"Enter organization name and member ID, or turn off “Set org name & member ID” to derive them from your email.";
            return NO;
        }
        *orgNameOut = orgName;
        *orgMemberIdOut = orgMemberId;
        return YES;
    }
    NSString *raw = [self.username.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
    if (raw.length == 0) {
        *errOut = @"Enter your login id or email address.";
        return NO;
    }
    NSString *derivedOrg = nil;
    NSString *derivedMember = nil;
    [BayunEmailOrgExtract orgName:&derivedOrg orgMemberId:&derivedMember fromEmail:raw];
    if (derivedOrg.length == 0 || derivedMember.length == 0) {
        *errOut = @"Could not derive org and member id from that email. Turn on “Set org name & member ID” and enter them, or use an address like user1org34@example.com.";
        return NO;
    }
    *orgNameOut = derivedOrg;
    *orgMemberIdOut = derivedMember;
    return YES;
}

- (void)completeSuccessfulBayunLoginWithOrgName:(NSString *)orgName orgMemberId:(NSString *)orgMemberId {
    if (orgName.length > 0) {
        [[NSUserDefaults standardUserDefaults] setValue:orgName forKey:kOrg];
        [[NSUserDefaults standardUserDefaults] setValue:orgName forKey:kCompany];
        [[BayunSdkPrefs shared] setObject:orgName forKey:@"orgName"];
        [[BayunSdkPrefs shared] setObject:orgName forKey:@"ORG_NAME"];
        [[BayunSdkPrefs shared] setObject:orgName forKey:@"companyName"];
    }
    if (orgMemberId.length > 0) {
        [[BayunSdkPrefs shared] setObject:orgMemberId forKey:@"orgMemberId"];
        [[BayunSdkPrefs shared] setObject:orgMemberId forKey:@"ORG_MEMBER_ID"];
        [[BayunSdkPrefs shared] setObject:orgMemberId forKey:@"companyEmployeeId"];
    }
    [[BayunSdkPrefs shared] synchronize];
    [self completeSuccessfulBayunLogin];
}

- (void)completeSuccessfulBayunLogin {
    NSString *sessionId = [[BayunSDK sharedInstance] sessionId];
    // Add-account flow requires a persistent session (web AccountSwitcher only lists Keep-me-signed-in).
    BOOL keepSignedIn = self.addingAccountMode
        ? YES
        : (self.keepMeSignedInSwitch ? self.keepMeSignedInSwitch.isOn : YES);
    BOOL biometricLogin = keepSignedIn && self.biometricLoginSwitch && self.biometricLoginSwitch.isOn;
    if (self.keepMeSignedInSwitch) {
        [[NSUserDefaults standardUserDefaults] setBool:keepSignedIn forKey:kBayunKeepMeSignedIn];
        if (self.addingAccountMode) {
            self.keepMeSignedInSwitch.on = YES;
            self.keepMeSignedInSwitch.enabled = NO;
        }
    }
    [[NSUserDefaults standardUserDefaults] setBool:biometricLogin forKey:kBayunBiometricLogin];
    if (keepSignedIn) {
        [BayunAccountRegistry upsertAccountWithSessionId:sessionId
                                                 orgName:self.pendingLoginOrgName
                                             orgMemberId:self.pendingLoginOrgMemberId
                                            staySignedIn:YES];
        [[NSUserDefaults standardUserDefaults] setBool:YES forKey:kIsUserLoggedIn];
    } else {
        [[BayunSdkPrefs shared] removeObjectForKey:@"BayunSessionId"];
        [[BayunSdkPrefs shared] synchronize];
        [[NSUserDefaults standardUserDefaults] setBool:NO forKey:kIsUserLoggedIn];
        [BayunSessionCoordinator prepareForAdminPortal];
    }
    [[NSUserDefaults standardUserDefaults] setInteger:BayunEncryptionPolicyDefault forKey:kSelectedEncryptionPolicy];
    [[NSUserDefaults standardUserDefaults] synchronize];
    self.usernameText = nil;
    // Overlay must be cleared before root swap — Sign In VC is retained by AppDelegate and reused on logout.
    [self hideAuthLoader];
    if (self.addingAccountMode) {
        self.addingAccountMode = NO;
        if (self.keepMeSignedInSwitch) {
            self.keepMeSignedInSwitch.enabled = YES;
        }
        UIViewController *presenter = self.presentingViewController;
        if (presenter) {
            [self dismissViewControllerAnimated:YES completion:nil];
        } else if (self.navigationController.presentingViewController) {
            [self.navigationController dismissViewControllerAnimated:YES completion:nil];
        } else {
            [BayunMeetShellViewController installAsRootFromViewController:self];
        }
        return;
    }
    [BayunMeetShellViewController installAsRootFromViewController:self];
}

/// Passphrase/SQA success previously dismissed first, which left the login form with no overlay
/// while prepareForAdminPortal + home segue still had seconds of work left.
- (void)dismissCredentialsThenCompleteLogin:(UINavigationController *)nav {
    [self showAuthLoaderWithStatus:@"Signing in..." then:^{
        [nav dismissViewControllerAnimated:NO completion:^{
            [self completeSuccessfulBayunLoginWithOrgName:self.pendingLoginOrgName
                                              orgMemberId:self.pendingLoginOrgMemberId];
        }];
    }];
}

- (void)presentBayunLoginCredentialsWithQuestionsFromServer:(NSArray *)questionsFromServer
                                        fallbackQuestions:(NSArray *)fallbackQuestions
                                  passphrasePathAvailable:(BOOL)passphrasePathAvailable
                                      startWithPassphrase:(BOOL)startWithPassphrase {
    if (!startWithPassphrase) {
        NSUInteger count = MIN(questionsFromServer.count, 5);
        if (count == 0 && fallbackQuestions.count == 0) {
            if (passphrasePathAvailable) {
                startWithPassphrase = YES;
            } else {
                [self showAuthLoaderWithStatus:@"Signing in..." then:^{
                    [self completeSuccessfulBayunLoginWithOrgName:self.pendingLoginOrgName
                                                      orgMemberId:self.pendingLoginOrgMemberId];
                }];
                return;
            }
        }
    }

    BayunSecurityCredentialsViewController *cred =
        [BayunSecurityCredentialsViewController loginViewControllerWithQuestionsFromServer:questionsFromServer ?: @[]
                                                                         fallbackQuestions:fallbackQuestions ?: @[]
                                                                   passphrasePathAvailable:passphrasePathAvailable
                                                                       startWithPassphrase:startWithPassphrase];

    __weak typeof(self) weakSelf = self;
    UINavigationController *nav = [[UINavigationController alloc] initWithRootViewController:cred];
    cred.onCancel = ^{
        [nav dismissViewControllerAnimated:YES completion:nil];
    };
    cred.onSubmitLoginSecurityAnswers = ^(NSArray<SecurityQuestionAnswerWrapper *> *answers) {
        dispatch_async(dispatch_get_main_queue(), ^{
        [[BayunSDK sharedInstance] validateSecurityQuestionsWithAnswers:answers
                                                             completion:^(BayunAuthResponseCode responseCode, NSError *_Nullable error) {
            dispatch_async(dispatch_get_main_queue(), ^{
                if (error || responseCode != BayunAuthResponseCodeSuccess) {
                    [cred setSubmitInProgress:NO];
                    NSString *err = [Utilities userFacingMessageForNSError:error
                                                        fallbackBayunError:BayunErrorOneOrMoreIncorrectAnswers];
                    if (err.length == 0) {
                        err = @"One or more wrong answers entered.";
                    }
                    BayunError code = error ? (BayunError)[error.userInfo[@"BayunErrorCode"] integerValue] : BayunErrorOneOrMoreIncorrectAnswers;
                    if ([BayunSDK isNonRetryableCredentialSetupError:code]) {
                        [cred enterDismissOnlyMode];
                    }
                    [weakSelf showErrorMessage:err];
                } else {
                    [weakSelf dismissCredentialsThenCompleteLogin:nav];
                }
            });
        }];
        });
    };
    cred.onSubmitLoginPassphrase = ^(NSString *passphrase) {
        dispatch_async(dispatch_get_main_queue(), ^{
        [[BayunSDK sharedInstance] validatePassphrase:passphrase
                                           completion:^(BayunAuthResponseCode responseCode, NSError *_Nullable error) {
            dispatch_async(dispatch_get_main_queue(), ^{
                if (error || responseCode != BayunAuthResponseCodeSuccess) {
                    [cred setSubmitInProgress:NO];
                    NSString *msg = [Utilities userFacingMessageForNSError:error
                                                        fallbackBayunError:BayunErrorInvalidPassphrase];
                    if (msg.length == 0) {
                        msg = kErrorMsgIncorrectPassphrase;
                    }
                    BayunError code = error ? (BayunError)[error.userInfo[@"BayunErrorCode"] integerValue] : BayunErrorInvalidPassphrase;
                    if ([BayunSDK isNonRetryableCredentialSetupError:code]) {
                        [cred enterDismissOnlyMode];
                    }
                    [weakSelf showErrorMessage:msg];
                } else {
                    [weakSelf dismissCredentialsThenCompleteLogin:nav];
                }
            });
        }];
        });
    };
    [self presentViewController:nav animated:YES completion:nil];
}

#pragma mark - Lifecycle

- (void)viewWillAppear:(BOOL)animated {
    [super viewWillAppear:animated];
    self.password.text = nil;
    self.username.text = self.usernameText;
    // Add-account is presented with a Cancel bar button — show the nav bar for that mode only.
    [self.navigationController setNavigationBarHidden:!self.addingAccountMode];
    if (self.addingAccountMode && self.keepMeSignedInSwitch) {
        self.keepMeSignedInSwitch.on = YES;
        self.keepMeSignedInSwitch.enabled = NO;
    }
    // Settings gear lives on the teal top bar (Android activity_login).
    UIView *floating = [self.view viewWithTag:880011];
    if (floating && floating.superview != self.loginTopBar) {
        [floating removeFromSuperview];
    }
    [[NSNotificationCenter defaultCenter] addObserver:self selector:@selector(viewEndEditing) name:UIApplicationWillEnterForegroundNotification object:nil];
    [[NSNotificationCenter defaultCenter] addObserver:self selector:@selector(keyboardWillChangeFrame:) name:UIKeyboardWillChangeFrameNotification object:nil];
}

- (UIView *)bayunFindFirstResponderInView:(UIView *)view {
    if (view.isFirstResponder) {
        return view;
    }
    for (UIView *sub in view.subviews) {
        UIView *found = [self bayunFindFirstResponderInView:sub];
        if (found) {
            return found;
        }
    }
    return nil;
}

- (void)keyboardWillChangeFrame:(NSNotification *)notification {
    NSDictionary *info = notification.userInfo;
    CGRect kbEnd = [info[UIKeyboardFrameEndUserInfoKey] CGRectValue];
    NSTimeInterval duration = [info[UIKeyboardAnimationDurationUserInfoKey] doubleValue];
    UIViewAnimationCurve curve = (UIViewAnimationCurve)[info[UIKeyboardAnimationCurveUserInfoKey] integerValue];
    UIViewAnimationOptions options = (UIViewAnimationOptions)(curve << 16);

    CGFloat screenHeight = [UIScreen mainScreen].bounds.size.height;
    // Keyboard fully off-screen → reset.
    if (CGRectGetMinY(kbEnd) >= screenHeight - 1.0) {
        [self applyKeyboardViewOffset:0 duration:duration options:options];
        return;
    }

    UIView *field = [self bayunFindFirstResponderInView:self.view];
    if (!field) {
        [self applyKeyboardViewOffset:0 duration:duration options:options];
        return;
    }

    // Screen-space compare (field convert includes any prior view.frame shift).
    CGRect fieldInScreen = [field convertRect:field.bounds toView:nil];
    CGFloat padding = 16.0;
    CGFloat overlap = CGRectGetMaxY(fieldInScreen) - CGRectGetMinY(kbEnd) + padding;
    // Only lift by the obscured amount — never by the full keyboard height
    // (that was pushing the Meet login card off the top of the screen).
    CGFloat targetOffset = self.keyboardViewOffset;
    if (overlap > 0.5) {
        targetOffset = self.keyboardViewOffset - overlap;
    } else if (overlap < -48.0 && self.keyboardViewOffset < -0.5) {
        // Field has plenty of room; ease back down without jumping past 0.
        targetOffset = MIN(0.0, self.keyboardViewOffset - overlap - padding);
    }
    if (targetOffset > 0) {
        targetOffset = 0;
    }
    [self applyKeyboardViewOffset:targetOffset duration:duration options:options];
}

- (void)applyKeyboardViewOffset:(CGFloat)offset
                       duration:(NSTimeInterval)duration
                        options:(UIViewAnimationOptions)options {
    CGFloat delta = offset - self.keyboardViewOffset;
    if (fabs(delta) < 0.5) {
        return;
    }
    void (^animations)(void) = ^{
        CGRect frame = self.view.frame;
        frame.origin.y += delta;
        self.view.frame = frame;
    };
    self.keyboardViewOffset = offset;
    if (duration > 0) {
        [UIView animateWithDuration:duration delay:0 options:options animations:animations completion:nil];
    } else {
        animations();
    }
}

- (void)viewWillDisappear:(BOOL)animated {
    [super viewWillDisappear:animated];
    [[NSNotificationCenter defaultCenter] removeObserver:self name:UIKeyboardWillChangeFrameNotification object:nil];
    [[NSNotificationCenter defaultCenter] removeObserver:self name:UIApplicationWillEnterForegroundNotification object:nil];
    [self.view endEditing:YES];
    [self applyKeyboardViewOffset:0 duration:0.2 options:UIViewAnimationOptionCurveEaseOut];
}

- (void)viewEndEditing {
    [self.view endEditing:YES];
}

- (void)hideKeyboard {
    [self.view endEditing:YES];
    [self applyKeyboardViewOffset:0 duration:0.2 options:UIViewAnimationOptionCurveEaseOut];
}

- (BOOL)gestureRecognizer:(UIGestureRecognizer *)gestureRecognizer shouldReceiveTouch:(UITouch *)touch {
    UIView *hit = touch.view;
    while (hit && hit != self.view) {
        if ([hit isKindOfClass:[UIControl class]] || [hit isKindOfClass:[UITextField class]]) {
            return NO;
        }
        hit = hit.superview;
    }
    return YES;
}

- (void)startBayunLoginAfterLoaderVisible {
    NSString *orgName = nil;
    NSString *orgMemberId = nil;
    NSString *err = nil;
    if (![self resolveBayunOrg:&orgName orgMemberId:&orgMemberId error:&err]) {
        [self hideAuthLoader];
        [self showErrorMessage:err];
        return;
    }

    if (self.loginWithPasswordSwitch.isOn) {
        if (self.password.text.length == 0) {
            [self hideAuthLoader];
            [self showErrorMessage:@"Enter your passcode."];
            return;
        }
        [[BayunSDK sharedInstance] signInWithOrgName:orgName
                                                     orgMemberId:orgMemberId
                                                        passcode:self.password.text
                                                autoCreateMember:NO
                                                         success:^{
            dispatch_async(dispatch_get_main_queue(), ^{
                [self completeSuccessfulBayunLoginWithOrgName:orgName orgMemberId:orgMemberId];
            });
        } failure:^(BayunError errorCode) {
            dispatch_async(dispatch_get_main_queue(), ^{
                [self hideAuthLoader];
                NSString *errorStr = nil;
                if ([BayunSDK respondsToSelector:@selector(userFacingMessageForBayunError:)]) {
                    errorStr = [BayunSDK userFacingMessageForBayunError:errorCode];
                }
                if (errorStr.length == 0 || [errorStr isEqualToString:@"Something Went Wrong"]) {
                    errorStr = [Utilities errorStringForBayunError:errorCode];
                }
                [self showErrorMessage:errorStr];
            });
        }];
        return;
    }

    __weak typeof(self) weakSelf = self;
    weakSelf.pendingLoginOrgName = orgName;
    weakSelf.pendingLoginOrgMemberId = orgMemberId;
    [[BayunSDK sharedInstance] signInWithOrgName:orgName
                                              orgMemberId:orgMemberId
                                                  success:^{
        dispatch_async(dispatch_get_main_queue(), ^{
            [weakSelf completeSuccessfulBayunLoginWithOrgName:orgName orgMemberId:orgMemberId];
        });
    } failure:^(BayunError errorCode) {
        dispatch_async(dispatch_get_main_queue(), ^{
            [weakSelf hideAuthLoader];
            NSString *errorStr = nil;
            if ([BayunSDK respondsToSelector:@selector(userFacingMessageForBayunError:)]) {
                errorStr = [BayunSDK userFacingMessageForBayunError:errorCode];
            }
            if (errorStr.length == 0 || [errorStr isEqualToString:@"Something Went Wrong"]) {
                errorStr = [Utilities errorStringForBayunError:errorCode];
            }
            NSLog(@"[SignIn] passwordless login failure code=%ld msg=%@", (long)errorCode, errorStr);
            [weakSelf showErrorMessage:errorStr];
        });
    } questions:^(NSArray *_Nonnull questions) {
        dispatch_async(dispatch_get_main_queue(), ^{
            [weakSelf hideAuthLoader];
            weakSelf.cachedSecurityQuestionsForLogin = questions;
            void (^presentQuestions)(void) = ^{
                weakSelf.pendingLoginQuestionsPresentation = nil;
                [weakSelf presentBayunLoginCredentialsWithQuestionsFromServer:questions
                                                          fallbackQuestions:nil
                                                    passphrasePathAvailable:YES
                                                        startWithPassphrase:NO];
            };
            weakSelf.pendingLoginQuestionsPresentation = presentQuestions;
            dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(0.1 * NSEC_PER_SEC)),
                           dispatch_get_main_queue(), ^{
                if (weakSelf.pendingLoginQuestionsPresentation) {
                    weakSelf.pendingLoginQuestionsPresentation();
                }
            });
        });
    } passphrase:^{
        dispatch_async(dispatch_get_main_queue(), ^{
            [weakSelf hideAuthLoader];
            weakSelf.pendingLoginQuestionsPresentation = nil;
            [weakSelf presentBayunLoginCredentialsWithQuestionsFromServer:@[]
                                                      fallbackQuestions:weakSelf.cachedSecurityQuestionsForLogin
                                                passphrasePathAvailable:YES
                                                    startWithPassphrase:YES];
        });
    }];
}

- (IBAction)signInPressed:(id)sender {
    (void)sender;
    AWSCognitoIdentityUserPool *pool = [AWSCognitoIdentityUserPool CognitoIdentityUserPoolForKey:@"UserPool"];
    if (self.signInWithBayunOnly) {
        __weak typeof(self) weakSelf = self;
        [self showAuthLoaderWithStatus:@"Signing in..." then:^{
            [weakSelf startBayunLoginAfterLoaderVisible];
        }];
        return;
    }
    __weak typeof(self) weakSelf = self;
    [self showAuthLoaderWithStatus:@"Signing in..." then:^{
        [[SecureAuthentication sharedInstance] signInPool:pool
                                                 username:weakSelf.username.text
                                                 password:weakSelf.password.text
                                                withBlock:^id _Nullable(AWSTask<AWSCognitoIdentityUserSession *> *_Nonnull task) {
            dispatch_async(dispatch_get_main_queue(), ^{
                [weakSelf hideAuthLoader];
                NSError *error = task.error;
                if (error) {
                    if ([[error.userInfo valueForKey:@"NSLocalizedDescription"] isEqualToString:kErrorMsgDevicePasscodeNotSet]) {
                        [weakSelf showErrorMessage:kErrorMsgDevicePasscodeNotSet];
                    } else if ([[error.userInfo valueForKey:@"NSLocalizedDescription"] isEqualToString:kErrorMsgInvalidAnswers]) {
                        [weakSelf showErrorMessage:kErrorMsgInvalidAnswers];
                    } else if ([error.userInfo valueForKey:@"message"] != nil) {
                        [weakSelf showErrorMessage:[error.userInfo valueForKey:@"message"]];
                    } else {
                        [weakSelf showErrorMessage:[error.userInfo valueForKey:@"NSLocalizedDescription"]];
                    }
                } else {
                    weakSelf.usernameText = nil;
                    [[NSUserDefaults standardUserDefaults] setInteger:BayunEncryptionPolicyDefault forKey:kSelectedEncryptionPolicy];
                    [[NSUserDefaults standardUserDefaults] synchronize];
                    [BayunMeetShellViewController installAsRootFromViewController:weakSelf];
                }
            });
            return nil;
        }];
    }];
}

- (void)showErrorMessage:(NSString *)errorMessage {
    NSString *msg = [errorMessage stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
    if (msg.length == 0) {
        msg = kErrorMsgSomethingWentWrong;
    }
    NSLog(@"[SignIn] alert: %@", msg);
    [[[UIAlertView alloc] initWithTitle:@""
                                message:msg
                               delegate:nil
                      cancelButtonTitle:nil
                      otherButtonTitles:@"OK", nil] show];
}

- (IBAction)changeCompanyButtonIsPressed:(id)sender {
    [self showCompanyAlertViewWithDefaultCompanyName:self.defaultCompanyName];
}

- (void)showCompanyAlertViewWithDefaultCompanyName:(NSString *)companyName {
    [self.username resignFirstResponder];
    [self.password resignFirstResponder];
    DLAVAlertView *alertView = [[DLAVAlertView alloc] initWithTitle:nil
                                                            message:nil
                                                           delegate:nil
                                                  cancelButtonTitle:nil
                                                  otherButtonTitles:@"Done", nil];
    alertView.alertViewStyle = DLAVAlertViewStyleDefault;

    UIView *contentView = [[UIView alloc] initWithFrame:CGRectMake(0.0, 0.0, 200.0, 80.0)];

    CGRect companyNameLabelFrame = CGRectMake(0.0, 0.0, 200.0, 40.0);
    UILabel *companyLabel = [[UILabel alloc] initWithFrame:companyNameLabelFrame];
    companyLabel.text = @"Organization name";
    companyLabel.textAlignment = NSTextAlignmentCenter;

    CGRect companyNameTextFieldFrame = CGRectMake(0.0, 50.0, 200.0, 25.0);
    UITextField *companyNameTextfield = [[UITextField alloc] initWithFrame:companyNameTextFieldFrame];
    companyNameTextfield.borderStyle = UITextBorderStyleBezel;
    companyNameTextfield.layer.cornerRadius = 3.0f;
    companyNameTextfield.layer.borderColor = (__bridge CGColorRef _Nullable)([UIColor grayColor]);
    companyNameTextfield.delegate = self;
    companyNameTextfield.textAlignment = NSTextAlignmentCenter;
    companyNameTextfield.text = companyName;

    [contentView addSubview:companyLabel];
    [contentView addSubview:companyNameTextfield];

    DLAVAlertViewTheme *theme = [DLAVAlertViewTheme defaultTheme];
    theme.backgroundColor = [UIColor whiteColor];
    [alertView applyTheme:theme];
    alertView.contentView = contentView;

    __weak typeof(self) weakSelf = self;
    [alertView showWithCompletion:^(DLAVAlertView *alertView, NSInteger buttonIndex) {
        (void)alertView;
        (void)buttonIndex;
        if (companyNameTextfield.text && ![companyNameTextfield.text isEqualToString:@""]) {
            weakSelf.defaultCompanyName = companyNameTextfield.text;
            if (weakSelf.explicitCompanyField) {
                weakSelf.explicitCompanyField.text = companyNameTextfield.text;
            }
            [[NSUserDefaults standardUserDefaults] setValue:[companyNameTextfield.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceCharacterSet]] forKey:kOrg];
            [[NSUserDefaults standardUserDefaults] setValue:[companyNameTextfield.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceCharacterSet]] forKey:kCompany];
            [[NSUserDefaults standardUserDefaults] synchronize];
            [[SecureAuthentication sharedInstance] setCompanyName:companyNameTextfield.text];
        } else {
            [SVProgressHUD showErrorWithStatus:@"Company name cannot be nil"];
            [weakSelf performSelector:@selector(showCompanyAlertViewWithDefaultCompanyName:) withObject:@"" afterDelay:5];
        }
    }];
}

- (void)getPasswordAuthenticationDetails:(AWSCognitoIdentityPasswordAuthenticationInput *)authenticationInput passwordAuthenticationCompletionSource:(AWSTaskCompletionSource<AWSCognitoIdentityPasswordAuthenticationDetails *> *)passwordAuthenticationCompletionSource {
    self.passwordAuthenticationCompletion = passwordAuthenticationCompletionSource;
    dispatch_async(dispatch_get_main_queue(), ^{
        if (!self.usernameText) {
            self.usernameText = authenticationInput.lastKnownUsername;
        }
    });
}

#pragma mark - Textfield Delegate Methods

- (BOOL)textFieldShouldReturn:(UITextField *)textField {
    if (textField == self.guestRoomField) {
        [textField resignFirstResponder];
        [self hideKeyboard];
        [self joinAsGuestTapped];
        return NO;
    }
    if (textField == self.loginEmailField) {
        if (self.username && !self.username.hidden && self.username.superview) {
            [self.username becomeFirstResponder];
        } else {
            [self hideKeyboard];
        }
        return NO;
    }
    if (textField == self.username) {
        if (self.password && !self.password.hidden && self.password.superview) {
            [self.password becomeFirstResponder];
        } else {
            [self hideKeyboard];
        }
        return NO;
    }
    if (textField == self.password || textField == self.explicitCompanyField) {
        [self hideKeyboard];
        return NO;
    }
    [self hideKeyboard];
    return NO;
}

- (IBAction)loginWithPwdButton:(id)sender {
    (void)sender;
}

@end
