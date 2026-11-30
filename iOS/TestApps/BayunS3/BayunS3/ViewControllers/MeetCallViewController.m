//
//  MeetCallViewController.m
//  BayunS3
//

#import "MeetCallViewController.h"
#import "BayunS3AuthFormChrome.h"
#import "BayunEmailOrgExtract.h"
#import "Constants.h"
#import <BayunSDK/BayunSDK.h>
#import <BayunSDK/BayunSdkPrefs.h>
#import <AVFoundation/AVFoundation.h>
#import <WebRTC/WebRTC.h>
#import "BayunS3-Swift.h"

@interface MeetCallViewController () <MeetSignalingClientDelegate, MeetWebRtcClientDelegate>
@property (nonatomic, copy) NSString *roomId;
@property (nonatomic, assign) BOOL isGuest;
@property (nonatomic, assign) NSInteger myParticipantId;
@property (nonatomic, strong) UILabel *roomLabel;
@property (nonatomic, strong) UILabel *modeLabel;
@property (nonatomic, strong) UILabel *statusLabel;
@property (nonatomic, strong) UIButton *camButton;
@property (nonatomic, strong) UIButton *addMemberButton;
@property (nonatomic, strong) UIStackView *remoteContainer;
@property (nonatomic, strong) RTCMTLVideoView *localView;
@property (nonatomic, strong) MeetSignalingClient *signaling;
@property (nonatomic, strong) MeetWebRtcClient *webRtc;
@property (nonatomic, assign) BOOL started;
@property (nonatomic, assign) BOOL lockingKeyLoadStarted;
@property (nonatomic, assign) BOOL lockingKeySettled;
@property (nonatomic, assign) BOOL closing;
@end

@implementation MeetCallViewController

+ (instancetype)guestWithRoomId:(NSString *)roomId {
    MeetCallViewController *vc = [[MeetCallViewController alloc] init];
    vc.roomId = roomId ?: @"";
    vc.isGuest = YES;
    return vc;
}

+ (instancetype)authenticatedWithRoomId:(NSString *)roomId {
    MeetCallViewController *vc = [[MeetCallViewController alloc] init];
    vc.roomId = roomId ?: @"";
    vc.isGuest = NO;
    return vc;
}

- (UIColor *)bayunTeal {
    return [BayunS3AuthFormChrome brandTealColor];
}

