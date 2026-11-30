//
// Copyright 2014-2016 Amazon.com,
// Inc. or its affiliates. All Rights Reserved.
//
// Licensed under the Amazon Software License (the "License").
// You may not use this file except in compliance with the
// License. A copy of the License is located at
//
//     http://aws.amazon.com/asl/
//
// or in the "license" file accompanying this file. This file is
// distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR
// CONDITIONS OF ANY KIND, express or implied. See the License
// for the specific language governing permissions and
// limitations under the License.
//

#import "SignUpViewController.h"
#import "BayunMeetShellViewController.h"
#import "AWSCognitoIdentityProvider.h"
#import "ConfirmSignUpViewController.h"
#import "AWSCognitoIdentityUserPool.h"
#import "DLAVAlertViewTheme.h"
#import "DLAVAlertView.h"
#import "SecureAuthentication.h"
#import <BayunSDK/BayunSDK.h>
#import <BayunSDK/BayunSessionCoordinator.h>
#import <BayunSDK/BayunSdkPrefs.h>
#import <BayunSDK/SecurityQuestionAnswerWrapper.h>
#import "SignInViewController.h"
#import "BayunEmailOrgExtract.h"
#import "Constants.h"
#import "Utilities.h"
#import "BayunS3AuthFormChrome.h"
#import "BayunAppCredentials.h"
#import "BayunAccountRegistry.h"

@interface SignUpViewController () <UITextFieldDelegate>
@property (weak, nonatomic) IBOutlet UILabel *passwordLabel;
@property (strong, nonatomic) IBOutlet UIButton *signUpButton;
@property (weak, nonatomic) IBOutlet UIButton *setCompanyButton;

@property (strong, nonatomic) IBOutlet UITextField *username;
@property (strong, nonatomic) IBOutlet UITextField *password;
@property (weak, nonatomic) IBOutlet UITextField *phone;
@property (strong, nonatomic) IBOutlet UITextField *email;

@property (weak, nonatomic) IBOutlet UIButton *registerWithPwdBtn;
@property (weak, nonatomic) IBOutlet UIButton *registerWithBayunOnlyBtn;

@property (nonatomic, strong) AWSCognitoIdentityUserPool * pool;
@property (nonatomic, strong) NSString* sentTo;
@property (strong,nonatomic) NSString *defaultCompanyName;


@property (nonatomic, assign) BOOL registerBayunWithPwd;
@property (nonatomic, assign) BOOL registerWithBayunOnly;

@property (weak, nonatomic) IBOutlet UIView *userNameView;
@property (weak, nonatomic) IBOutlet UIView *passwordView;
@property (weak, nonatomic) IBOutlet UIView *phoneView;
@property (weak, nonatomic) IBOutlet UIView *emailView;


@property (weak, nonatomic) IBOutlet NSLayoutConstraint *emailUsernameConstraint;
@property (weak, nonatomic) IBOutlet NSLayoutConstraint *emailPasswordConstraint;

@property (weak, nonatomic) IBOutlet NSLayoutConstraint *signUpEmailSpacingConstraint;
@property (weak, nonatomic) IBOutlet NSLayoutConstraint *signupPasswordSpacingConstraint;

// Store callbacks for passwordless registration completion
@property (nonatomic, copy) void (^passwordlessRegistrationSuccess)(void);
@property (nonatomic, copy) void (^passwordlessRegistrationFailure)(BayunError);

@property (nonatomic, copy) NSString *pendingRegistrationSessionId;
@property (nonatomic, copy) NSString *pendingRegistrationCompany;
@property (nonatomic, copy) NSString *pendingRegistrationMemberId;
@property (nonatomic, copy) NSString *pendingRegistrationEmail;
@property (nonatomic, copy) NSArray<SecurityQuestionAnswerWrapper *> *pendingRegistrationQuestions;
@property (nonatomic, assign) NSInteger pendingRegistrationTotalQuestions;
@property (nonatomic, assign) NSInteger pendingRegistrationMinimumCorrectQuestions;

@property (nonatomic, strong) UIStackView *bayunRegOptionsStack;
@property (nonatomic, strong) UISwitch *setOrgSwitch;
@property (nonatomic, strong) UISwitch *keepSignedInSwitch;
@property (nonatomic, strong) UISwitch *biometricLoginSwitch;
@property (nonatomic, strong) UISwitch *registerWithPasscodeSwitch;
@property (nonatomic, strong) UITextField *explicitOrgField;
@property (nonatomic, strong) UIScrollView *authScrollView;
@property (nonatomic, strong) UIView *formCard;
@property (nonatomic, strong) UIStackView *formStack;
@property (nonatomic, strong) UIView *emailBox;
@property (nonatomic, strong) UIView *explicitOrgBox;
@property (nonatomic, strong) UIView *usernameBox;
@property (nonatomic, strong) UIView *passwordBox;
@property (nonatomic, strong) UIView *setOrgRow;
@property (nonatomic, strong) UIView *keepSignedInRow;
@property (nonatomic, strong) UIView *biometricLoginRow;
@property (nonatomic, strong) UIView *passcodeSwitchRow;
@property (nonatomic, assign) BOOL didInstallBayunRegStack;
@property (nonatomic, strong) NSLayoutConstraint *passwordViewHeightConstraint;
@property (nonatomic, strong) NSLayoutConstraint *userNameViewHeightConstraint;
@property (nonatomic, strong) NSLayoutConstraint *passwordHeightConstraint;
@property (nonatomic, strong) UIView *authLoadingOverlay;

@end

@implementation SignUpViewController

