//
//  BayunS3AuthFormChrome.m
//  BayunS3
//

#import "BayunS3AuthFormChrome.h"

/// iOS 26 UITextField placeholder ignores leftView and draws against the leading
/// edge, which clips the first glyph ("_ogin"). Inset all text rects like Android.
@interface BayunS3InsetTextField : UITextField
@end

@implementation BayunS3InsetTextField

- (CGRect)textRectForBounds:(CGRect)bounds {
    return UIEdgeInsetsInsetRect(bounds, UIEdgeInsetsMake(0, 12, 0, 12));
}

- (CGRect)editingRectForBounds:(CGRect)bounds {
    return [self textRectForBounds:bounds];
}

- (CGRect)placeholderRectForBounds:(CGRect)bounds {
    return [self textRectForBounds:bounds];
}

@end

@implementation BayunS3AuthFormChrome

+ (UIColor *)pageBackgroundColor {
    return [UIColor colorWithRed:0.953f green:0.969f blue:0.976f alpha:1.0f]; // #f3f7f9
}

+ (UIColor *)cardBackgroundColor {
    return UIColor.whiteColor;
}

+ (UIColor *)cardBorderColor {
    return [UIColor colorWithRed:0.835f green:0.878f blue:0.906f alpha:1.0f]; // #d5e0e7
}

+ (UIColor *)lightBlackColor {
    return [self inkColor];
}

+ (UIColor *)inkColor {
    return [UIColor colorWithRed:0.071f green:0.125f blue:0.169f alpha:1.0f]; // #12202b
}

+ (UIColor *)mutedTextColor {
    return [UIColor colorWithRed:0.373f green:0.451f blue:0.514f alpha:1.0f]; // #5f7383
}

+ (UIColor *)lineColor {
    return [UIColor colorWithRed:0.835f green:0.878f blue:0.906f alpha:1.0f]; // #d5e0e7
}

+ (UIColor *)liveGreenColor {
    return [UIColor colorWithRed:0.122f green:0.561f blue:0.373f alpha:1.0f]; // #1f8f5f
}

+ (UIColor *)avatarBackgroundColor {
    return [UIColor colorWithRed:0.812f green:0.910f blue:0.925f alpha:1.0f]; // #cfe8ec
}

+ (UIColor *)terracottaColor {
    return [UIColor colorWithRed:210.0f / 255.0f green:77.0f / 255.0f blue:51.0f / 255.0f alpha:1.0f]; // #D24D33
}

+ (UIColor *)brandTealColor {
    return [UIColor colorWithRed:0.059f green:0.431f blue:0.478f alpha:1.0f]; // #0f6e7a
}

+ (UIColor *)brandTealDarkColor {
    return [UIColor colorWithRed:0.039f green:0.325f blue:0.361f alpha:1.0f]; // #0a535c
}

+ (UIColor *)alertColor {
    return [UIColor colorWithRed:0.761f green:0.231f blue:0.165f alpha:1.0f]; // #C23B2A
}

+ (UIColor *)callBackgroundColor {
    return [UIColor colorWithRed:0.043f green:0.071f blue:0.125f alpha:1.0f]; // #0B1220
}

+ (void)applyElevatedCardStyleToView:(UIView *)view {
    if (!view) { return; }
    view.backgroundColor = [self cardBackgroundColor];
    view.layer.cornerRadius = 18.0;
    view.layer.borderWidth = 1.0;
    view.layer.borderColor = [self cardBorderColor].CGColor;
    view.layer.shadowColor = [UIColor colorWithRed:0.02f green:0.12f blue:0.18f alpha:1.0f].CGColor;
    view.layer.shadowOpacity = 0.08f;
    view.layer.shadowOffset = CGSizeMake(0, 6);
    view.layer.shadowRadius = 16.0;
    view.clipsToBounds = NO;
}