- (void)viewDidLoad {
    [super viewDidLoad];
    self.view.backgroundColor = [BayunS3AuthFormChrome callBackgroundColor];
    self.myParticipantId = -1;
    [self.navigationController setNavigationBarHidden:YES animated:NO];

    if (self.roomId.length == 0) {
        [self showToast:@"Please provide the Room Id"];
        dispatch_async(dispatch_get_main_queue(), ^{ [self closeTapped]; });
        return;
    }

    UIView *videoHost = [[UIView alloc] init];
    videoHost.translatesAutoresizingMaskIntoConstraints = NO;
    videoHost.backgroundColor = [UIColor colorWithRed:0.06f green:0.09f blue:0.14f alpha:1.0f];
    [self.view addSubview:videoHost];

    self.remoteContainer = [[UIStackView alloc] init];
    self.remoteContainer.axis = UILayoutConstraintAxisVertical;
    self.remoteContainer.distribution = UIStackViewDistributionFillEqually;
    self.remoteContainer.spacing = 4;
    self.remoteContainer.translatesAutoresizingMaskIntoConstraints = NO;
    [videoHost addSubview:self.remoteContainer];

    self.localView = [[RTCMTLVideoView alloc] initWithFrame:CGRectZero];
    self.localView.translatesAutoresizingMaskIntoConstraints = NO;
    self.localView.videoContentMode = UIViewContentModeScaleAspectFill;
    self.localView.layer.cornerRadius = 14.0;
    self.localView.clipsToBounds = YES;
    self.localView.layer.borderWidth = 2.0;
    self.localView.layer.borderColor = [UIColor colorWithWhite:1 alpha:0.35].CGColor;
    [videoHost addSubview:self.localView];

    UIView *topScrim = [[UIView alloc] init];
    topScrim.translatesAutoresizingMaskIntoConstraints = NO;
    topScrim.userInteractionEnabled = NO;
    topScrim.backgroundColor = [UIColor colorWithWhite:0 alpha:0.35];
    [self.view addSubview:topScrim];

    UIButton *closeBtn = [UIButton buttonWithType:UIButtonTypeSystem];
    closeBtn.translatesAutoresizingMaskIntoConstraints = NO;
    if (@available(iOS 15.0, *)) { closeBtn.configuration = nil; }
    [closeBtn setTitle:@"Close" forState:UIControlStateNormal];
    [closeBtn setTitleColor:UIColor.whiteColor forState:UIControlStateNormal];
    closeBtn.titleLabel.font = [UIFont systemFontOfSize:15 weight:UIFontWeightSemibold];
    [closeBtn addTarget:self action:@selector(closeTapped) forControlEvents:UIControlEventTouchUpInside];
    [self.view addSubview:closeBtn];

    self.addMemberButton = [UIButton buttonWithType:UIButtonTypeSystem];
    self.addMemberButton.translatesAutoresizingMaskIntoConstraints = NO;
    if (@available(iOS 15.0, *)) { self.addMemberButton.configuration = nil; }
    [self.addMemberButton setTitle:@"Add Member" forState:UIControlStateNormal];
    [self.addMemberButton setTitleColor:UIColor.whiteColor forState:UIControlStateNormal];
    self.addMemberButton.titleLabel.font = [UIFont systemFontOfSize:15 weight:UIFontWeightSemibold];
    [self.addMemberButton addTarget:self action:@selector(addMemberTapped) forControlEvents:UIControlEventTouchUpInside];
    // WebRTC shows Add Member for authenticated participants (group hosts/members).
    self.addMemberButton.hidden = self.isGuest;
    [self.view addSubview:self.addMemberButton];

    UILabel *title = [[UILabel alloc] init];
    title.translatesAutoresizingMaskIntoConstraints = NO;
    title.text = @"Bayun Meet";
    title.font = [UIFont systemFontOfSize:17 weight:UIFontWeightBold];
    title.textColor = UIColor.whiteColor;
    title.textAlignment = NSTextAlignmentCenter;
    [self.view addSubview:title];

    self.roomLabel = [[UILabel alloc] init];
    self.roomLabel.translatesAutoresizingMaskIntoConstraints = NO;
    self.roomLabel.font = [UIFont systemFontOfSize:13 weight:UIFontWeightSemibold];
    self.roomLabel.textColor = [UIColor colorWithWhite:1 alpha:0.92];
    self.roomLabel.text = [NSString stringWithFormat:@"Room %@", self.roomId];
    [self.view addSubview:self.roomLabel];

    self.modeLabel = [[UILabel alloc] init];
    self.modeLabel.translatesAutoresizingMaskIntoConstraints = NO;
    self.modeLabel.font = [UIFont systemFontOfSize:11 weight:UIFontWeightBold];
    self.modeLabel.textColor = UIColor.whiteColor;
    self.modeLabel.text = self.isGuest ? @"  Guest  " : @"  Authenticated  ";
    self.modeLabel.backgroundColor = [[BayunS3AuthFormChrome brandTealColor] colorWithAlphaComponent:0.85];
    self.modeLabel.layer.cornerRadius = 10.0;
    self.modeLabel.clipsToBounds = YES;
    [self.view addSubview:self.modeLabel];

    self.statusLabel = [[UILabel alloc] init];
    self.statusLabel.translatesAutoresizingMaskIntoConstraints = NO;
    self.statusLabel.font = [UIFont systemFontOfSize:12 weight:UIFontWeightMedium];
    self.statusLabel.textColor = [UIColor colorWithWhite:1 alpha:0.78];
    self.statusLabel.text = @"Connecting…";
    self.statusLabel.numberOfLines = 2;
    [self.view addSubview:self.statusLabel];

    UIView *footer = [[UIView alloc] init];
    footer.translatesAutoresizingMaskIntoConstraints = NO;
    footer.backgroundColor = [UIColor colorWithRed:0.06f green:0.09f blue:0.14f alpha:0.92f];
    [self.view addSubview:footer];

    self.camButton = [UIButton buttonWithType:UIButtonTypeCustom];
    if (@available(iOS 15.0, *)) { self.camButton.configuration = nil; }
    [self.camButton setTitle:@"Camera Off" forState:UIControlStateNormal];
    [self.camButton setTitleColor:UIColor.whiteColor forState:UIControlStateNormal];
    self.camButton.titleLabel.font = [UIFont systemFontOfSize:15 weight:UIFontWeightSemibold];
    self.camButton.backgroundColor = [BayunS3AuthFormChrome brandTealColor];
    self.camButton.layer.cornerRadius = 28.0;
    self.camButton.clipsToBounds = YES;
    [self.camButton addTarget:self action:@selector(toggleCamera) forControlEvents:UIControlEventTouchUpInside];

    UIButton *leave = [UIButton buttonWithType:UIButtonTypeCustom];
    [BayunS3AuthFormChrome styleDangerButton:leave title:@"Leave"];
    leave.layer.cornerRadius = 28.0;
    [leave addTarget:self action:@selector(closeTapped) forControlEvents:UIControlEventTouchUpInside];

    UIStackView *controls = [[UIStackView alloc] initWithArrangedSubviews:@[self.camButton, leave]];
    controls.translatesAutoresizingMaskIntoConstraints = NO;
    controls.axis = UILayoutConstraintAxisHorizontal;
    controls.spacing = 14;
    controls.distribution = UIStackViewDistributionFillEqually;
    [footer addSubview:controls];

    [NSLayoutConstraint activateConstraints:@[
        [videoHost.topAnchor constraintEqualToAnchor:self.view.topAnchor],
        [videoHost.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor],
        [videoHost.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor],
        [videoHost.bottomAnchor constraintEqualToAnchor:self.view.bottomAnchor],

        [self.remoteContainer.topAnchor constraintEqualToAnchor:videoHost.topAnchor],
        [self.remoteContainer.bottomAnchor constraintEqualToAnchor:videoHost.bottomAnchor],
        [self.remoteContainer.leadingAnchor constraintEqualToAnchor:videoHost.leadingAnchor],
        [self.remoteContainer.trailingAnchor constraintEqualToAnchor:videoHost.trailingAnchor],

        [self.localView.widthAnchor constraintEqualToConstant:112],
        [self.localView.heightAnchor constraintEqualToConstant:150],
        [self.localView.trailingAnchor constraintEqualToAnchor:videoHost.safeAreaLayoutGuide.trailingAnchor constant:-16],
        [self.localView.bottomAnchor constraintEqualToAnchor:footer.topAnchor constant:-16],

        [topScrim.topAnchor constraintEqualToAnchor:self.view.topAnchor],
        [topScrim.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor],
        [topScrim.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor],
        [topScrim.bottomAnchor constraintEqualToAnchor:self.statusLabel.bottomAnchor constant:16],

        [closeBtn.topAnchor constraintEqualToAnchor:self.view.safeAreaLayoutGuide.topAnchor constant:8],
        [closeBtn.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor constant:16],
        [self.addMemberButton.centerYAnchor constraintEqualToAnchor:closeBtn.centerYAnchor],
        [self.addMemberButton.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor constant:-16],
        [title.centerYAnchor constraintEqualToAnchor:closeBtn.centerYAnchor],
        [title.centerXAnchor constraintEqualToAnchor:self.view.centerXAnchor],
        [title.leadingAnchor constraintGreaterThanOrEqualToAnchor:closeBtn.trailingAnchor constant:8],
        [title.trailingAnchor constraintLessThanOrEqualToAnchor:self.addMemberButton.leadingAnchor constant:-8],

        [self.roomLabel.topAnchor constraintEqualToAnchor:closeBtn.bottomAnchor constant:14],
        [self.roomLabel.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor constant:20],
        [self.modeLabel.centerYAnchor constraintEqualToAnchor:self.roomLabel.centerYAnchor],
        [self.modeLabel.leadingAnchor constraintEqualToAnchor:self.roomLabel.trailingAnchor constant:10],
        [self.statusLabel.topAnchor constraintEqualToAnchor:self.roomLabel.bottomAnchor constant:6],
        [self.statusLabel.leadingAnchor constraintEqualToAnchor:self.roomLabel.leadingAnchor],
        [self.statusLabel.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor constant:-20],

        [footer.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor],
        [footer.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor],
        [footer.bottomAnchor constraintEqualToAnchor:self.view.bottomAnchor],
        [controls.topAnchor constraintEqualToAnchor:footer.topAnchor constant:14],
        [controls.leadingAnchor constraintEqualToAnchor:footer.leadingAnchor constant:20],
        [controls.trailingAnchor constraintEqualToAnchor:footer.trailingAnchor constant:-20],
        [controls.bottomAnchor constraintEqualToAnchor:footer.safeAreaLayoutGuide.bottomAnchor constant:-14],
        [controls.heightAnchor constraintEqualToConstant:56],
    ]];

    [self requestAVPermissionsThenStart];
}