- (void)viewDidLoad {
  [super viewDidLoad];
  self.pool = [AWSCognitoIdentityUserPool CognitoIdentityUserPoolForKey:@"UserPool"];
  self.defaultCompanyName = kDefaultOrgName;
  UITapGestureRecognizer *tap = [[UITapGestureRecognizer alloc] initWithTarget:self action:@selector(dismissKeyboard)];
  [self.view addGestureRecognizer:tap];

  self.registerBayunWithPwd = NO;
  self.registerWithBayunOnly = YES;
  [self.registerWithPwdBtn setSelected:NO];
  [self.registerWithBayunOnlyBtn setSelected:YES];
  self.registerWithPwdBtn.hidden = YES;
  self.registerWithBayunOnlyBtn.hidden = YES;
  self.setCompanyButton.hidden = YES;
  self.phoneView.hidden = YES;

  self.password.placeholder = @"Passcode";
  self.password.keyboardType = UIKeyboardTypeASCIICapable;
  self.password.secureTextEntry = YES;
  self.password.autocorrectionType = UITextAutocorrectionTypeNo;
  self.password.autocapitalizationType = UITextAutocapitalizationTypeNone;
  self.email.placeholder = @"Email Address";
  self.email.keyboardType = UIKeyboardTypeEmailAddress;
  self.username.placeholder = @"Member ID";

  self.passwordViewHeightConstraint = [self.passwordView.heightAnchor constraintEqualToConstant:50];
  self.passwordViewHeightConstraint.active = YES;
  self.userNameViewHeightConstraint = [self.userNameView.heightAnchor constraintEqualToConstant:50];
  self.userNameViewHeightConstraint.active = YES;

  [self hideLegacyRegisterLabels];
  [self installModernRegisterLayout];
  [self updateUIConstraints];
  UIImage *settingsCog = nil;
  if (@available(iOS 13.0, *)) {
    UIImageSymbolConfiguration *cfg =
        [UIImageSymbolConfiguration configurationWithPointSize:20 weight:UIImageSymbolWeightRegular];
    settingsCog = [UIImage systemImageNamed:@"gearshape" withConfiguration:cfg];
  }
  if (!settingsCog) {
    settingsCog = [[UIImage imageNamed:@"settings_cog"] imageWithRenderingMode:UIImageRenderingModeAlwaysTemplate];
  }
  UIBarButtonItem *settingsItem =
      [[UIBarButtonItem alloc] initWithImage:settingsCog
                                       style:UIBarButtonItemStylePlain
                                      target:self
                                      action:@selector(bayunAppCredentialsSettingsTapped:)];
  settingsItem.tintColor = [UIColor colorWithRed:0x66 / 255.0 green:0x70 / 255.0 blue:0x85 / 255.0 alpha:1.0];
  settingsItem.accessibilityIdentifier = @"bayun_register_settings";
  self.navigationItem.rightBarButtonItem = settingsItem;
}

- (void)bayunAppCredentialsSettingsTapped:(id)sender {
  (void)sender;
  [BayunAppCredentials presentSettingsFromViewController:self];
}

- (void)hideLegacyRegisterLabels {
  for (UIView *v in self.view.subviews) {
    if ([v isKindOfClass:[UILabel class]]) {
      UILabel *lab = (UILabel *)v;
      if ([lab.text containsString:@"Bayun Only"] || [lab.text containsString:@"Bayun With"]) {
        lab.hidden = YES;
      }
    }
  }
  for (UIView *container in @[ self.emailView, self.userNameView, self.passwordView ]) {
    for (UIView *sub in container.subviews) {
      if ([sub isKindOfClass:[UILabel class]]) {
        sub.hidden = YES;
      }
    }
  }
  if (self.passwordLabel) {
    self.passwordLabel.hidden = YES;
  }
}

- (void)installModernRegisterLayout {
  if (self.formCard) {
    return;
  }
  [BayunS3AuthFormChrome applyPageBackgroundToView:self.view];
  self.authScrollView = [BayunS3AuthFormChrome makeScrollViewInView:self.view];
  self.formCard = [BayunS3AuthFormChrome makeCardContainer];
  self.formStack = [BayunS3AuthFormChrome makeVerticalFormStack];
  [self.authScrollView addSubview:self.formCard];
  [self.formCard addSubview:self.formStack];

  [BayunS3AuthFormChrome releaseStoryboardLayoutForView:self.email];
  [BayunS3AuthFormChrome releaseStoryboardLayoutForView:self.username];
  [BayunS3AuthFormChrome releaseStoryboardLayoutForView:self.password];
  [BayunS3AuthFormChrome releaseStoryboardLayoutForView:self.signUpButton];
  [self.email removeFromSuperview];
  [self.username removeFromSuperview];
  [self.password removeFromSuperview];
  [self.signUpButton removeFromSuperview];

  UITextField *emailField = [BayunS3AuthFormChrome makeFormTextField];
  emailField.placeholder = @"Email Address";
  emailField.keyboardType = UIKeyboardTypeEmailAddress;
  emailField.autocapitalizationType = UITextAutocapitalizationTypeNone;
  emailField.autocorrectionType = UITextAutocorrectionTypeNo;
  emailField.delegate = self;
  [emailField addTarget:self action:@selector(onRegisterEmailChanged:) forControlEvents:UIControlEventEditingChanged];
  self.email = emailField;
  self.emailBox = [BayunS3AuthFormChrome boxedTextField:self.email];

  UITextField *userField = [BayunS3AuthFormChrome makeFormTextField];
  userField.placeholder = @"Member ID";
  userField.autocapitalizationType = UITextAutocapitalizationTypeNone;
  userField.autocorrectionType = UITextAutocorrectionTypeNo;
  userField.delegate = self;
  self.username = userField;
  self.usernameBox = [BayunS3AuthFormChrome boxedTextField:self.username];

  UITextField *passField = [BayunS3AuthFormChrome makeFormTextField];
  passField.placeholder = @"Passcode";
  passField.keyboardType = UIKeyboardTypeASCIICapable;
  passField.secureTextEntry = YES;
  passField.autocorrectionType = UITextAutocorrectionTypeNo;
  passField.autocapitalizationType = UITextAutocapitalizationTypeNone;
  passField.delegate = self;
  self.password = passField;
  self.passwordBox = [BayunS3AuthFormChrome boxedTextField:self.password];

  if (!self.explicitOrgField) {
    self.explicitOrgField = [BayunS3AuthFormChrome makeFormTextField];
    self.explicitOrgField.placeholder = @"Organization name";
    self.explicitOrgField.text = self.defaultCompanyName;
  }
  self.explicitOrgBox = [BayunS3AuthFormChrome boxedTextField:self.explicitOrgField];

  UIButton *registerButton = [UIButton buttonWithType:UIButtonTypeCustom];
  registerButton.translatesAutoresizingMaskIntoConstraints = NO;
  [registerButton addTarget:self action:@selector(signUp:) forControlEvents:UIControlEventTouchUpInside];
  self.signUpButton = registerButton;

  self.setOrgSwitch = [[UISwitch alloc] init];
  [self.setOrgSwitch addTarget:self action:@selector(onBayunRegOptionChanged:) forControlEvents:UIControlEventValueChanged];

  self.keepSignedInSwitch = [[UISwitch alloc] init];
  BOOL keepDefault = [[NSUserDefaults standardUserDefaults] objectForKey:kBayunKeepMeSignedIn] == nil
                         ? YES
                         : [[NSUserDefaults standardUserDefaults] boolForKey:kBayunKeepMeSignedIn];
  self.keepSignedInSwitch.on = keepDefault;
  [self.keepSignedInSwitch addTarget:self action:@selector(onKeepMeSignedInChanged:) forControlEvents:UIControlEventValueChanged];

  self.biometricLoginSwitch = [[UISwitch alloc] init];
  BOOL bioDefault = [[NSUserDefaults standardUserDefaults] boolForKey:kBayunBiometricLogin];
  self.biometricLoginSwitch.on = keepDefault && bioDefault;
  self.biometricLoginSwitch.enabled = keepDefault;

  self.registerWithPasscodeSwitch = [[UISwitch alloc] init];
  [self.registerWithPasscodeSwitch addTarget:self action:@selector(onRegisterPasscodeSwitchChanged:) forControlEvents:UIControlEventValueChanged];

  self.setOrgRow = [BayunS3AuthFormChrome switchRowWithLabel:@"Set org name & member ID"
                                              switchControl:self.setOrgSwitch];
  self.keepSignedInRow = [BayunS3AuthFormChrome switchRowWithLabel:@"Keep Me Signed In"
                                                    switchControl:self.keepSignedInSwitch];
  self.biometricLoginRow = [BayunS3AuthFormChrome switchRowWithLabel:@"Biometric Login"
                                                       switchControl:self.biometricLoginSwitch];
  self.passcodeSwitchRow = [BayunS3AuthFormChrome switchRowWithLabel:@"Register Agentic Member"
                                                      switchControl:self.registerWithPasscodeSwitch];

  [BayunS3AuthFormChrome stylePrimaryButton:self.signUpButton title:@"REGISTER"];

  [BayunS3AuthFormChrome pinFormCard:self.formCard
                           formStack:self.formStack
                        inScrollView:self.authScrollView
                         topConstant:24];

  self.setOrgSwitch.on = NO;
  self.registerWithPasscodeSwitch.on = NO;
  self.bayunRegOptionsStack = self.formStack;
  self.didInstallBayunRegStack = YES;

  for (UIView *v in [self.view.subviews copy]) {
    if (v == self.authScrollView || v == self.formCard) {
      continue;
    }
    [v removeFromSuperview];
  }
  self.emailView.hidden = YES;
  self.userNameView.hidden = YES;
  self.passwordView.hidden = YES;
  [self rebuildRegisterStack];
  [self installAccessibilityIdentifiersForUITests];
  if (!self.authLoadingOverlay) {
    self.authLoadingOverlay = [BayunS3AuthFormChrome attachLoadingOverlayToView:self.view];
  }
}

