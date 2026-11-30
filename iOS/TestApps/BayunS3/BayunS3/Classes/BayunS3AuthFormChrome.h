//
//  BayunS3AuthFormChrome.h
//  BayunS3
//
//  Shared login/register styling to match Android content_main.xml / content_register.xml.
//

#import <UIKit/UIKit.h>

NS_ASSUME_NONNULL_BEGIN

@interface BayunS3AuthFormChrome : NSObject

+ (UIColor *)pageBackgroundColor;
+ (UIColor *)cardBackgroundColor;
+ (UIColor *)cardBorderColor;
+ (UIColor *)lightBlackColor;
+ (UIColor *)terracottaColor;
+ (UIColor *)brandTealColor;
+ (UIColor *)brandTealDarkColor;
+ (UIColor *)inkColor;
+ (UIColor *)mutedTextColor;
+ (UIColor *)lineColor;
+ (UIColor *)liveGreenColor;
+ (UIColor *)avatarBackgroundColor;
+ (UIColor *)alertColor;
+ (UIColor *)callBackgroundColor;

+ (void)styleMeetGhostPillButton:(UIButton *)button title:(NSString *)title;
+ (void)styleMeetPrimaryPillButton:(UIButton *)button title:(NSString *)title small:(BOOL)small;
+ (void)applyMeetListCardStyleToView:(UIView *)view;
+ (UIView *)meetStatCardWithLabel:(NSString *)label value:(NSString *)value;

+ (void)applyPageBackgroundToView:(UIView *)view;
+ (void)applyElevatedCardStyleToView:(UIView *)view;
+ (void)stylePrimaryButton:(UIButton *)button title:(NSString *)title;
+ (void)styleSecondaryOutlineButton:(UIButton *)button title:(NSString *)title;
+ (void)styleDangerButton:(UIButton *)button title:(NSString *)title;
+ (void)styleLinkButton:(UIButton *)button title:(NSString *)title;
+ (void)styleCardTextField:(UITextField *)field;
/// Form field whose text/placeholder are inset 12pt (Android bayun_s3_card_edit_bg).
+ (UITextField *)makeFormTextField;
/// Wraps a field in the Android card EditText box (1pt #666, 2pt corners, 12pt inset).
+ (UIView *)boxedTextField:(UITextField *)field;
/// Centers a text link in a wrap-height row (Android register TextView).
+ (UIView *)centeredLinkRow:(UIButton *)button;
+ (UIView *)makeCardContainer;
+ (UIStackView *)makeVerticalFormStack;
+ (UIView *)switchRowWithLabel:(NSString *)label switchControl:(UISwitch *)switchControl;
+ (UIScrollView *)makeScrollViewInView:(UIView *)parentView;
+ (void)releaseStoryboardLayoutForView:(UIView *)view;
+ (void)setStack:(UIStackView *)stack arrangedViews:(NSArray<UIView *> *)views;
+ (void)applyLoginFormSpacingOnStack:(UIStackView *)stack
                           lastField:(UIView *)lastField
                          lastSwitch:(UIView *)lastSwitch
                         loginButton:(UIView *)loginButton;
+ (void)pinFormCard:(UIView *)card
          formStack:(UIStackView *)stack
       inScrollView:(UIScrollView *)scroll
        topConstant:(CGFloat)topConstant;

/// Full-screen dim + spinner, matching Android `progressBar` overlay.
+ (UIView *)attachLoadingOverlayToView:(UIView *)parent;
+ (void)showLoadingOverlay:(UIView *)overlay
                    status:(NSString *_Nullable)status
                   thenRun:(void (^ _Nullable)(void))work;
+ (void)hideLoadingOverlay:(UIView *)overlay;

@end

NS_ASSUME_NONNULL_END