- (void)requestAVPermissionsThenStart {
    AVAuthorizationStatus cam = [AVCaptureDevice authorizationStatusForMediaType:AVMediaTypeVideo];
    AVAuthorizationStatus mic = [AVCaptureDevice authorizationStatusForMediaType:AVMediaTypeAudio];
    void (^maybeStart)(void) = ^{
        AVAuthorizationStatus c = [AVCaptureDevice authorizationStatusForMediaType:AVMediaTypeVideo];
        AVAuthorizationStatus m = [AVCaptureDevice authorizationStatusForMediaType:AVMediaTypeAudio];
        if (c == AVAuthorizationStatusAuthorized && m == AVAuthorizationStatusAuthorized) {
            [self startCallStack];
        } else {
            [self showToast:@"Camera is not available"];
            [self closeTapped];
        }
    };
    if (cam == AVAuthorizationStatusNotDetermined) {
        [AVCaptureDevice requestAccessForMediaType:AVMediaTypeVideo completionHandler:^(BOOL granted) {
            dispatch_async(dispatch_get_main_queue(), ^{
                if (!granted) { maybeStart(); return; }
                if (mic == AVAuthorizationStatusNotDetermined) {
                    [AVCaptureDevice requestAccessForMediaType:AVMediaTypeAudio completionHandler:^(BOOL g2) {
                        dispatch_async(dispatch_get_main_queue(), maybeStart);
                    }];
                } else {
                    maybeStart();
                }
            });
        }];
        return;
    }
    if (mic == AVAuthorizationStatusNotDetermined) {
        [AVCaptureDevice requestAccessForMediaType:AVMediaTypeAudio completionHandler:^(BOOL granted) {
            dispatch_async(dispatch_get_main_queue(), maybeStart);
        }];
        return;
    }
    maybeStart();
}