+ (void)styleSecondaryOutlineButton:(UIButton *)button title:(NSString *)title {
    if (!button) { return; }
    if (@available(iOS 15.0, *)) {
        button.configuration = nil;
    }
    [button setTitle:title forState:UIControlStateNormal];
    [button setTitleColor:[self brandTealColor] forState:UIControlStateNormal];
    button.titleLabel.font = [UIFont systemFontOfSize:15 weight:UIFontWeightSemibold];
    button.backgroundColor = UIColor.clearColor;
    button.layer.cornerRadius = 12.0;
    button.layer.borderWidth = 1.5;
    button.layer.borderColor = [self brandTealColor].CGColor;
    button.clipsToBounds = YES;
    button.translatesAutoresizingMaskIntoConstraints = NO;
}

+ (void)styleDangerButton:(UIButton *)button title:(NSString *)title {
    if (!button) { return; }
    if (@available(iOS 15.0, *)) {
        button.configuration = nil;
    }
    [button setTitle:title forState:UIControlStateNormal];
    [button setTitleColor:UIColor.whiteColor forState:UIControlStateNormal];
    button.titleLabel.font = [UIFont systemFontOfSize:15 weight:UIFontWeightBold];
    button.backgroundColor = [self alertColor];
    button.layer.cornerRadius = 14.0;
    button.clipsToBounds = YES;
    button.translatesAutoresizingMaskIntoConstraints = NO;
}

+ (void)applyPageBackgroundToView:(UIView *)view {
    view.backgroundColor = [self pageBackgroundColor];
}

