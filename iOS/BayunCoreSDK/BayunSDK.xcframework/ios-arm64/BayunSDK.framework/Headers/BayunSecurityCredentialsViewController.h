//
//  BayunSecurityCredentialsViewController.h
//  BayunSDK
//
//  Full-screen security questions / passphrase entry for login and registration.
//  The layout is editable in Interface Builder: open `BayunSDK/Storyboard.storyboard`,
//  select the scene with Storyboard ID **BayunSecurityCredentials** (labels, text
//  fields, stacks, fonts, spacing, and the Submit button). Logic still toggles
//  which section is visible for login vs registration vs passphrase-only.
//

#import <UIKit/UIKit.h>

NS_ASSUME_NONNULL_BEGIN

@class SecurityQuestionAnswerWrapper;

@interface BayunSecurityCredentialsViewController : UIViewController

/// Called when the user taps Cancel (or swipe-to-dismiss if enabled).
@property (nonatomic, copy, nullable) void (^onCancel)(void);

/// Login: user submitted answers for the questions shown by the server.
@property (nonatomic, copy, nullable) void (^onSubmitLoginSecurityAnswers)(NSArray<SecurityQuestionAnswerWrapper *> *answers);

/// Login: user submitted passphrase.
@property (nonatomic, copy, nullable) void (^onSubmitLoginPassphrase)(NSString *passphrase);

/** Registration step 1: security questions only (passphrase is collected on the next screen). */
@property (nonatomic, copy, nullable) void (^onSubmitRegistrationQuestions)(NSArray<SecurityQuestionAnswerWrapper *> *qaPairs,
                                                                            NSInteger totalQuestions,
                                                                            NSInteger minimumCorrectQuestions);

/** Registration step 2: passphrase (empty string when the user skips). */
@property (nonatomic, copy, nullable) void (^onSubmitRegistrationPassphrase)(NSString *passphrase);

/** @deprecated Use `onSubmitRegistrationQuestions` + `onSubmitRegistrationPassphrase` on separate screens. */
@property (nonatomic, copy, nullable) void (^onSubmitRegistration)(NSArray<SecurityQuestionAnswerWrapper *> *qaPairs, NSString *passphrase);

/// Reset submit loading UI after async login validation completes (success or failure).
- (void)setSubmitInProgress:(BOOL)inProgress;

/**
 Present login step: security questions and/or passphrase.
 @param questionsFromServer Questions from the SDK `questions` callback; may be empty when starting in passphrase-only mode.
 @param fallbackQuestions Used for the questions pane when `questionsFromServer` is empty (e.g. cached from a prior attempt).
 @param passphrasePathAvailable When NO, "Use passphrase instead" is hidden.
 @param startWithPassphrase When YES, shows passphrase first (SDK invoked the passphrase callback).
 */
+ (instancetype)loginViewControllerWithQuestionsFromServer:(NSArray * _Nullable)questionsFromServer
                                         fallbackQuestions:(NSArray * _Nullable)fallbackQuestions
                                   passphrasePathAvailable:(BOOL)passphrasePathAvailable
                                       startWithPassphrase:(BOOL)startWithPassphrase;

/// Registration step 1: editable security Q/A pairs (no passphrase on this screen).
+ (instancetype)registrationQuestionsViewController;

/// Registration step 2: passphrase entry (optional skip via nav bar).
+ (instancetype)registrationPassphraseViewController;

/// After a non-retryable setup error: hide Submit/Skip-as-retry and leave only Close/Cancel.
- (void)enterDismissOnlyMode;

/// @deprecated Use `registrationQuestionsViewController` then `registrationPassphraseViewController`.
+ (instancetype)registrationViewController;

@end

NS_ASSUME_NONNULL_END