/// Same rule as web isAuthenticatedParticipant: never claim auth while outbound is clear.
- (BOOL)mediaAuthFlag {
    return !self.isGuest && self.webRtc != nil && [self.webRtc isOutboundEncryptActive];
}

- (void)startCallStack {
    if (self.started) { return; }
    self.started = YES;
    self.webRtc = [[MeetWebRtcClient alloc] initWithDelegate:self];
    [self.webRtc setupWithLocalView:self.localView remoteContainer:self.remoteContainer];
    __weak typeof(self) weakSelf = self;
    [self.webRtc setSendersWithIce:^(NSInteger peerId, RTCIceCandidate * _Nonnull candidate) {
        [weakSelf.signaling sendIceWithRoomId:weakSelf.roomId
                               sdpMLineIndex:candidate.sdpMLineIndex
                                   candidate:candidate.sdp ?: @""];
    } offer:^(NSInteger peerId, RTCSessionDescription * _Nonnull sdp) {
        NSDictionary *dict = [MeetWebRtcClient sdpToDict:sdp];
        BOOL auth = [weakSelf mediaAuthFlag];
        NSLog(@"MeetCall: sendOffer authFlag=%d encrypt=%d", auth,
              [weakSelf.webRtc isOutboundEncryptActive]);
        [weakSelf.signaling sendOfferWithRoomId:weakSelf.roomId
                                            sdp:dict
                     isAuthenticatedParticipant:auth];
    } answer:^(NSInteger peerId, RTCSessionDescription * _Nonnull sdp) {
        NSDictionary *dict = [MeetWebRtcClient sdpToDict:sdp];
        [weakSelf.signaling sendAnswerWithRoomId:weakSelf.roomId sdp:dict remotePeerId:peerId];
    }];

    if (self.isGuest) {
        [self.webRtc useGuestSFrameKey];
        [self connectSignaling];
    } else {
        [self prepareAuthenticatedSFrameKey];
    }
}