- (void)showAuthLoaderWithStatus:(NSString *)status then:(void (^)(void))work {
  [self.view endEditing:YES];
  self.signUpButton.enabled = NO;
  [BayunS3AuthFormChrome showLoadingOverlay:self.authLoadingOverlay status:status thenRun:work];
}

- (void)hideAuthLoader {
  [BayunS3AuthFormChrome hideLoadingOverlay:self.authLoadingOverlay];
  self.signUpButton.enabled = YES;
}

- (void)installAccessibilityIdentifiersForUITests {
  self.email.accessibilityIdentifier = @"editTextRegEmail";
  self.username.accessibilityIdentifier = @"editTextRegUserId";
  self.password.accessibilityIdentifier = @"editTextRegUserPassword";
  self.explicitOrgField.accessibilityIdentifier = @"editTextRegOrgName";
  self.signUpButton.accessibilityIdentifier = @"signUp";
  self.setOrgSwitch.accessibilityIdentifier = @"switch_reg_set_org";
  self.registerWithPasscodeSwitch.accessibilityIdentifier = @"chb_reg_type";
}

- (void)waitForBayunSDKInitializedWithTimeout:(NSTimeInterval)timeout
                                   completion:(void (^)(BOOL ready))completion {
  if ([[BayunSDK sharedInstance] appId].length > 0) {
    completion(YES);
    return;
  }
  dispatch_async(dispatch_get_global_queue(DISPATCH_QUEUE_PRIORITY_DEFAULT, 0), ^{
    NSDate *deadline = [NSDate dateWithTimeIntervalSinceNow:timeout];
    BOOL ready = NO;
    while ([[NSDate date] compare:deadline] == NSOrderedAscending) {
      if ([[BayunSDK sharedInstance] appId].length > 0) {
        ready = YES;
        break;
      }
      [NSThread sleepForTimeInterval:0.1];
    }
    dispatch_async(dispatch_get_main_queue(), ^{
      completion(ready);
    });
  });
}

- (void)onBayunRegOptionChanged:(UISwitch *)sender {
  (void)sender;
  if (self.setOrgSwitch.isOn) {
    [self seedExplicitOrgFieldsFromEmail];
  }
  [self updateUIConstraints];
}

- (void)onRegisterEmailChanged:(UITextField *)sender {
  (void)sender;
  BOOL hasEmail = self.email.text.length > 0;
  self.setOrgSwitch.enabled = hasEmail;
  if (!hasEmail && self.setOrgSwitch.isOn) {
    self.setOrgSwitch.on = NO;
    [self updateUIConstraints];
  }
}

- (void)onRegisterPasscodeSwitchChanged:(UISwitch *)sender {
  self.registerBayunWithPwd = sender.isOn;
  [self updateUIConstraints];
}

