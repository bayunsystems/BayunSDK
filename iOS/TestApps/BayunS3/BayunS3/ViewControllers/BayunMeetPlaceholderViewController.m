//
//  BayunMeetPlaceholderViewController.m
//  BayunS3
//

#import "BayunMeetPlaceholderViewController.h"
#import "BayunS3AuthFormChrome.h"

@interface BayunMeetPlaceholderViewController ()
@property (nonatomic, copy) NSString *panelTitle;
@property (nonatomic, copy) NSString *panelSubtitle;
@property (nonatomic, copy, nullable) NSString *primaryButtonTitle;
@property (nonatomic, copy, nullable) void (^primaryAction)(void);
@end

@implementation BayunMeetPlaceholderViewController

- (instancetype)initWithTitle:(NSString *)title
                     subtitle:(NSString *)subtitle
              primaryButtonTitle:(NSString *)primaryButtonTitle
                      action:(void (^)(void))action {
    self = [super initWithNibName:nil bundle:nil];
    if (self) {
        _panelTitle = [title copy];
        _panelSubtitle = [subtitle copy];
        _primaryButtonTitle = [primaryButtonTitle copy];
        _primaryAction = [action copy];
    }
    return self;
}

- (void)viewDidLoad {
    [super viewDidLoad];
    [BayunS3AuthFormChrome applyPageBackgroundToView:self.view];

    UIScrollView *scroll = [[UIScrollView alloc] init];
    scroll.translatesAutoresizingMaskIntoConstraints = NO;
    scroll.alwaysBounceVertical = YES;
    [self.view addSubview:scroll];

    UIView *panel = [[UIView alloc] init];
    panel.translatesAutoresizingMaskIntoConstraints = NO;
    [BayunS3AuthFormChrome applyElevatedCardStyleToView:panel];
    panel.layer.cornerRadius = 20.0;
    [scroll addSubview:panel];

    UILabel *titleLabel = [[UILabel alloc] init];
    titleLabel.translatesAutoresizingMaskIntoConstraints = NO;
    titleLabel.text = self.panelTitle;
    titleLabel.font = [UIFont systemFontOfSize:22 weight:UIFontWeightBold];
    titleLabel.textColor = [BayunS3AuthFormChrome inkColor];
    titleLabel.numberOfLines = 0;
    [panel addSubview:titleLabel];

    UILabel *sub = [[UILabel alloc] init];
    sub.translatesAutoresizingMaskIntoConstraints = NO;
    sub.text = self.panelSubtitle;
    sub.font = [UIFont systemFontOfSize:14 weight:UIFontWeightRegular];
    sub.textColor = [BayunS3AuthFormChrome mutedTextColor];
    sub.numberOfLines = 0;
    [panel addSubview:sub];

    UIButton *primary = nil;
    if (self.primaryButtonTitle.length) {
        primary = [UIButton buttonWithType:UIButtonTypeSystem];
        primary.translatesAutoresizingMaskIntoConstraints = NO;
        [BayunS3AuthFormChrome styleMeetPrimaryPillButton:primary title:self.primaryButtonTitle small:NO];
        [primary addTarget:self action:@selector(primaryTapped) forControlEvents:UIControlEventTouchUpInside];
        [panel addSubview:primary];
    }

    UILayoutGuide *safe = self.view.safeAreaLayoutGuide;
    [NSLayoutConstraint activateConstraints:@[
        [scroll.topAnchor constraintEqualToAnchor:safe.topAnchor],
        [scroll.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor],
        [scroll.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor],
        [scroll.bottomAnchor constraintEqualToAnchor:self.view.bottomAnchor],

        [panel.topAnchor constraintEqualToAnchor:scroll.contentLayoutGuide.topAnchor constant:24],
        [panel.leadingAnchor constraintEqualToAnchor:scroll.frameLayoutGuide.leadingAnchor constant:16],
        [panel.trailingAnchor constraintEqualToAnchor:scroll.frameLayoutGuide.trailingAnchor constant:-16],
        [panel.bottomAnchor constraintEqualToAnchor:scroll.contentLayoutGuide.bottomAnchor constant:-24],

        [titleLabel.topAnchor constraintEqualToAnchor:panel.topAnchor constant:24],
        [titleLabel.leadingAnchor constraintEqualToAnchor:panel.leadingAnchor constant:24],
        [titleLabel.trailingAnchor constraintEqualToAnchor:panel.trailingAnchor constant:-24],

        [sub.topAnchor constraintEqualToAnchor:titleLabel.bottomAnchor constant:8],
        [sub.leadingAnchor constraintEqualToAnchor:titleLabel.leadingAnchor],
        [sub.trailingAnchor constraintEqualToAnchor:titleLabel.trailingAnchor],
    ]];

    if (primary) {
        [NSLayoutConstraint activateConstraints:@[
            [primary.topAnchor constraintEqualToAnchor:sub.bottomAnchor constant:20],
            [primary.leadingAnchor constraintEqualToAnchor:panel.leadingAnchor constant:24],
            [primary.trailingAnchor constraintEqualToAnchor:panel.trailingAnchor constant:-24],
            [primary.heightAnchor constraintGreaterThanOrEqualToConstant:48],
            [primary.bottomAnchor constraintEqualToAnchor:panel.bottomAnchor constant:-24],
        ]];
    } else {
        [sub.bottomAnchor constraintEqualToAnchor:panel.bottomAnchor constant:-24].active = YES;
    }
}

- (void)primaryTapped {
    if (self.primaryAction) {
        self.primaryAction();
    }
}

@end