- (void)connectSignaling {
    if (self.signaling) { return; }
    self.signaling = [[MeetSignalingClient alloc] initWithServerUrl:kMeetSignalingURL delegate:self];
    [self.signaling connect];
}

- (void)prepareAuthenticatedSFrameKey {
    if (self.lockingKeySettled || self.lockingKeyLoadStarted) { return; }
    self.lockingKeyLoadStarted = YES;
    self.statusLabel.text = @"Checking meeting access…";
    __weak typeof(self) weakSelf = self;
    [[BayunSDK sharedInstance] getGroupById:self.roomId
                                    success:^(NSString *detailsJson) {
        (void)detailsJson;
        [weakSelf fetchLockingKey];
    } failure:^(BayunError bayunError) {
        [weakSelf abortNotGroupMember];
    }];
}

- (void)fetchLockingKey {
    __weak typeof(self) weakSelf = self;
    [[BayunSDK sharedInstance] getLockingKey:self.roomId
                           encryptionPolicy:BayunEncryptionPolicyGroup
                        keyGenerationPolicy:BayunKeyGenerationPolicyStatic
                                    success:^(NSString *keysJson) {
        NSData *data = [keysJson dataUsingEncoding:NSUTF8StringEncoding];
        NSDictionary *obj = data ? [NSJSONSerialization JSONObjectWithData:data options:0 error:nil] : nil;
        NSString *key = [obj[@"key"] isKindOfClass:[NSString class]] ? obj[@"key"] : @"";
        if (key.length == 0) {
            [weakSelf abortNotGroupMember];
            return;
        }
        dispatch_async(dispatch_get_main_queue(), ^{
            weakSelf.lockingKeySettled = YES;
            [weakSelf.webRtc useLockingSFrameKey:key];
            weakSelf.statusLabel.text = @"Meeting secured";
            [weakSelf connectSignaling];
        });
    } failure:^(BayunError bayunError) {
        [weakSelf abortNotGroupMember];
    }];
}

- (void)abortNotGroupMember {
    dispatch_async(dispatch_get_main_queue(), ^{
        NSString *msg = @"User is not a member of the specified Room Id.";
        self.statusLabel.text = msg;
        [self showToast:msg];
        [self closeTapped];
    });
}