/// Seed set-org from email. Prefer full domain (e.g. org17.com) so first-SA
/// email-domain == org; fall back to first label only when domain has no dot.
- (void)seedExplicitOrgFieldsFromEmail {
  NSString *email = [self.email.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
  if (email.length == 0) {
    return;
  }
  NSString *derivedOrg = nil;
  NSString *derivedMem = nil;
  [BayunEmailOrgExtract orgName:&derivedOrg orgMemberId:&derivedMem fromEmail:email];
  if (derivedOrg.length > 0) {
    self.explicitOrgField.text = derivedOrg;
  }
  if (derivedMem.length > 0) {
    self.username.text = derivedMem;
  } else {
    NSString *lower = [email lowercaseString];
    if ([lower hasSuffix:@"#skip"]) {
      lower = [lower substringToIndex:lower.length - 5];
    }
    NSString *local = [[lower componentsSeparatedByString:@"@"] firstObject] ?: @"";
    if (local.length > 0) {
      self.username.text = local;
    }
  }
}

- (void)applyRegisterEmailOrgMemberAutofill {
  [self seedExplicitOrgFieldsFromEmail];
}

- (BOOL)resolveBayunRegistrationCompany:(NSString *__strong *)companyOut
                             memberId:(NSString *__strong *)memberOut
                                email:(NSString *__strong *)emailOut
                                error:(NSString *__strong *)errOut {
  // Keep switch enabled in sync with email; UITests can set text without EditingChanged.
  BOOL hasEmail = self.email.text.length > 0;
  if (self.setOrgSwitch) {
    self.setOrgSwitch.enabled = hasEmail;
  }
  NSString *em = [self.email.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
  if (em.length == 0) {
    *errOut = @"Enter your email address.";
    return NO;
  }
  *emailOut = em;

  NSString *co = [self.explicitOrgField.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
  NSString *mem = [self.username.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
  // UITest can fill org/member while the set-org switch state does not fire ValueChanged.
  if (co.length > 0 && mem.length > 0) {
    *companyOut = co;
    *memberOut = mem;
    self.defaultCompanyName = co;
    return YES;
  }

  if (self.setOrgSwitch != nil && self.setOrgSwitch.isOn) {
    if (co.length == 0 || mem.length == 0) {
      *errOut = @"Enter organization name and member ID.";
      return NO;
    }
    *companyOut = co;
    *memberOut = mem;
    self.defaultCompanyName = co;
    return YES;
  }

  NSString *derivedOrg = nil;
  NSString *derivedMem = nil;
  [BayunEmailOrgExtract orgName:&derivedOrg orgMemberId:&derivedMem fromEmail:em];
  if (derivedOrg.length == 0 || derivedMem.length == 0) {
    *errOut = @"Could not derive org from that email. Turn on “Set org name & member ID” and enter them.";
    return NO;
  }
  *companyOut = derivedOrg;
  *memberOut = derivedMem;
  self.defaultCompanyName = derivedOrg;
  return YES;
}

-(void)dismissKeyboard
{
  [self.view endEditing:true];
}

- (void) viewWillAppear:(BOOL)animated {
  [super viewWillAppear:animated];
  [self.navigationController setNavigationBarHidden:NO];
}

- (IBAction)changeCompanyButtonIsPressed:(id)sender {
  [self showCompanyAlertViewWithDefaultCompanyName:self.defaultCompanyName];
}

- (void) showCompanyAlertViewWithDefaultCompanyName :(NSString*)companyName {
  DLAVAlertView *alertView = [[DLAVAlertView alloc] initWithTitle:nil
                                                          message:nil
                                                         delegate:nil
                                                cancelButtonTitle:nil
                                                otherButtonTitles:@"Done", nil];
  alertView.alertViewStyle = DLAVAlertViewStyleDefault;
  
  UIView *contentView = [[UIView alloc] initWithFrame:CGRectMake(0.0, 0.0, 200.0, 80.0)];
  
  CGRect companyNameLabelFrame = CGRectMake(0.0, 0.0, 200.0, 40.0);
  UILabel *companyLabel = [[UILabel alloc] initWithFrame:companyNameLabelFrame];
  companyLabel.text = @"Company Name";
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
  
  [alertView showWithCompletion:^(DLAVAlertView *alertView, NSInteger buttonIndex) {
    //if (buttonIndex == 1) {
    if (companyNameTextfield.text && ![companyNameTextfield.text isEqualToString:@""]) {
      NSLog(@"company name : %@",companyNameTextfield.text);
      self.defaultCompanyName = companyNameTextfield.text;
      if (self.explicitOrgField) {
        self.explicitOrgField.text = companyNameTextfield.text;
      }
      [[SecureAuthentication sharedInstance] setCompanyName:companyNameTextfield.text];
    } else {
      [SVProgressHUD showErrorWithStatus:@"Company name cannot be nil"];
      [self performSelector:@selector(showCompanyAlertViewWithDefaultCompanyName:) withObject:@"" afterDelay:5];
    }
    //}
  }];
}

- (void)showErrorMessage:(NSString*)errorMessage {
  dispatch_async(dispatch_get_main_queue(), ^{
    NSString *msg = [errorMessage stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
    if (msg.length == 0) {
      msg = kErrorMsgSomethingWentWrong;
    }
    UIAlertController *alert = [UIAlertController alertControllerWithTitle:@""
                                                                   message:msg
                                                            preferredStyle:UIAlertControllerStyleAlert];
    [alert addAction:[UIAlertAction actionWithTitle:@"OK"
                                              style:UIAlertActionStyleDefault
                                            handler:nil]];
    [self presentViewController:alert animated:YES completion:nil];
  });
}

- (void)precheckBayunMemberExistsForCompany:(NSString *)companyName
                                   memberId:(NSString *)memberId
                                 completion:(void (^)(BOOL canProceed, NSString * _Nullable message))completion {
  NSString *base = kBayunBaseURL ?: @"";
  if (base.length == 0 || companyName.length == 0 || memberId.length == 0) {
    if (completion) completion(YES, nil); // fail-open
    return;
  }
  NSString *trimmed = [base hasSuffix:@"/"] ? [base substringToIndex:base.length - 1] : base;
  NSString *urlString = [NSString stringWithFormat:@"%@/lms/memberInfo", trimmed];
  NSURL *url = [NSURL URLWithString:urlString];
  if (!url) {
    if (completion) completion(YES, nil); // fail-open
    return;
  }

  NSMutableDictionary *payload = [@{
    @"orgName": companyName,
    @"orgMemberId": memberId,
    @"companyName": companyName,
    @"companyEmployeeId": memberId,
    @"isRegister": @NO,
    @"isAutoCreateEnabled": @NO
  } mutableCopy];
  payload[@"emailAddress"] = [NSNull null];

  NSError *jsonErr = nil;
  NSData *body = [NSJSONSerialization dataWithJSONObject:payload options:0 error:&jsonErr];
  if (!body || jsonErr) {
    if (completion) completion(YES, nil); // fail-open
    return;
  }

  NSMutableURLRequest *req = [NSMutableURLRequest requestWithURL:url];
  req.HTTPMethod = @"POST";
  req.HTTPBody = body;
  req.timeoutInterval = 20.0;
  [req setValue:@"application/json" forHTTPHeaderField:@"Content-Type"];
  if ([BayunAppCredentials resolvedAppId].length) [req setValue:[BayunAppCredentials resolvedAppId] forHTTPHeaderField:@"application_id"];
  if ([BayunAppCredentials resolvedAppSecret].length) [req setValue:[BayunAppCredentials resolvedAppSecret] forHTTPHeaderField:@"app_secret"];

  NSURLSessionDataTask *task = [[NSURLSession sharedSession] dataTaskWithRequest:req
                                                                completionHandler:^(NSData * _Nullable data, NSURLResponse * _Nullable response, NSError * _Nullable error) {
    // Any probe error should not block registration.
    if (error) {
      if (completion) completion(YES, nil);
      return;
    }
    NSInteger code = 0;
    if ([response isKindOfClass:[NSHTTPURLResponse class]]) {
      code = ((NSHTTPURLResponse *)response).statusCode;
    }
    // 200 means member/org exists (probe is login-like path); block register to avoid native crash on duplicate.
    if (code == 200) {
      if (completion) completion(NO, @"Org/member already exists. Please sign in.");
      return;
    }
    if (completion) completion(YES, nil);
  }];
  [task resume];
}


#pragma mark - Navigation

-(void)rebuildRegisterStack {
  if (!self.formStack) {
    return;
  }
  BOOL explicitOrg = self.setOrgSwitch.isOn;
  BOOL showPwd = self.registerBayunWithPwd;
  NSMutableArray<UIView *> *rows = [NSMutableArray array];
  [rows addObject:self.emailBox];
  if (explicitOrg) {
    [rows addObject:self.explicitOrgBox];
    [rows addObject:self.usernameBox];
  }
  if (showPwd) {
    [rows addObject:self.passwordBox];
  }
  [rows addObject:self.setOrgRow];
  [rows addObject:self.keepSignedInRow];
  [rows addObject:self.biometricLoginRow];
  [rows addObject:self.passcodeSwitchRow];
  [rows addObject:self.signUpButton];
  [BayunS3AuthFormChrome setStack:self.formStack arrangedViews:rows];
  UIView *lastField = showPwd ? self.passwordBox : (explicitOrg ? self.usernameBox : self.emailBox);
  [BayunS3AuthFormChrome applyLoginFormSpacingOnStack:self.formStack
                                            lastField:lastField
                                           lastSwitch:self.passcodeSwitchRow
                                          loginButton:self.signUpButton];
}

- (void)onKeepMeSignedInChanged:(UISwitch *)sender {
  BOOL keepOn = sender.isOn;
  self.biometricLoginSwitch.enabled = keepOn;
  if (!keepOn) {
    self.biometricLoginSwitch.on = NO;
  }
}

-(void)updateUIConstraints {
  if (!self.formStack) {
    return;
  }
  BOOL bayun = self.registerWithBayunOnly;
  self.formStack.hidden = !bayun;
  self.keepSignedInSwitch.enabled = bayun;
  self.registerWithPasscodeSwitch.enabled = bayun;

  BOOL hasEmail = self.email.text.length > 0;
  self.setOrgSwitch.enabled = hasEmail;

  if (bayun) {
    BOOL explicitOrg = self.setOrgSwitch.isOn;
    self.username.placeholder = explicitOrg ? @"Member ID" : @"";
  } else {
    self.emailView.hidden = NO;
    self.phoneView.hidden = NO;
    self.passwordView.hidden = NO;
    self.userNameView.hidden = NO;
    self.passwordViewHeightConstraint.constant = 50;
    self.userNameViewHeightConstraint.constant = 50;
    self.signUpEmailSpacingConstraint.priority = 999;
    self.emailPasswordConstraint.priority = 999;
    self.emailUsernameConstraint.priority = 500;
    self.signupPasswordSpacingConstraint.priority = 500;
  }
  [self rebuildRegisterStack];
  [self.view layoutIfNeeded];
}

- (void)completeBayunRegistrationLoginAndOpenHomeWithOrg:(NSString *)orgName orgMemberId:(NSString *)orgMemberId {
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
  NSString *sessionId = [[BayunSDK sharedInstance] sessionId];
  BOOL keepSignedIn = self.keepSignedInSwitch ? self.keepSignedInSwitch.isOn : YES;
  BOOL biometricLogin = keepSignedIn && self.biometricLoginSwitch && self.biometricLoginSwitch.isOn;
  if (self.keepSignedInSwitch) {
    [[NSUserDefaults standardUserDefaults] setBool:keepSignedIn forKey:kBayunKeepMeSignedIn];
  }
  [[NSUserDefaults standardUserDefaults] setBool:biometricLogin forKey:kBayunBiometricLogin];
  if (keepSignedIn) {
    [BayunAccountRegistry upsertAccountWithSessionId:sessionId
                                             orgName:orgName
                                         orgMemberId:orgMemberId
                                        staySignedIn:YES];
    [[NSUserDefaults standardUserDefaults] setBool:YES forKey:kIsUserLoggedIn];
  } else {
    [[BayunSdkPrefs shared] removeObjectForKey:@"BayunSessionId"];
    [[NSUserDefaults standardUserDefaults] setBool:NO forKey:kIsUserLoggedIn];
    [BayunSessionCoordinator prepareForAdminPortal];
  }
  [[NSUserDefaults standardUserDefaults] setInteger:BayunEncryptionPolicyDefault forKey:kSelectedEncryptionPolicy];
  [[NSUserDefaults standardUserDefaults] synchronize];
  [[BayunSdkPrefs shared] synchronize];
  [BayunMeetShellViewController installAsRootFromViewController:self];
}

- (IBAction)registerWithBayunOnlyBtnIsPressed:(UIButton*)sender {
  if (sender.isSelected) {
    self.registerWithBayunOnly = false;
  } else {
    self.registerWithBayunOnly = true;
  }

  [sender setSelected:!sender.isSelected];
  [self updateUIConstraints];
}


- (IBAction)registerWithPwdBtnIsPressed:(UIButton *)sender {
  
  if (sender.isSelected) {
    self.registerBayunWithPwd = false;
  } else {
    self.registerBayunWithPwd = true;
  }
  
  [sender setSelected:!sender.isSelected];
  [self updateUIConstraints];
}

// In a storyboard-based application, you will often want to do a little preparation before navigation
- (void)prepareForSegue:(UIStoryboardSegue *)segue sender:(id)sender {
  if([@"confirmSignUpSegue" isEqualToString:segue.identifier]){
    ConfirmSignUpViewController *cvc = segue.destinationViewController;
    cvc.sentTo = self.sentTo;
    cvc.user = [self.pool getUser:self.username.text];
  }
}

- (IBAction)signUp:(id)sender {
  [self.view endEditing:YES];

  NSMutableArray * attributes = [NSMutableArray new];
//  AWSCognitoIdentityUserAttributeType * phone = [AWSCognitoIdentityUserAttributeType new];
//  phone.name = @"phone_number";
//  phone.value = self.phone.text;
  AWSCognitoIdentityUserAttributeType * email = [AWSCognitoIdentityUserAttributeType new];
  email.name = @"email";
  email.value = self.email.text;
  
//  if(![@"" isEqualToString:phone.value]){
//    [attributes addObject:phone];
//  }
  if(![@"" isEqualToString:email.value]){
    [attributes addObject:email];
  }
  
  if (self.registerWithBayunOnly && self.registerWithPasscodeSwitch) {
    self.registerBayunWithPwd = self.registerWithPasscodeSwitch.isOn;
    [self updateUIConstraints];
  }
  NSString *orgText = [self.explicitOrgField.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
  NSString *memberText = [self.username.text stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
  if (orgText.length > 0 && memberText.length > 0 && self.setOrgSwitch && !self.setOrgSwitch.isOn) {
    self.setOrgSwitch.on = YES;
    [self updateUIConstraints];
  }

  NSString *password = [self.password.text stringByTrimmingCharactersInSet:
                        [NSCharacterSet whitespaceAndNewlineCharacterSet]];
  if (password.length == 0) {
    password = [[NSProcessInfo processInfo].environment[@"BAYUN_PASSWORD"]
                stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]] ?: @"";
    if (password.length > 0) {
      self.password.text = password;
    }
  }
  //sign up the user
  if (self.registerWithBayunOnly) {
    __weak typeof(self) weakSelf = self;
    [self showAuthLoaderWithStatus:@"Signing up..." then:^{
    [weakSelf waitForBayunSDKInitializedWithTimeout:30.0 completion:^(BOOL ready) {
      if (!ready) {
        [weakSelf hideAuthLoader];
        [weakSelf showErrorMessage:@"Bayun SDK is still initializing. Please try again."];
        return;
      }
      NSString *freshPassword = [weakSelf.password.text stringByTrimmingCharactersInSet:
                                 [NSCharacterSet whitespaceAndNewlineCharacterSet]] ?: @"";
      if (freshPassword.length == 0) {
        freshPassword = [[NSProcessInfo processInfo].environment[@"BAYUN_PASSWORD"]
                         stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]] ?: @"";
        if (freshPassword.length > 0) {
          weakSelf.password.text = freshPassword;
        }
      }
      [weakSelf continueBayunSignUpWithPassword:freshPassword sender:sender];
    }];
    }];
    return;
  }

  [SVProgressHUD show];
  [[SecureAuthentication sharedInstance] signUp:self.pool
                                       username:self.username.text
                                       password:password
                                 userAttributes:attributes
                                 validationData:nil
                           registerBayunWithPwd:self.registerBayunWithPwd
                                      withBlock:^id _Nullable(AWSTask<AWSCognitoIdentityUserPoolSignUpResponse *> * _Nonnull task) {
    
    NSLog(@"Successful signUp user: %@",task.result.user.username);
    dispatch_async(dispatch_get_main_queue(), ^{
      [SVProgressHUD dismiss];
      if(task.error){
        [[[UIAlertView alloc] initWithTitle:task.error.userInfo[@"__type"]
                                    message:task.error.userInfo[@"message"]
                                   delegate:nil
                          cancelButtonTitle:@"Ok"
                          otherButtonTitles:nil] show];
      }else if(task.result.user.confirmedStatus != AWSCognitoIdentityUserStatusConfirmed){
        self.sentTo = task.result.codeDeliveryDetails.destination;
        [self performSegueWithIdentifier:@"confirmSignUpSegue" sender:sender];
      }
      else{
        [self.navigationController popToRootViewControllerAnimated:YES];
      }});
    return nil;
  }];
}

- (void)continueBayunSignUpWithPassword:(NSString *)password sender:(id)sender {
  (void)sender;
  // nil must become @"" — `[nil isEqualToString:@""]` is NO and incorrectly takes the password-register path.
  if (password == nil || [password isEqual:[NSNull null]]) {
    password = @"";
  }
  NSString *fromField = [self.password.text stringByTrimmingCharactersInSet:
                         [NSCharacterSet whitespaceAndNewlineCharacterSet]] ?: @"";
  if (fromField.length == 0) {
    fromField = [[NSProcessInfo processInfo].environment[@"BAYUN_PASSWORD"]
                   stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]] ?: @"";
  }
  if (fromField.length > 0) {
    password = fromField;
  }
  if (self.registerWithPasscodeSwitch.isOn) {
    self.registerBayunWithPwd = YES;
  }
  if (self.registerBayunWithPwd && password.length == 0) {
    [self hideAuthLoader];
    [self showErrorMessage:@"Please enter a passcode."];
    return;
  }

  NSString *resolvedCompany = nil;
  NSString *resolvedMember = nil;
  NSString *resolvedEmail = nil;
  NSString *resolveErr = nil;
  if (![self resolveBayunRegistrationCompany:&resolvedCompany
                                      memberId:&resolvedMember
                                         email:&resolvedEmail
                                         error:&resolveErr]) {
    [self hideAuthLoader];
    [self showErrorMessage:resolveErr];
    return;
  }

  __weak typeof(self) weakSelf = self;
  void (^successBlock)(void) = ^{
    dispatch_async(dispatch_get_main_queue(), ^{
      [weakSelf hideAuthLoader];
      [weakSelf completeBayunRegistrationLoginAndOpenHomeWithOrg:resolvedCompany orgMemberId:resolvedMember];
    });
  };

  if (password.length > 0) {
    [self precheckBayunMemberExistsForCompany:resolvedCompany
                                     memberId:resolvedMember
                                   completion:^(BOOL canProceed, NSString * _Nullable message) {
      dispatch_async(dispatch_get_main_queue(), ^{
        if (!canProceed) {
          [weakSelf hideAuthLoader];
          [weakSelf showErrorMessage:message ?: @"Org/member already exists. Please sign in."];
          return;
        }
        NSString *sessionId = [[NSUUID UUID] UUIDString];
        NSString *company = [resolvedCompany copy];
        NSString *member = [resolvedMember copy];
        NSString *emailForReg = [resolvedEmail copy];
        NSString *passcode = [password copy];
        [[BayunSDK sharedInstance] registerWithSessionId:sessionId
                                                 orgName:company
                                              orgMemberId:member
                                                 passcode:passcode
                                                 callback:^(BayunAuthResponseCode responseCode,
                                                            NSString *returnedSessionId,
                                                            NSError *error) {
          dispatch_async(dispatch_get_main_queue(), ^{
            [weakSelf hideAuthLoader];
            NSLog(@"[SignUp] password register callback code=%ld session=%@ err=%@",
                  (long)responseCode, returnedSessionId, error.localizedDescription);
            if (responseCode == BayunAuthResponseCodeSuccess) {
              successBlock();
              return;
            }
            if (responseCode == BayunAuthResponseCodeEmployeeAuthorizationPending) {
              [weakSelf showErrorMessage:[Utilities errorStringForBayunError:BayunErrorEmployeeAuthorizationIsPending]];
              return;
            }
              if (responseCode == BayunAuthResponseCodeEnableTwoFA ||
                  responseCode == BayunAuthResponseCodeVerifySecurityQuestions ||
                  responseCode == BayunAuthResponseCodeVerifyPassphrase) {
                // Android password register does not collect SQA in-app; UITest completes via login after provision.
                NSLog(@"[SignUp] password register paused for follow-up (code=%ld); dismiss HUD for login path",
                      (long)responseCode);
                return;
              }
            NSString *errorStr = [Utilities userFacingMessageForNSError:error
                                                      fallbackBayunError:BayunErrorSomethingWentWrong];
            [weakSelf showErrorMessage:errorStr];
          });
        }];
      });
    }];
  } else {
    NSString *email = resolvedEmail;
    NSString *username = resolvedMember;
    if (![email isEqual:[NSNull null]] && ![email isEqualToString:@""] &&
        ![username isEqual:[NSNull null]] && ![username isEqualToString:@""]) {
      self.passwordlessRegistrationSuccess = ^{
        successBlock();
      };
      self.passwordlessRegistrationFailure = ^(BayunError errorCode) {
        dispatch_async(dispatch_get_main_queue(), ^{
          [weakSelf hideAuthLoader];
          NSString *errorStr = [Utilities errorStringForBayunError:errorCode];
          if (errorStr == nil || errorStr.length == 0) {
            errorStr = @"Registration failed. Please try again.";
          }
          [weakSelf showErrorMessage:errorStr];
        });
      };
      [self startPasswordlessRegistrationPhaseOneWithCompany:resolvedCompany
                                                    memberId:username
                                                       email:email];
    } else {
      [self hideAuthLoader];
    }
  }
}

/**
 Ensure phone number starts with country code i.e. (+1)
 */
- (BOOL)textField:(UITextField *)textField shouldChangeCharactersInRange:(NSRange)range replacementString:(NSString *)string; {
  return YES;
}

#pragma mark - Bayun security credentials (SDK UI)

- (void)startPasswordlessRegistrationPhaseOneWithCompany:(NSString *)companyName
                                                memberId:(NSString *)memberId
                                                   email:(NSString *)email {
    self.pendingRegistrationCompany = companyName;
    self.pendingRegistrationMemberId = memberId;
    // Store clean email (strip #skip) for phase-two register after OTP.
    NSString *cleanEmail = email ?: @"";
    NSString *lowerEmail = [cleanEmail lowercaseString];
    if ([lowerEmail hasSuffix:@"#skip"]) {
        cleanEmail = [[cleanEmail substringToIndex:cleanEmail.length - 5]
                      stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
    }
    self.pendingRegistrationEmail = cleanEmail;
    self.pendingRegistrationSessionId = nil;
    self.pendingRegistrationQuestions = nil;
    self.pendingRegistrationTotalQuestions = 0;
    self.pendingRegistrationMinimumCorrectQuestions = 0;

    // Release always requires OTP. Debug skips OTP unless FORCE_EMAIL_OTP_IN_DEBUG is 1
    // (set to 0 to restore the Debug shortcut that skips the OTP step entirely).
#ifndef FORCE_EMAIL_OTP_IN_DEBUG
#define FORCE_EMAIL_OTP_IN_DEBUG 1
#endif
    const BOOL verificationRequired =
#if DEBUG
        (FORCE_EMAIL_OTP_IN_DEBUG != 0);
#else
        YES;
#endif
    [[BayunSDK sharedInstance] registerWithSessionId:@""
                                                       orgName:companyName
                                                    orgMemberId:memberId
                                                          email:email
                                                isOrgOwnedEmail:YES
                                               questionsAnswers:@[]
                                                     passphrase:@""
                                                  totalQuestions:5
                                       minimumCorrectQuestions:3
                                           verificationRequired:verificationRequired
                                                       callback:^(BayunAuthResponseCode responseCode, NSString *_Nullable sessionId, NSError *_Nullable error) {
        dispatch_async(dispatch_get_main_queue(), ^{
            [self hideAuthLoader];
            if (error) {
                [self showErrorMessage:[Utilities userFacingMessageForNSError:error
                                                            fallbackBayunError:BayunErrorSomethingWentWrong]];
                return;
            }
            if (responseCode == BayunAuthResponseCodeEnableTwoFA ||
                responseCode == BayunAuthResponseCodeVerifySecurityQuestions ||
                responseCode == BayunAuthResponseCodeVerifyPassphrase ||
                responseCode == BayunAuthResponseCodeSuccess) {
                // First-employee passwordless can return Success before TwoFA is collected.
                // Still collect security questions so later passwordless login has answers.
                self.pendingRegistrationSessionId = sessionId.length > 0 ? sessionId : [[BayunSDK sharedInstance] sessionId];
                [self promptForRegistrationSecurityQuestions];
                return;
            }
            if (responseCode == BayunAuthResponseCodeEmployeeAuthorizationPending) {
                [self showErrorMessage:[Utilities errorStringForBayunError:BayunErrorEmployeeAuthorizationIsPending]];
                return;
            }
            [self showErrorMessage:@"Registration could not be started. Please try again."];
        });
    }];
}

- (void)completePasswordlessRegistrationPhaseTwoWithPassphrase:(NSString *)passphrase {
    NSString *sessionId = self.pendingRegistrationSessionId ?: [[BayunSDK sharedInstance] sessionId] ?: @"";
    NSArray *qas = self.pendingRegistrationQuestions ?: @[];
    if (sessionId.length == 0 || qas.count == 0) {
        [self showErrorMessage:@"Registration session expired. Please try again."];
        return;
    }
    NSInteger totalQuestions = self.pendingRegistrationTotalQuestions > 0 ? self.pendingRegistrationTotalQuestions : (NSInteger)qas.count;
    NSInteger minimumCorrect = self.pendingRegistrationMinimumCorrectQuestions > 0 ? self.pendingRegistrationMinimumCorrectQuestions : MAX(2, (totalQuestions + 1) / 2);
    __weak typeof(self) weakSelf = self;
    [self showAuthLoaderWithStatus:@"Signing up..." then:^{
    [[BayunSDK sharedInstance] registerWithSessionId:sessionId
                                                       orgName:weakSelf.pendingRegistrationCompany
                                                    orgMemberId:weakSelf.pendingRegistrationMemberId
                                                          email:weakSelf.pendingRegistrationEmail
                                                isOrgOwnedEmail:YES
                                               questionsAnswers:qas
                                                     passphrase:passphrase ?: @""
                                                  totalQuestions:totalQuestions
                                       minimumCorrectQuestions:minimumCorrect
                                           verificationRequired:NO
                                                       callback:^(BayunAuthResponseCode responseCode, NSString *_Nullable returnedSessionId, NSError *_Nullable error) {
        dispatch_async(dispatch_get_main_queue(), ^{
            if (!error && responseCode == BayunAuthResponseCodeSuccess) {
                if (weakSelf.passwordlessRegistrationSuccess) {
                    weakSelf.passwordlessRegistrationSuccess();
                }
                return;
            }
            [weakSelf hideAuthLoader];
            if (responseCode == BayunAuthResponseCodeEmployeeAuthorizationPending) {
                [weakSelf showErrorMessage:[Utilities errorStringForBayunError:BayunErrorEmployeeAuthorizationIsPending]];
                return;
            }
            if (error) {
                [weakSelf showErrorMessage:[Utilities userFacingMessageForNSError:error
                                                                fallbackBayunError:BayunErrorSomethingWentWrong]];
                return;
            }
            if (weakSelf.passwordlessRegistrationFailure) {
                weakSelf.passwordlessRegistrationFailure(BayunErrorSomethingWentWrong);
            } else {
                [weakSelf showErrorMessage:[Utilities errorStringForBayunError:BayunErrorSomethingWentWrong]];
            }
        });
    }];
    }];
}

- (void)promptForRegistrationSecurityQuestions {
    BayunSecurityCredentialsViewController *cred = [BayunSecurityCredentialsViewController registrationQuestionsViewController];
    __weak typeof(self) weakSelf = self;
    UINavigationController *nav = [[UINavigationController alloc] initWithRootViewController:cred];
    nav.navigationBar.accessibilityIdentifier = @"reg_security_questions_nav";
    cred.view.accessibilityIdentifier = @"reg_security_questions_root";
    cred.onCancel = ^{
        [nav dismissViewControllerAnimated:YES completion:nil];
    };
    cred.onSubmitRegistrationQuestions = ^(NSArray<SecurityQuestionAnswerWrapper *> *qas, NSInteger totalQuestions, NSInteger minimumCorrectQuestions) {
        weakSelf.pendingRegistrationQuestions = qas;
        weakSelf.pendingRegistrationTotalQuestions = totalQuestions;
        weakSelf.pendingRegistrationMinimumCorrectQuestions = minimumCorrectQuestions;
        BayunSecurityCredentialsViewController *passVC = [BayunSecurityCredentialsViewController registrationPassphraseViewController];
        passVC.onCancel = ^{
            [nav popViewControllerAnimated:YES];
        };
        passVC.onSubmitRegistrationPassphrase = ^(NSString *passphrase) {
            [weakSelf showAuthLoaderWithStatus:@"Signing up..." then:^{
                [nav dismissViewControllerAnimated:NO completion:^{
                    [weakSelf completePasswordlessRegistrationPhaseTwoWithPassphrase:passphrase ?: @""];
                }];
            }];
        };
        [nav pushViewController:passVC animated:YES];
    };
    [self presentViewController:nav animated:YES completion:nil];
}

- (void)promptForRegistrationSecurityCredentialsWithCompanyName:(NSString *)companyName
                                                       username:(NSString *)username
                                                          email:(NSString *)email {
    self.pendingRegistrationCompany = companyName;
    self.pendingRegistrationMemberId = username;
    self.pendingRegistrationEmail = email;
    if (self.pendingRegistrationSessionId.length == 0) {
        [self startPasswordlessRegistrationPhaseOneWithCompany:companyName memberId:username email:email];
        return;
    }
    [self promptForRegistrationSecurityQuestions];
}

- (void)promptForLoginSecurityQuestions:(NSArray *)questions onSuccess:(void (^)(void))onSuccess {
    NSUInteger count = MIN(questions.count, 5);
    if (count == 0) {
        [self showErrorMessage:@"No security questions available. Please try passphrase."];
        return;
    }
    BayunSecurityCredentialsViewController *cred =
        [BayunSecurityCredentialsViewController loginViewControllerWithQuestionsFromServer:questions
                                                                         fallbackQuestions:nil
                                                                   passphrasePathAvailable:NO
                                                                       startWithPassphrase:NO];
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
                    NSString *err = [Utilities userFacingMessageForNSError:error
                                                        fallbackBayunError:BayunErrorOneOrMoreIncorrectAnswers];
                    if (err.length == 0) {
                        err = @"One or more wrong answers entered.";
                    }
                    [weakSelf showErrorMessage:err];
                } else {
                    [weakSelf showAuthLoaderWithStatus:@"Signing in..." then:^{
                        [nav dismissViewControllerAnimated:NO completion:^{
                            if (onSuccess) {
                                onSuccess();
                            }
                        }];
                    }];
                }
            });
        }];
        });
    };
    [self presentViewController:nav animated:YES completion:nil];
}