+ (void)stylePrimaryButton:(UIButton *)button title:(NSString *)title {
    if (!button) {
        return;
    }
    // Storyboard UIButtonTypeSystem gets a UIButtonConfiguration on iOS 15+ that reports
    // no intrinsic height. In a Fill stack that expands LOGIN/REGISTER to fill the screen.
    if (@available(iOS 15.0, *)) {
        button.configuration = nil;
    }
    [button setTitle:title forState:UIControlStateNormal];
    [button setTitleColor:UIColor.whiteColor forState:UIControlStateNormal];
    button.titleLabel.font = [UIFont boldSystemFontOfSize:20];
    button.backgroundColor = [self brandTealColor];
    button.layer.cornerRadius = 14.0;
    button.clipsToBounds = YES;
    button.translatesAutoresizingMaskIntoConstraints = NO;
    button.contentEdgeInsets = UIEdgeInsetsMake(14, 18, 14, 18);
    [button setContentHuggingPriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
    [button setContentCompressionResistancePriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
    [button setContentHuggingPriority:UILayoutPriorityDefaultLow forAxis:UILayoutConstraintAxisHorizontal];
    [button setContentCompressionResistancePriority:UILayoutPriorityDefaultLow forAxis:UILayoutConstraintAxisHorizontal];
    for (NSLayoutConstraint *c in button.constraints) {
        if (c.firstItem == button && c.firstAttribute == NSLayoutAttributeHeight && !c.secondItem) {
            c.active = NO;
        }
    }
    [button.heightAnchor constraintEqualToConstant:52].active = YES;
}

+ (void)styleLinkButton:(UIButton *)button title:(NSString *)title {
    if (!button) {
        return;
    }
    if (@available(iOS 15.0, *)) {
        button.configuration = nil;
    }
    [button setTitle:title forState:UIControlStateNormal];
    [button setTitleColor:[self lightBlackColor] forState:UIControlStateNormal];
    button.titleLabel.font = [UIFont systemFontOfSize:15];
    button.contentHorizontalAlignment = UIControlContentHorizontalAlignmentCenter;
    button.contentEdgeInsets = UIEdgeInsetsZero;
    button.backgroundColor = UIColor.clearColor;
    button.translatesAutoresizingMaskIntoConstraints = NO;
    [button setContentHuggingPriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
    [button setContentCompressionResistancePriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
    [button.heightAnchor constraintEqualToConstant:22].active = YES;
}

+ (void)styleCardTextField:(UITextField *)field {
    if (!field) {
        return;
    }
    field.borderStyle = UITextBorderStyleNone;
    field.font = [UIFont systemFontOfSize:15];
    field.textColor = [self lightBlackColor];
    field.backgroundColor = UIColor.clearColor;
    field.background = nil;
    field.clipsToBounds = YES;
    field.layer.borderWidth = 0;
    field.layer.cornerRadius = 0;
    field.leftView = nil;
    field.leftViewMode = UITextFieldViewModeNever;
    field.translatesAutoresizingMaskIntoConstraints = NO;
    [field setContentHuggingPriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
    [field setContentCompressionResistancePriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
    [field setContentHuggingPriority:UILayoutPriorityDefaultLow forAxis:UILayoutConstraintAxisHorizontal];
    [field setContentCompressionResistancePriority:UILayoutPriorityDefaultLow forAxis:UILayoutConstraintAxisHorizontal];
}

+ (UIView *)boxedTextField:(UITextField *)field {
    [self styleCardTextField:field];
    UIView *box = [[UIView alloc] init];
    box.translatesAutoresizingMaskIntoConstraints = NO;
    box.backgroundColor = [self pageBackgroundColor];
    box.layer.cornerRadius = 10.0;
    box.layer.borderWidth = 1.0;
    box.layer.borderColor = [self cardBorderColor].CGColor;
    box.clipsToBounds = YES;
    box.insetsLayoutMarginsFromSafeArea = NO;
    [box setContentHuggingPriority:UILayoutPriorityDefaultLow forAxis:UILayoutConstraintAxisHorizontal];
    [box setContentCompressionResistancePriority:UILayoutPriorityDefaultLow forAxis:UILayoutConstraintAxisHorizontal];
    [box addSubview:field];
    [NSLayoutConstraint activateConstraints:@[
        [box.heightAnchor constraintEqualToConstant:48],
        [field.leadingAnchor constraintEqualToAnchor:box.leadingAnchor],
        [field.trailingAnchor constraintEqualToAnchor:box.trailingAnchor],
        [field.topAnchor constraintEqualToAnchor:box.topAnchor],
        [field.bottomAnchor constraintEqualToAnchor:box.bottomAnchor],
    ]];
    return box;
}

+ (UITextField *)makeFormTextField {
    BayunS3InsetTextField *field = [[BayunS3InsetTextField alloc] init];
    [self styleCardTextField:field];
    return field;
}

+ (UIView *)centeredLinkRow:(UIButton *)button {
    UIView *row = [[UIView alloc] init];
    row.translatesAutoresizingMaskIntoConstraints = NO;
    [row addSubview:button];
    button.translatesAutoresizingMaskIntoConstraints = NO;
    [NSLayoutConstraint activateConstraints:@[
        [button.centerXAnchor constraintEqualToAnchor:row.centerXAnchor],
        [button.topAnchor constraintEqualToAnchor:row.topAnchor],
        [button.bottomAnchor constraintEqualToAnchor:row.bottomAnchor],
        [row.heightAnchor constraintEqualToConstant:22],
    ]];
    [row setContentHuggingPriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
    [row setContentCompressionResistancePriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
    return row;
}

+ (UIView *)makeCardContainer {
    UIView *card = [[UIView alloc] init];
    card.translatesAutoresizingMaskIntoConstraints = NO;
    card.backgroundColor = UIColor.clearColor;
    card.insetsLayoutMarginsFromSafeArea = NO;
    // Do not clip — iOS 26 UISwitch draws past its bounds and would be cut off.
    card.clipsToBounds = NO;
    UIView *fill = [[UIView alloc] init];
    fill.translatesAutoresizingMaskIntoConstraints = NO;
    fill.userInteractionEnabled = NO;
    fill.insetsLayoutMarginsFromSafeArea = NO;
    fill.backgroundColor = [self cardBackgroundColor];
    fill.layer.cornerRadius = 18.0;
    fill.layer.borderWidth = 1.0;
    fill.layer.borderColor = [self cardBorderColor].CGColor;
    fill.clipsToBounds = YES;
    card.layer.shadowColor = [UIColor colorWithRed:0.02f green:0.12f blue:0.18f alpha:1.0f].CGColor;
    card.layer.shadowOpacity = 0.08f;
    card.layer.shadowOffset = CGSizeMake(0, 6);
    card.layer.shadowRadius = 16.0;
    [card insertSubview:fill atIndex:0];
    [NSLayoutConstraint activateConstraints:@[
        [fill.topAnchor constraintEqualToAnchor:card.topAnchor],
        [fill.leadingAnchor constraintEqualToAnchor:card.leadingAnchor],
        [fill.trailingAnchor constraintEqualToAnchor:card.trailingAnchor],
        [fill.bottomAnchor constraintEqualToAnchor:card.bottomAnchor],
    ]];
    return card;
}

+ (UIStackView *)makeVerticalFormStack {
    UIStackView *stack = [[UIStackView alloc] init];
    stack.axis = UILayoutConstraintAxisVertical;
    stack.spacing = 8;
    // Fill (not FillEqually) so fields keep intrinsic 44pt height after Xcode 16 layout changes.
    stack.distribution = UIStackViewDistributionFill;
    stack.alignment = UIStackViewAlignmentLeading;
    stack.translatesAutoresizingMaskIntoConstraints = NO;
    // Padding is applied by pinFormCard (20pt on all sides). Do not use stack
    // layoutMargins — iOS 26 collapses the leading margin against the safe area,
    // which flush-aligns the field to the card edge and looks like two hairlines.
    stack.insetsLayoutMarginsFromSafeArea = NO;
    stack.layoutMarginsRelativeArrangement = NO;
    stack.layoutMargins = UIEdgeInsetsZero;
    stack.directionalLayoutMargins = NSDirectionalEdgeInsetsZero;
    return stack;
}

+ (UIView *)switchRowWithLabel:(NSString *)label switchControl:(UISwitch *)switchControl {
    UIView *row = [[UIView alloc] init];
    row.translatesAutoresizingMaskIntoConstraints = NO;
    row.insetsLayoutMarginsFromSafeArea = NO;
    row.clipsToBounds = NO;
    // Never set UISwitch width/height. A fixed size (e.g. 63x31) stretches the
    // thumb into an oval. Let the control keep its intrinsic pill.
    switchControl.translatesAutoresizingMaskIntoConstraints = NO;
    switchControl.transform = CGAffineTransformIdentity;
    switchControl.contentMode = UIViewContentModeCenter;
    // Sliding = classic 51x31 pill. Automatic on iOS 26 is a wide Liquid Glass
    // control that looks stretched. Do not add width/height constraints.
    if (@available(iOS 14.0, *)) {
        switchControl.preferredStyle = UISwitchStyleSliding;
    }
    [switchControl setContentHuggingPriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisHorizontal];
    [switchControl setContentCompressionResistancePriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisHorizontal];
    [switchControl setContentHuggingPriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
    [switchControl setContentCompressionResistancePriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
    [row addSubview:switchControl];
    UILabel *lab = [[UILabel alloc] init];
    lab.translatesAutoresizingMaskIntoConstraints = NO;
    lab.text = label;
    lab.font = [UIFont systemFontOfSize:14];
    lab.textColor = [self lightBlackColor];
    lab.numberOfLines = 1;
    lab.lineBreakMode = NSLineBreakByTruncatingTail;
    [lab setContentHuggingPriority:UILayoutPriorityDefaultLow forAxis:UILayoutConstraintAxisHorizontal];
    [lab setContentCompressionResistancePriority:UILayoutPriorityDefaultLow forAxis:UILayoutConstraintAxisHorizontal];
    [row addSubview:lab];
    [NSLayoutConstraint activateConstraints:@[
        [switchControl.leadingAnchor constraintEqualToAnchor:row.leadingAnchor],
        [switchControl.centerYAnchor constraintEqualToAnchor:row.centerYAnchor],
        [switchControl.topAnchor constraintGreaterThanOrEqualToAnchor:row.topAnchor],
        [row.bottomAnchor constraintGreaterThanOrEqualToAnchor:switchControl.bottomAnchor],
        [lab.leadingAnchor constraintEqualToAnchor:switchControl.trailingAnchor constant:8],
        [lab.trailingAnchor constraintEqualToAnchor:row.trailingAnchor],
        [lab.centerYAnchor constraintEqualToAnchor:switchControl.centerYAnchor],
        [row.heightAnchor constraintGreaterThanOrEqualToAnchor:switchControl.heightAnchor],
    ]];
    [row setContentHuggingPriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
    [row setContentCompressionResistancePriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
    [row setContentHuggingPriority:UILayoutPriorityDefaultLow forAxis:UILayoutConstraintAxisHorizontal];
    [row setContentCompressionResistancePriority:UILayoutPriorityDefaultLow forAxis:UILayoutConstraintAxisHorizontal];
    return row;
}

+ (void)releaseStoryboardLayoutForView:(UIView *)view {
    if (!view) {
        return;
    }
    NSMutableArray<NSLayoutConstraint *> *selfCons = [NSMutableArray array];
    for (NSLayoutConstraint *c in view.constraints) {
        [selfCons addObject:c];
    }
    if (selfCons.count > 0) {
        [NSLayoutConstraint deactivateConstraints:selfCons];
    }
    UIView *parent = view.superview;
    while (parent) {
        NSMutableArray<NSLayoutConstraint *> *off = [NSMutableArray array];
        for (NSLayoutConstraint *c in parent.constraints) {
            if (c.firstItem == view || c.secondItem == view) {
                [off addObject:c];
            }
        }
        if (off.count > 0) {
            [NSLayoutConstraint deactivateConstraints:off];
        }
        parent = parent.superview;
    }
}

+ (void)setStack:(UIStackView *)stack arrangedViews:(NSArray<UIView *> *)views {
    if (!stack) {
        return;
    }
    for (UIView *v in [stack.arrangedSubviews copy]) {
        if (![views containsObject:v]) {
            [stack removeArrangedSubview:v];
            [v removeFromSuperview];
        }
    }
    NSUInteger i = 0;
    for (UIView *v in views) {
        if (!v) {
            continue;
        }
        NSUInteger current = [stack.arrangedSubviews indexOfObject:v];
        if (current == NSNotFound) {
            [stack insertArrangedSubview:v atIndex:i];
        } else if (current != i) {
            [stack removeArrangedSubview:v];
            [v removeFromSuperview];
            [stack insertArrangedSubview:v atIndex:i];
        }
        i++;
    }
    // iOS 26 lays Fill children 24pt too wide at x=-24, which flush-aligns
    // the field to the card edge and stretches controls. Pin each row to the
    // stack width so they cannot overflow.
    NSMutableArray<NSLayoutConstraint *> *off = [NSMutableArray array];
    for (NSLayoutConstraint *c in stack.constraints) {
        if ((c.firstAttribute == NSLayoutAttributeWidth || c.firstAttribute == NSLayoutAttributeLeading) &&
            c.firstItem != stack && [stack.arrangedSubviews containsObject:c.firstItem]) {
            [off addObject:c];
        }
    }
    if (off.count > 0) {
        [NSLayoutConstraint deactivateConstraints:off];
    }
    for (UIView *v in stack.arrangedSubviews) {
        v.translatesAutoresizingMaskIntoConstraints = NO;
        [v.widthAnchor constraintEqualToAnchor:stack.widthAnchor].active = YES;
        [v.leadingAnchor constraintEqualToAnchor:stack.leadingAnchor].active = YES;
    }
}

+ (void)applyLoginFormSpacingOnStack:(UIStackView *)stack
                           lastField:(UIView *)lastField
                          lastSwitch:(UIView *)lastSwitch
                         loginButton:(UIView *)loginButton {
    if (!stack) {
        return;
    }
    NSArray<UIView *> *arranged = stack.arrangedSubviews;
    for (NSUInteger i = 0; i + 1 < arranged.count; i++) {
        [stack setCustomSpacing:8 afterView:arranged[i]];
    }
    if (lastField) {
        [stack setCustomSpacing:12 afterView:lastField];
    }
    BOOL inSwitchRows = NO;
    for (UIView *v in arranged) {
        if (v == lastField) {
            inSwitchRows = YES;
            continue;
        }
        if (v == lastSwitch) {
            break;
        }
        if (inSwitchRows) {
            [stack setCustomSpacing:6 afterView:v];
        }
    }
    if (lastSwitch) {
        [stack setCustomSpacing:18 afterView:lastSwitch];
    }
    if (loginButton) {
        [stack setCustomSpacing:14 afterView:loginButton];
    }
}

+ (UIScrollView *)makeScrollViewInView:(UIView *)parentView {
    UIScrollView *scroll = [[UIScrollView alloc] init];
    scroll.translatesAutoresizingMaskIntoConstraints = NO;
    scroll.alwaysBounceVertical = YES;
    scroll.keyboardDismissMode = UIScrollViewKeyboardDismissModeOnDrag;
    scroll.userInteractionEnabled = NO;
    [parentView addSubview:scroll];
    [NSLayoutConstraint activateConstraints:@[
        [scroll.topAnchor constraintEqualToAnchor:parentView.safeAreaLayoutGuide.topAnchor],
        [scroll.leadingAnchor constraintEqualToAnchor:parentView.leadingAnchor],
        [scroll.trailingAnchor constraintEqualToAnchor:parentView.trailingAnchor],
        [scroll.bottomAnchor constraintEqualToAnchor:parentView.bottomAnchor],
    ]];
    return scroll;
}

+ (void)pinFormCard:(UIView *)card
          formStack:(UIStackView *)stack
       inScrollView:(UIScrollView *)scroll
        topConstant:(CGFloat)topConstant {
    if (!card || !stack || !scroll) {
        return;
    }
    UIView *host = scroll.superview ?: scroll;
    if (card.superview != host) {
        [card removeFromSuperview];
        [host insertSubview:card belowSubview:scroll];
        [host bringSubviewToFront:card];
        UIView *settings = [host viewWithTag:880011];
        if (settings) {
            [host bringSubviewToFront:settings];
        }
    }
    if (stack.superview != card) {
        [stack removeFromSuperview];
        [card addSubview:stack];
    }
    // Width is pinned to the screen, not to the card. Pinning stack trailing
    // to the card lets a wide UISwitch/UITextField win and shove content
    // flush to the left (stretched switches, two-line field).
    CGFloat side = 20.0;
    CGFloat pad = 20.0;
    [NSLayoutConstraint activateConstraints:@[
        [card.topAnchor constraintEqualToAnchor:host.safeAreaLayoutGuide.topAnchor constant:topConstant],
        [card.leadingAnchor constraintEqualToAnchor:host.leadingAnchor constant:side],
        [card.trailingAnchor constraintEqualToAnchor:host.trailingAnchor constant:-side],
        [stack.topAnchor constraintEqualToAnchor:card.topAnchor constant:pad],
        [stack.leadingAnchor constraintEqualToAnchor:card.leadingAnchor constant:pad],
        [stack.widthAnchor constraintEqualToAnchor:card.widthAnchor constant:-(pad * 2.0)],
        [card.bottomAnchor constraintEqualToAnchor:stack.bottomAnchor constant:pad],
    ]];
    stack.translatesAutoresizingMaskIntoConstraints = NO;
    [stack setContentHuggingPriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
    [stack setContentCompressionResistancePriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
    [stack setContentHuggingPriority:1 forAxis:UILayoutConstraintAxisHorizontal];
    [stack setContentCompressionResistancePriority:1 forAxis:UILayoutConstraintAxisHorizontal];
    [card setContentHuggingPriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
    [card setContentCompressionResistancePriority:UILayoutPriorityRequired forAxis:UILayoutConstraintAxisVertical];
}

static const NSInteger kBayunAuthLoaderSpinnerTag = 7101;
static const NSInteger kBayunAuthLoaderLabelTag = 7102;

+ (UIView *)attachLoadingOverlayToView:(UIView *)parent {
    if (!parent) {
        return nil;
    }
    UIView *overlay = [[UIView alloc] init];
    overlay.translatesAutoresizingMaskIntoConstraints = NO;
    overlay.backgroundColor = [[UIColor blackColor] colorWithAlphaComponent:0.35];
    overlay.hidden = YES;
    overlay.userInteractionEnabled = YES;
    overlay.isAccessibilityElement = YES;
    overlay.accessibilityIdentifier = @"bayun_auth_loading_overlay";

    UIActivityIndicatorView *spinner = nil;
    if (@available(iOS 13.0, *)) {
        spinner = [[UIActivityIndicatorView alloc] initWithActivityIndicatorStyle:UIActivityIndicatorViewStyleLarge];
        spinner.color = UIColor.whiteColor;
    } else {
        spinner = [[UIActivityIndicatorView alloc] initWithActivityIndicatorStyle:UIActivityIndicatorViewStyleWhiteLarge];
    }
    spinner.translatesAutoresizingMaskIntoConstraints = NO;
    spinner.hidesWhenStopped = NO;
    spinner.tag = kBayunAuthLoaderSpinnerTag;

    UILabel *label = [[UILabel alloc] init];
    label.tag = kBayunAuthLoaderLabelTag;
    label.textColor = UIColor.whiteColor;
    label.font = [UIFont preferredFontForTextStyle:UIFontTextStyleHeadline];
    label.textAlignment = NSTextAlignmentCenter;
    label.translatesAutoresizingMaskIntoConstraints = NO;

    UIStackView *stack = [[UIStackView alloc] initWithArrangedSubviews:@[spinner, label]];
    stack.axis = UILayoutConstraintAxisVertical;
    stack.spacing = 12.0;
    stack.alignment = UIStackViewAlignmentCenter;
    stack.translatesAutoresizingMaskIntoConstraints = NO;
    [overlay addSubview:stack];
    [parent addSubview:overlay];
    [NSLayoutConstraint activateConstraints:@[
        [overlay.topAnchor constraintEqualToAnchor:parent.topAnchor],
        [overlay.bottomAnchor constraintEqualToAnchor:parent.bottomAnchor],
        [overlay.leadingAnchor constraintEqualToAnchor:parent.leadingAnchor],
        [overlay.trailingAnchor constraintEqualToAnchor:parent.trailingAnchor],
        [stack.centerXAnchor constraintEqualToAnchor:overlay.centerXAnchor],
        [stack.centerYAnchor constraintEqualToAnchor:overlay.centerYAnchor],
        [stack.leadingAnchor constraintGreaterThanOrEqualToAnchor:overlay.leadingAnchor constant:24.0],
        [stack.trailingAnchor constraintLessThanOrEqualToAnchor:overlay.trailingAnchor constant:-24.0],
    ]];
    return overlay;
}

+ (void)showLoadingOverlay:(UIView *)overlay
                    status:(NSString *)status
                   thenRun:(void (^)(void))work {
    if (!overlay) {
        if (work) {
            work();
        }
        return;
    }
    UILabel *label = [overlay viewWithTag:kBayunAuthLoaderLabelTag];
    if ([label isKindOfClass:[UILabel class]]) {
        label.text = status.length ? status : @"Please wait...";
        label.hidden = (status.length == 0);
    }
    overlay.hidden = NO;
    overlay.alpha = 1.0;
    [overlay.superview bringSubviewToFront:overlay];
    UIActivityIndicatorView *spinner = [overlay viewWithTag:kBayunAuthLoaderSpinnerTag];
    if ([spinner isKindOfClass:[UIActivityIndicatorView class]]) {
        [spinner startAnimating];
    }
    [overlay.superview layoutIfNeeded];
    if (!work) {
        return;
    }
    // Same as Android progressBar.post(): paint overlay, then start native work.
    dispatch_async(dispatch_get_main_queue(), work);
}

+ (void)hideLoadingOverlay:(UIView *)overlay {
    if (!overlay) {
        return;
    }
    UIActivityIndicatorView *spinner = [overlay viewWithTag:kBayunAuthLoaderSpinnerTag];
    if ([spinner isKindOfClass:[UIActivityIndicatorView class]]) {
        [spinner stopAnimating];
    }
    overlay.hidden = YES;
}

+ (void)styleMeetGhostPillButton:(UIButton *)button title:(NSString *)title {
    if (!button) { return; }
    if (@available(iOS 15.0, *)) {
        button.configuration = nil;
    }
    button.translatesAutoresizingMaskIntoConstraints = NO;
    [button setTitle:title forState:UIControlStateNormal];
    [button setTitleColor:[self brandTealDarkColor] forState:UIControlStateNormal];
    button.titleLabel.font = [UIFont systemFontOfSize:15 weight:UIFontWeightBold];
    button.backgroundColor = UIColor.whiteColor;
    button.layer.cornerRadius = 26;
    button.layer.borderWidth = 1;
    button.layer.borderColor = [self lineColor].CGColor;
    button.clipsToBounds = YES;
#pragma clang diagnostic push
#pragma clang diagnostic ignored "-Wdeprecated-declarations"
    button.contentEdgeInsets = UIEdgeInsetsMake(12, 16, 12, 16);
#pragma clang diagnostic pop
}

+ (void)styleMeetPrimaryPillButton:(UIButton *)button title:(NSString *)title small:(BOOL)small {
    if (!button) { return; }
    if (@available(iOS 15.0, *)) {
        button.configuration = nil;
    }
    button.translatesAutoresizingMaskIntoConstraints = NO;
    [button setTitle:title forState:UIControlStateNormal];
    [button setTitleColor:UIColor.whiteColor forState:UIControlStateNormal];
    button.titleLabel.font = [UIFont systemFontOfSize:small ? 13 : 15 weight:UIFontWeightBold];
    button.backgroundColor = [self brandTealColor];
    button.layer.cornerRadius = small ? 20 : 26;
    button.clipsToBounds = YES;
#pragma clang diagnostic push
#pragma clang diagnostic ignored "-Wdeprecated-declarations"
    button.contentEdgeInsets = UIEdgeInsetsMake(small ? 8 : 12, small ? 12 : 16, small ? 8 : 12, small ? 12 : 16);
#pragma clang diagnostic pop
}

+ (void)applyMeetListCardStyleToView:(UIView *)view {
    [self applyElevatedCardStyleToView:view];
    view.layer.cornerRadius = 14.0;
}

+ (UIView *)meetStatCardWithLabel:(NSString *)label value:(NSString *)value {
    UIView *card = [[UIView alloc] init];
    card.translatesAutoresizingMaskIntoConstraints = NO;
    [self applyMeetListCardStyleToView:card];

    UILabel *span = [[UILabel alloc] init];
    span.translatesAutoresizingMaskIntoConstraints = NO;
    span.text = label;
    span.font = [UIFont systemFontOfSize:13 weight:UIFontWeightRegular];
    span.textColor = [self mutedTextColor];

    UILabel *strong = [[UILabel alloc] init];
    strong.translatesAutoresizingMaskIntoConstraints = NO;
    strong.text = value;
    strong.font = [UIFont systemFontOfSize:28 weight:UIFontWeightBold];
    strong.textColor = [self inkColor];

    [card addSubview:span];
    [card addSubview:strong];
    [NSLayoutConstraint activateConstraints:@[
        [span.topAnchor constraintEqualToAnchor:card.topAnchor constant:16],
        [span.leadingAnchor constraintEqualToAnchor:card.leadingAnchor constant:16],
        [span.trailingAnchor constraintEqualToAnchor:card.trailingAnchor constant:-16],
        [strong.topAnchor constraintEqualToAnchor:span.bottomAnchor constant:6],
        [strong.leadingAnchor constraintEqualToAnchor:span.leadingAnchor],
        [strong.bottomAnchor constraintEqualToAnchor:card.bottomAnchor constant:-16],
    ]];
    return card;
}

@end