- (void)applySFrameKeyForRemote:(NSInteger)remotePeerId authenticated:(BOOL)remoteAuthenticated {
    [self.webRtc setPeerAuthenticated:remotePeerId authenticated:remoteAuthenticated];
    if (self.isGuest) {
        self.lockingKeySettled = YES;
        [self.webRtc useGuestSFrameKey];
        return;
    }
    if (remoteAuthenticated) {
        [self prepareAuthenticatedSFrameKey];
    } else {
        self.lockingKeySettled = YES;
        [self.webRtc useGuestSFrameKey];
    }
}

- (NSString *)sessionOrgName {
    NSString *fromPrefs = [[BayunSdkPrefs shared] stringForKey:@"orgName"];
    if (fromPrefs.length == 0) {
        fromPrefs = [[BayunSdkPrefs shared] stringForKey:@"ORG_NAME"];
    }
    if (fromPrefs.length == 0) {
        fromPrefs = [[BayunSdkPrefs shared] stringForKey:@"companyName"];
    }
    if (fromPrefs.length == 0) {
        fromPrefs = [[NSUserDefaults standardUserDefaults] stringForKey:kOrg];
    }
    if (fromPrefs.length == 0) {
        fromPrefs = [[NSUserDefaults standardUserDefaults] stringForKey:kCompany];
    }
    return fromPrefs.length ? fromPrefs : @"";
}

- (void)addMemberTapped {
    if (self.isGuest || self.roomId.length == 0) {
        return;
    }
    UIAlertController *alert = [UIAlertController alertControllerWithTitle:@"Add Member"
                                                                   message:@"Enter the member’s login email, or set org name and member ID."
                                                            preferredStyle:UIAlertControllerStyleAlert];
    [alert addTextFieldWithConfigurationHandler:^(UITextField *field) {
        field.placeholder = @"Login Id / Email Address";
        field.autocapitalizationType = UITextAutocapitalizationTypeNone;
        field.autocorrectionType = UITextAutocorrectionTypeNo;
        field.keyboardType = UIKeyboardTypeEmailAddress;
    }];
    [alert addTextFieldWithConfigurationHandler:^(UITextField *field) {
        field.placeholder = @"Organization name (optional)";
        field.autocapitalizationType = UITextAutocapitalizationTypeNone;
        field.autocorrectionType = UITextAutocorrectionTypeNo;
        field.text = [self sessionOrgName];
    }];
    [alert addTextFieldWithConfigurationHandler:^(UITextField *field) {
        field.placeholder = @"Member ID (optional if email set)";
        field.autocapitalizationType = UITextAutocapitalizationTypeNone;
        field.autocorrectionType = UITextAutocorrectionTypeNo;
    }];
    __weak typeof(self) weakSelf = self;
    [alert addAction:[UIAlertAction actionWithTitle:@"Cancel" style:UIAlertActionStyleCancel handler:nil]];
    [alert addAction:[UIAlertAction actionWithTitle:@"Add" style:UIAlertActionStyleDefault handler:^(UIAlertAction *action) {
        NSString *email = [alert.textFields[0].text stringByTrimmingCharactersInSet:
                           [NSCharacterSet whitespaceAndNewlineCharacterSet]];
        NSString *orgExplicit = [alert.textFields[1].text stringByTrimmingCharactersInSet:
                                 [NSCharacterSet whitespaceAndNewlineCharacterSet]];
        NSString *memberExplicit = [alert.textFields[2].text stringByTrimmingCharactersInSet:
                                    [NSCharacterSet whitespaceAndNewlineCharacterSet]];
        [weakSelf addMemberWithEmail:email orgName:orgExplicit orgMemberId:memberExplicit];
    }]];
    [self presentViewController:alert animated:YES completion:nil];
}