- (void)showPassphraseInputAlertWithCompanyName:(NSString *)companyName username:(NSString *)username {
    (void)companyName;
    (void)username;
    BayunSecurityCredentialsViewController *cred =
        [BayunSecurityCredentialsViewController loginViewControllerWithQuestionsFromServer:@[]
                                                                         fallbackQuestions:nil
                                                                   passphrasePathAvailable:NO
                                                                       startWithPassphrase:YES];
    __weak typeof(self) weakSelf = self;
    UINavigationController *nav = [[UINavigationController alloc] initWithRootViewController:cred];
    cred.onCancel = ^{
        [nav dismissViewControllerAnimated:YES completion:nil];
    };
    cred.onSubmitLoginPassphrase = ^(NSString *passphrase) {
        dispatch_async(dispatch_get_main_queue(), ^{
        [[BayunSDK sharedInstance] validatePassphrase:passphrase
                                           completion:^(BayunAuthResponseCode responseCode, NSError *_Nullable error) {
            dispatch_async(dispatch_get_main_queue(), ^{
                if (error || responseCode != BayunAuthResponseCodeSuccess) {
                    NSString *msg = [Utilities userFacingMessageForNSError:error
                                                        fallbackBayunError:BayunErrorInvalidPassphrase];
                    if (msg.length == 0) {
                        msg = kErrorMsgIncorrectPassphrase;
                    }
                    [weakSelf showErrorMessage:msg];
                } else {
                    [weakSelf showAuthLoaderWithStatus:@"Signing in..." then:^{
                        [nav dismissViewControllerAnimated:NO completion:^{
                            [weakSelf.navigationController popToRootViewControllerAnimated:YES];
                        }];
                    }];
                }
            });
        }];
        });
    };
    [self presentViewController:nav animated:YES completion:nil];
}

@end
