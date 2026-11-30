//
//  BayunMeetingsViewController.m
//  BayunS3
//  Matches Android tab_meetings: title, subtitle, Join / Create only.
//

#import "BayunMeetingsViewController.h"
#import "BayunS3AuthFormChrome.h"
#import "BayunMeetRoomCoordinator.h"

@implementation BayunMeetingsViewController

- (void)viewDidLoad {
    [super viewDidLoad];
    [BayunS3AuthFormChrome applyPageBackgroundToView:self.view];

    UIScrollView *scroll = [[UIScrollView alloc] init];
    scroll.translatesAutoresizingMaskIntoConstraints = NO;
    scroll.alwaysBounceVertical = YES;
    [self.view addSubview:scroll];

    UIStackView *stack = [[UIStackView alloc] init];
    stack.translatesAutoresizingMaskIntoConstraints = NO;
    stack.axis = UILayoutConstraintAxisVertical;
    stack.spacing = 4;
    stack.alignment = UIStackViewAlignmentFill;
    [scroll addSubview:stack];

    UILabel *title = [[UILabel alloc] init];
    title.text = @"Meetings";
    title.font = [UIFont systemFontOfSize:26 weight:UIFontWeightBold];
    title.textColor = [BayunS3AuthFormChrome inkColor];

    UILabel *sub = [[UILabel alloc] init];
    sub.text = @"Create a secure E2EE meeting or join with a Room ID";
    sub.font = [UIFont systemFontOfSize:14 weight:UIFontWeightRegular];
    sub.textColor = [BayunS3AuthFormChrome mutedTextColor];
    sub.numberOfLines = 0;

    UIButton *join = [UIButton buttonWithType:UIButtonTypeCustom];
    [BayunS3AuthFormChrome styleSecondaryOutlineButton:join title:@"Join with Room ID"];
    join.titleLabel.font = [UIFont systemFontOfSize:13 weight:UIFontWeightBold];
    join.titleLabel.adjustsFontSizeToFitWidth = YES;
    join.titleLabel.minimumScaleFactor = 0.8;
    [join addTarget:self action:@selector(joinTapped) forControlEvents:UIControlEventTouchUpInside];

    UIButton *create = [UIButton buttonWithType:UIButtonTypeCustom];
    [BayunS3AuthFormChrome stylePrimaryButton:create title:@"Create Secure Meeting"];
    create.titleLabel.font = [UIFont systemFontOfSize:13 weight:UIFontWeightBold];
    create.titleLabel.adjustsFontSizeToFitWidth = YES;
    create.titleLabel.minimumScaleFactor = 0.8;
    [create addTarget:self action:@selector(createTapped) forControlEvents:UIControlEventTouchUpInside];

    UIStackView *actions = [[UIStackView alloc] initWithArrangedSubviews:@[join, create]];
    actions.axis = UILayoutConstraintAxisHorizontal;
    actions.spacing = 8;
    actions.distribution = UIStackViewDistributionFillEqually;
    actions.alignment = UIStackViewAlignmentFill;

    [stack addArrangedSubview:title];
    [stack addArrangedSubview:sub];
    [stack setCustomSpacing:14 afterView:sub];
    [stack addArrangedSubview:actions];

    UILayoutGuide *safe = self.view.safeAreaLayoutGuide;
    [NSLayoutConstraint activateConstraints:@[
        [scroll.topAnchor constraintEqualToAnchor:safe.topAnchor],
        [scroll.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor],
        [scroll.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor],
        [scroll.bottomAnchor constraintEqualToAnchor:self.view.bottomAnchor],

        [stack.topAnchor constraintEqualToAnchor:scroll.contentLayoutGuide.topAnchor constant:16],
        [stack.leadingAnchor constraintEqualToAnchor:scroll.frameLayoutGuide.leadingAnchor constant:16],
        [stack.trailingAnchor constraintEqualToAnchor:scroll.frameLayoutGuide.trailingAnchor constant:-16],
        [stack.bottomAnchor constraintEqualToAnchor:scroll.contentLayoutGuide.bottomAnchor constant:-16],
        [stack.widthAnchor constraintEqualToAnchor:scroll.frameLayoutGuide.widthAnchor constant:-32],

        [join.heightAnchor constraintEqualToConstant:48],
        [create.heightAnchor constraintEqualToConstant:48],
    ]];
}

- (void)createTapped {
    [BayunMeetRoomCoordinator presentCreateMeetingFrom:self];
}

- (void)joinTapped {
    [BayunMeetRoomCoordinator presentJoinMeetingPromptFrom:self];
}

@end