- (void)addMemberWithEmail:(NSString *)email
                   orgName:(NSString *)orgExplicit
               orgMemberId:(NSString *)memberExplicit {
    NSString *orgName = @"";
    NSString *orgMemberId = @"";
    if (orgExplicit.length > 0 && memberExplicit.length > 0) {
        orgName = orgExplicit;
        orgMemberId = memberExplicit;
    } else if (email.length > 0 && [email containsString:@"@"]) {
        [BayunEmailOrgExtract orgName:&orgName orgMemberId:&orgMemberId fromEmail:email];
    } else if (email.length > 0) {
        orgName = orgExplicit.length > 0 ? orgExplicit : [self sessionOrgName];
        orgMemberId = email.lowercaseString;
    } else if (memberExplicit.length > 0) {
        orgName = orgExplicit.length > 0 ? orgExplicit : [self sessionOrgName];
        orgMemberId = memberExplicit;
    }
    if (orgName.length == 0 || orgMemberId.length == 0) {
        [self showToast:@"Enter a login email, or org name and member ID."];
        return;
    }
    self.statusLabel.text = @"Adding member…";
    __weak typeof(self) weakSelf = self;
    [[BayunSDK sharedInstance] addMemberToGroup:self.roomId
                                        orgName:orgName
                                    orgMemberId:orgMemberId
                                        success:^{
        dispatch_async(dispatch_get_main_queue(), ^{
            weakSelf.statusLabel.text = @"Member added";
            [weakSelf showToast:@"Member added. They can join with this Room Id."];
        });
    } failure:^(BayunError bayunError) {
        dispatch_async(dispatch_get_main_queue(), ^{
            NSString *msg = @"Failed to add member";
            if (bayunError == BayunErrorMemberAlreadyExistsInGroup) {
                msg = @"This member is already in the meeting group.";
            } else if (bayunError == BayunErrorEmployeeDoesNotExists
                       || bayunError == BayunErrorEmployeeNotExistsInGivenCompany) {
                msg = @"Member not found for that org / member ID.";
            }
            weakSelf.statusLabel.text = msg;
            [weakSelf showToast:msg];
        });
    }];
}

- (void)toggleCamera {
    BOOL on = !self.webRtc.isCameraEnabled;
    [self.webRtc setCameraEnabled:on];
    [self.camButton setTitle:(on ? @"Camera Off" : @"Camera On") forState:UIControlStateNormal];
}

- (void)closeTapped {
    if (![NSThread isMainThread]) {
        dispatch_async(dispatch_get_main_queue(), ^{ [self closeTapped]; });
        return;
    }
    if (self.closing) { return; }
    self.closing = YES;
    MeetSignalingClient *sig = self.signaling;
    MeetWebRtcClient *rtc = self.webRtc;
    self.signaling = nil;
    self.webRtc = nil;
    NSString *room = self.roomId ?: @"";
    [sig leave:room];
    [sig disconnect];
    [rtc dispose];
    if (self.presentingViewController) {
        [self dismissViewControllerAnimated:YES completion:nil];
    } else if (self.navigationController) {
        [self.navigationController popViewControllerAnimated:YES];
    }
}

- (void)showToast:(NSString *)msg {
    UIAlertController *a = [UIAlertController alertControllerWithTitle:nil
                                                               message:msg
                                                        preferredStyle:UIAlertControllerStyleAlert];
    [self presentViewController:a animated:YES completion:^{
        dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(1.6 * NSEC_PER_SEC)), dispatch_get_main_queue(), ^{
            [a dismissViewControllerAnimated:YES completion:nil];
        });
    }];
}

#pragma mark - MeetSignalingClientDelegate

- (void)meetSignalingConnected {
    self.statusLabel.text = @"Joining room…";
    [self.signaling join:self.roomId];
}

- (void)meetSignalingDisconnected {
    self.statusLabel.text = @"Disconnected";
}

- (void)meetSignalingRoomCreatedWithRoomId:(NSString *)roomId participantId:(NSInteger)participantId {
    self.myParticipantId = participantId;
    [self.webRtc setOutboundSFrameKeyId:participantId];
    self.statusLabel.text = @"Waiting for peer…";
}

- (void)meetSignalingRoomJoinedWithRoomId:(NSString *)roomId participantId:(NSInteger)participantId {
    self.myParticipantId = participantId;
    [self.webRtc setOutboundSFrameKeyId:participantId];
    self.statusLabel.text = @"Calling peer…";
    BOOL auth = [self mediaAuthFlag];
    NSLog(@"MeetCall: startCall authFlag=%d", auth);
    [self.signaling startCallWithRoomId:self.roomId isAuthenticatedParticipant:auth];
}

- (void)meetSignalingStartCallWithRemotePeerId:(NSInteger)remotePeerId remoteIsAuthenticated:(BOOL)remoteIsAuthenticated {
    [self applySFrameKeyForRemote:remotePeerId authenticated:remoteIsAuthenticated];
    self.statusLabel.text = [NSString stringWithFormat:@"Peer %ld — creating offer…", (long)remotePeerId];
    [self.webRtc createOfferWithRemotePeerId:remotePeerId];
}

- (void)meetSignalingOfferWithSdp:(NSDictionary<NSString *,id> *)sdp
                     remotePeerId:(NSInteger)remotePeerId
            remoteIsAuthenticated:(BOOL)remoteIsAuthenticated {
    [self applySFrameKeyForRemote:remotePeerId authenticated:remoteIsAuthenticated];
    self.statusLabel.text = [NSString stringWithFormat:@"Answering peer %ld…", (long)remotePeerId];
    RTCSessionDescription *desc = [MeetWebRtcClient sdpFromDict:sdp];
    if (desc) {
        [self.webRtc handleOfferWithRemotePeerId:remotePeerId sdp:desc];
    }
}

- (void)meetSignalingAnswerWithSdp:(NSDictionary<NSString *,id> *)sdp
                      remotePeerId:(NSInteger)remotePeerId
                        receiverId:(NSInteger)receiverId {
    if (self.myParticipantId != receiverId) { return; }
    self.statusLabel.text = @"Connected";
    RTCSessionDescription *desc = [MeetWebRtcClient sdpFromDict:sdp];
    if (desc) {
        [self.webRtc handleAnswerWithRemotePeerId:remotePeerId sdp:desc];
    }
}

- (void)meetSignalingIceCandidateWithPayload:(NSDictionary<NSString *,id> *)payload
                                remotePeerId:(NSInteger)remotePeerId {
    NSString *candidate = payload[@"candidate"] ?: @"";
    if (candidate.length == 0) { return; }
    NSInteger label = [payload[@"label"] respondsToSelector:@selector(integerValue)]
        ? [payload[@"label"] integerValue] : 0;
    NSString *mid = payload[@"sdpMid"];
    if (![mid isKindOfClass:[NSString class]] || mid.length == 0) {
        mid = [NSString stringWithFormat:@"%ld", (long)label];
    }
    RTCIceCandidate *ice = [[RTCIceCandidate alloc] initWithSdp:candidate
                                                  sdpMLineIndex:(int)label
                                                         sdpMid:mid];
    [self.webRtc addIceWithRemotePeerId:remotePeerId candidate:ice];
}

- (void)meetSignalingError:(NSString *)message {
    self.statusLabel.text = message;
    [self showToast:message];
}

#pragma mark - MeetWebRtcClientDelegate

- (void)meetWebRtcStatus:(NSString *)status {
    if (![NSThread isMainThread]) {
        dispatch_async(dispatch_get_main_queue(), ^{ [self meetWebRtcStatus:status]; });
        return;
    }
    if (status.length > 0) {
        self.statusLabel.text = status;
    }
}

- (void)meetWebRtcFatal:(NSString *)message {
    if (![NSThread isMainThread]) {
        dispatch_async(dispatch_get_main_queue(), ^{ [self meetWebRtcFatal:message]; });
        return;
    }
    [self showToast:message];
    [self closeTapped];
}

@end
