//
//  ListFilesViewController.m
//  Bayun
//
//  Created by Preeti Gaur on 02/06/2015.
//  Copyright (c) 2023 Bayun Systems, Inc. All rights reserved.
//

#import "ListFilesViewController.h"
#import "MeetCallViewController.h"
#import "BayunMeetRoomCoordinator.h"
#import "BayunS3AuthFormChrome.h"
#import "CreateTextFileViewController.h"
#import <AWSS3/AWSS3Model.h>
#import <AssetsLibrary/AssetsLibrary.h>
#import <QuickLook/QuickLook.h>
#import <BayunSDK/BayunSDK.h>
#import "ALAlertBanner.h"
#import "AWSManager.h"
#import "AppDelegate.h"
#import <MobileCoreServices/MobileCoreServices.h>
#import "DropDownView.h"
#import "DLAVAlertViewTheme.h"
#import "DLAVAlertView.h"
#import "MKDropdownMenu.h"
#import "SecureAuthentication.h"
#import "GroupsViewController.h"
#import "SecureAWSS3TransferUtility.h"
#import "Constants.h"
#import "BayunAccountRegistry.h"
#import <BayunSDK/BayunSDK.h>
#import <BayunSDK/BayunSessionCoordinator.h>

@interface ListFilesViewController ()<AWSManagerDelegate, UITableViewDelegate, UITableViewDataSource, UIActionSheetDelegate ,UIDocumentPickerDelegate,UIDocumentMenuDelegate,UIImagePickerControllerDelegate,UINavigationControllerDelegate,QLPreviewControllerDataSource,QLPreviewControllerDelegate,UIDocumentInteractionControllerDelegate,MKDropdownMenuDataSource, MKDropdownMenuDelegate>

@property (strong , nonatomic) UIBarButtonItem *createButton;
@property (strong,nonatomic) NSArray *s3BucketObjectArray;
@property (nonatomic, strong) UIRefreshControl *refreshControl;
@property (strong , nonatomic) NSIndexPath *indexPathOfRowToDelete;
@property (nonatomic, strong) UIDocumentInteractionController *docInteractionController;
@property (nonatomic,strong) QLPreviewController *previewController;
@property (nonatomic, strong) NSIndexPath *selectedIndexPath;
@property (strong,nonatomic) UILabel *selectPolicyLabel;
@property (strong,nonatomic) MKDropdownMenu *dropDownMenu;
@property (strong,nonatomic) NSArray *encryptionPolicies;
@property (strong,nonatomic) NSArray *keyGenerationPolicies;
@property (nonatomic) NSUInteger selectedEncryptionPolicyRow;
@property (strong,nonatomic) NSString *selectedEncryptionPolicy;
@property (nonatomic) NSUInteger selectedKeyGenPolicyRow;
@property (strong,nonatomic) NSString *selectedKeyGenPolicy;
@property (strong, nonatomic) NSString *bucketName;
@property (strong, nonatomic) NSString *orgName;

@property (nonatomic, strong) AWSCognitoIdentityUser * user;
@property (nonatomic,strong) AWSCognitoIdentityUserGetDetailsResponse * response;
@property (nonatomic, strong) AWSCognitoIdentityUserPool * pool;

@property (nonatomic, assign) BOOL * isCognitoLogin;
@property (nonatomic, strong) UIView *meetHomeHeader;
@property (nonatomic, assign) BOOL meetHomeLayoutInstalled;
@property (nonatomic, assign) BOOL deferredBucketLoadStarted;
@property (nonatomic, assign) BOOL bucketLoadInProgress;
@property (nonatomic, assign, readwrite) BOOL hasCompletedInitialBucketLoad;

@end

typedef NS_ENUM(NSUInteger, DropDownMenuTag) {
    DropDownMenuEncryptionPolicy = 0,
    DropDownMenuKeyGenPolicy
};

/**
 Lists all the files in AWSS3 bucket
 */
@implementation ListFilesViewController

- (void)viewDidLoad {
    [super viewDidLoad];
    
    if (self.embeddedInMeetShell) {
        self.title = @"Files";
        [self.navigationController setNavigationBarHidden:YES animated:NO];
    } else {
        self.title = @"Bayun Meet";
        [self.navigationController setNavigationBarHidden:NO];
    }
    [self.navigationItem setHidesBackButton:YES];
    UIColor *brandTeal = [BayunS3AuthFormChrome brandTealColor];
    UIColor *pageBg = [BayunS3AuthFormChrome pageBackgroundColor];
    self.view.backgroundColor = pageBg;
    self.tableView.backgroundColor = pageBg;
    self.tableView.separatorStyle = UITableViewCellSeparatorStyleNone;
    self.tableView.contentInset = UIEdgeInsetsMake(0, 0, 24, 0);
    if (!self.embeddedInMeetShell) {
        if (@available(iOS 13.0, *)) {
            UINavigationBarAppearance *appearance = [[UINavigationBarAppearance alloc] init];
            [appearance configureWithOpaqueBackground];
            appearance.backgroundColor = brandTeal;
            appearance.titleTextAttributes = @{NSForegroundColorAttributeName: UIColor.whiteColor,
                                               NSFontAttributeName: [UIFont systemFontOfSize:18 weight:UIFontWeightBold]};
            self.navigationController.navigationBar.standardAppearance = appearance;
            self.navigationController.navigationBar.scrollEdgeAppearance = appearance;
            self.navigationController.navigationBar.compactAppearance = appearance;
        } else {
            self.navigationController.navigationBar.barTintColor = brandTeal;
            self.navigationController.navigationBar.titleTextAttributes =
                @{NSForegroundColorAttributeName: UIColor.whiteColor};
        }
        self.navigationController.navigationBar.tintColor = UIColor.whiteColor;
        self.navigationController.navigationBar.translucent = NO;
    }
    
    if (!self.embeddedInMeetShell) {
        UIBarButtonItem *adminButton = [[UIBarButtonItem alloc] initWithTitle:@"Admin"
                                                                        style:UIBarButtonItemStylePlain
                                                                       target:self
                                                                       action:@selector(openAdminPortal)];
        adminButton.accessibilityIdentifier = @"BayunAdminButton";
        if (self.navigationItem.rightBarButtonItems.count > 0) {
            NSMutableArray *buttons = [self.navigationItem.rightBarButtonItems mutableCopy];
            [buttons addObject:adminButton];
            self.navigationItem.rightBarButtonItems = buttons;
        } else if (self.navigationItem.rightBarButtonItem) {
            self.navigationItem.rightBarButtonItems = @[self.navigationItem.rightBarButtonItem, adminButton];
        } else {
            self.navigationItem.rightBarButtonItem = adminButton;
        }
        [self installMeetHomeHeader];
    } else {
        [self installFilesTabHeaderIfNeeded];
    }
    
    self.s3BucketObjectArray = [[NSMutableArray alloc] init];
    self.orgName = [[NSUserDefaults standardUserDefaults] valueForKey:kOrg];
    if (!self.orgName.length) {
        self.orgName = [[NSUserDefaults standardUserDefaults] valueForKey:kCompany];
    }
    self.bucketName = [[NSString stringWithFormat:@"bayun-test-%@", self.orgName] lowercaseString];
    self.encryptionPolicies = @[@"None",@"Default",@"Company",@"Employee"];
    self.keyGenerationPolicies = @[@"Default",@"Static",@"Envelope",@"Chain"];
    
    self.dropDownMenu = (MKDropdownMenu*)[[MKDropdownMenu alloc]initWithFrame:CGRectMake(0, 40, 200, 40)];
    self.dropDownMenu.backgroundDimmingOpacity = 0.0;
    self.dropDownMenu.delegate = self;
    self.dropDownMenu.dataSource =  self;
    
    self.tableView.delegate = self;
    self.tableView.dataSource = self;
    self.tableView.tableFooterView = [[UIView alloc] init] ;
    
    
    self.refreshControl = [[UIRefreshControl alloc] init];
    self.refreshControl.tintColor = brandTeal;
    
    [self.refreshControl addTarget:self action:@selector(refreshInvoked:forState:)
                  forControlEvents:UIControlEventValueChanged];
    [self.tableView addSubview:self.refreshControl];
    
    [[NSNotificationCenter defaultCenter]addObserver:self
                                            selector:@selector(getS3BucketObjects)
                                                name:kNewFileCreated
                                              object:nil];
    [self.navigationItem setHidesBackButton:YES];

    // When embedded in Meet shell, skip network work here — hamburger menu must not wait on S3.
    // Bucket/list load starts on first real appearance (Files tab) or when an action needs it.
    if (!self.embeddedInMeetShell) {
        [self startBucketLoadIfNeeded];
    }
}

- (void)startBucketLoadIfNeeded {
    [self startBucketLoadIfNeededShowingHUD:YES];
}

- (void)preloadBucketInBackgroundIfNeeded {
    // Warm S3 while user is still on Meetings — no spinner until Files is visible.
    [self loadViewIfNeeded];
    [self startBucketLoadIfNeededShowingHUD:NO];
}

- (void)startBucketLoadIfNeededShowingHUD:(BOOL)showHUD {
    if (self.deferredBucketLoadStarted) {
        if (showHUD && self.bucketLoadInProgress && !self.hasCompletedInitialBucketLoad) {
            [self showFilesLoadingHUD];
        }
        return;
    }
    self.deferredBucketLoadStarted = YES;
    self.bucketLoadInProgress = YES;
    if (showHUD) {
        [self showFilesLoadingHUD];
    }
    if (self.isCognitoLogin) {
        self.pool = [AWSCognitoIdentityUserPool CognitoIdentityUserPoolForKey:@"UserPool"];
        if (!self.user) {
            self.user = [self.pool currentUser];
        }
        [self refresh];
    } else {
        [self createS3Bucket];
    }
}

- (void)showFilesLoadingHUD {
    dispatch_async(dispatch_get_main_queue(), ^{
        [SVProgressHUD setDefaultMaskType:SVProgressHUDMaskTypeClear];
        [SVProgressHUD showWithStatus:@"Loading files..."];
    });
}

/// Prefer an already-visible parent (Meet shell) so we never block the menu on loading this VC's view.
- (UIViewController *)optionsPresentationHost {
    if (self.parentViewController) {
        return self.parentViewController;
    }
    if (self.viewIfLoaded.window) {
        return self;
    }
    UIViewController *root = UIApplication.sharedApplication.keyWindow.rootViewController;
    while (root.presentedViewController) {
        root = root.presentedViewController;
    }
    return root ?: self;
}

- (void)installMeetHomeHeader {
    if (self.meetHomeLayoutInstalled) {
        return;
    }
    self.meetHomeLayoutInstalled = YES;

    UIColor *brandTeal = [BayunS3AuthFormChrome brandTealColor];
    UIColor *lightBlack = [BayunS3AuthFormChrome lightBlackColor];
    UIColor *pageBg = [BayunS3AuthFormChrome pageBackgroundColor];

    // Android keeps Create/Join fixed above the file list (not scrolling with it).
    UIView *header = [[UIView alloc] init];
    header.translatesAutoresizingMaskIntoConstraints = NO;
    header.backgroundColor = pageBg;
    self.meetHomeHeader = header;

    UIView *card = [[UIView alloc] init];
    card.translatesAutoresizingMaskIntoConstraints = NO;
    [BayunS3AuthFormChrome applyElevatedCardStyleToView:card];
    [header addSubview:card];

    UIView *accent = [[UIView alloc] init];
    accent.translatesAutoresizingMaskIntoConstraints = NO;
    accent.backgroundColor = brandTeal;
    accent.layer.cornerRadius = 3.0;
    [card addSubview:accent];

    UILabel *title = [[UILabel alloc] init];
    title.translatesAutoresizingMaskIntoConstraints = NO;
    title.text = @"Meetings";
    title.font = [UIFont systemFontOfSize:20 weight:UIFontWeightBold];
    title.textColor = lightBlack;
    [card addSubview:title];

    UILabel *subtitle = [[UILabel alloc] init];
    subtitle.translatesAutoresizingMaskIntoConstraints = NO;
    subtitle.text = @"Start a secure encrypted meeting or join with a Room Id.";
    subtitle.font = [UIFont systemFontOfSize:14 weight:UIFontWeightRegular];
    subtitle.textColor = [UIColor colorWithRed:0.35f green:0.40f blue:0.43f alpha:1.0f];
    subtitle.numberOfLines = 2;
    [card addSubview:subtitle];

    UIButton *createBtn = [UIButton buttonWithType:UIButtonTypeCustom];
    createBtn.translatesAutoresizingMaskIntoConstraints = NO;
    [BayunS3AuthFormChrome stylePrimaryButton:createBtn title:@"Create Meeting"];
    createBtn.titleLabel.font = [UIFont systemFontOfSize:15 weight:UIFontWeightBold];
    [createBtn addTarget:self action:@selector(createMeeting) forControlEvents:UIControlEventTouchUpInside];
    [card addSubview:createBtn];

    UIButton *joinBtn = [UIButton buttonWithType:UIButtonTypeCustom];
    joinBtn.translatesAutoresizingMaskIntoConstraints = NO;
    [BayunS3AuthFormChrome styleSecondaryOutlineButton:joinBtn title:@"Join Meeting"];
    [joinBtn addTarget:self action:@selector(promptJoinMeeting) forControlEvents:UIControlEventTouchUpInside];
    [card addSubview:joinBtn];

    UILabel *filesTitle = [[UILabel alloc] init];
    filesTitle.translatesAutoresizingMaskIntoConstraints = NO;
    filesTitle.text = @"Encrypted files";
    filesTitle.font = [UIFont systemFontOfSize:18 weight:UIFontWeightBold];
    filesTitle.textColor = lightBlack;
    [header addSubview:filesTitle];

    self.tableView.tableHeaderView = nil;
    self.tableView.translatesAutoresizingMaskIntoConstraints = NO;
    if (self.noItemsView) {
        self.noItemsView.translatesAutoresizingMaskIntoConstraints = NO;
    }
    [self.view addSubview:header];
    [self.view bringSubviewToFront:header];

    [NSLayoutConstraint activateConstraints:@[
        [header.topAnchor constraintEqualToAnchor:self.view.safeAreaLayoutGuide.topAnchor],
        [header.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor],
        [header.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor],

        [card.topAnchor constraintEqualToAnchor:header.topAnchor constant:16],
        [card.leadingAnchor constraintEqualToAnchor:header.leadingAnchor constant:16],
        [card.trailingAnchor constraintEqualToAnchor:header.trailingAnchor constant:-16],
        [accent.leadingAnchor constraintEqualToAnchor:card.leadingAnchor constant:18],
        [accent.topAnchor constraintEqualToAnchor:card.topAnchor constant:22],
        [accent.widthAnchor constraintEqualToConstant:6],
        [accent.heightAnchor constraintEqualToConstant:28],
        [title.topAnchor constraintEqualToAnchor:card.topAnchor constant:18],
        [title.leadingAnchor constraintEqualToAnchor:accent.trailingAnchor constant:12],
        [title.trailingAnchor constraintEqualToAnchor:card.trailingAnchor constant:-18],
        [subtitle.topAnchor constraintEqualToAnchor:title.bottomAnchor constant:6],
        [subtitle.leadingAnchor constraintEqualToAnchor:title.leadingAnchor],
        [subtitle.trailingAnchor constraintEqualToAnchor:card.trailingAnchor constant:-18],
        [createBtn.topAnchor constraintEqualToAnchor:subtitle.bottomAnchor constant:18],
        [createBtn.leadingAnchor constraintEqualToAnchor:card.leadingAnchor constant:18],
        [createBtn.heightAnchor constraintEqualToConstant:52],
        [createBtn.bottomAnchor constraintEqualToAnchor:card.bottomAnchor constant:-18],
        [joinBtn.topAnchor constraintEqualToAnchor:createBtn.topAnchor],
        [joinBtn.leadingAnchor constraintEqualToAnchor:createBtn.trailingAnchor constant:12],
        [joinBtn.trailingAnchor constraintEqualToAnchor:card.trailingAnchor constant:-18],
        [joinBtn.widthAnchor constraintEqualToAnchor:createBtn.widthAnchor],
        [joinBtn.heightAnchor constraintEqualToAnchor:createBtn.heightAnchor],
        [filesTitle.topAnchor constraintEqualToAnchor:card.bottomAnchor constant:22],
        [filesTitle.leadingAnchor constraintEqualToAnchor:header.leadingAnchor constant:20],
        [filesTitle.trailingAnchor constraintEqualToAnchor:header.trailingAnchor constant:-20],
        [filesTitle.bottomAnchor constraintEqualToAnchor:header.bottomAnchor constant:-10],

        [self.tableView.topAnchor constraintEqualToAnchor:header.bottomAnchor constant:4],
        [self.tableView.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor],
        [self.tableView.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor],
        [self.tableView.bottomAnchor constraintEqualToAnchor:self.view.bottomAnchor],
    ]];
    if (self.noItemsView) {
        [NSLayoutConstraint activateConstraints:@[
            [self.noItemsView.topAnchor constraintEqualToAnchor:self.tableView.topAnchor],
            [self.noItemsView.leadingAnchor constraintEqualToAnchor:self.tableView.leadingAnchor],
            [self.noItemsView.trailingAnchor constraintEqualToAnchor:self.tableView.trailingAnchor],
            [self.noItemsView.bottomAnchor constraintEqualToAnchor:self.tableView.bottomAnchor],
        ]];
    }
}

- (void)installFilesTabHeaderIfNeeded {
    if (self.meetHomeLayoutInstalled) {
        return;
    }
    self.meetHomeLayoutInstalled = YES;

    UIColor *pageBg = [BayunS3AuthFormChrome pageBackgroundColor];
    UIView *header = [[UIView alloc] init];
    header.translatesAutoresizingMaskIntoConstraints = NO;
    header.backgroundColor = pageBg;
    self.meetHomeHeader = header;

    UILabel *title = [[UILabel alloc] init];
    title.translatesAutoresizingMaskIntoConstraints = NO;
    title.text = @"Files";
    title.font = [UIFont systemFontOfSize:26 weight:UIFontWeightBold];
    title.textColor = [BayunS3AuthFormChrome inkColor];

    UILabel *subtitle = [[UILabel alloc] init];
    subtitle.translatesAutoresizingMaskIntoConstraints = NO;
    subtitle.text = @"Encrypted vault (Bayun + S3) — upload, download, share to chat or meeting";
    subtitle.font = [UIFont systemFontOfSize:14 weight:UIFontWeightRegular];
    subtitle.textColor = [BayunS3AuthFormChrome mutedTextColor];
    subtitle.numberOfLines = 0;

    UIButton *upload = [UIButton buttonWithType:UIButtonTypeSystem];
    upload.translatesAutoresizingMaskIntoConstraints = NO;
    [BayunS3AuthFormChrome styleMeetPrimaryPillButton:upload title:@"Upload" small:NO];
    [upload addTarget:self action:@selector(promptUploadFile) forControlEvents:UIControlEventTouchUpInside];

    [header addSubview:title];
    [header addSubview:subtitle];
    [header addSubview:upload];

    self.tableView.translatesAutoresizingMaskIntoConstraints = NO;
    if (self.noItemsView) {
        self.noItemsView.translatesAutoresizingMaskIntoConstraints = NO;
    }
    [self.view addSubview:header];

    [NSLayoutConstraint activateConstraints:@[
        [header.topAnchor constraintEqualToAnchor:self.view.topAnchor],
        [header.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor],
        [header.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor],
        [title.topAnchor constraintEqualToAnchor:header.topAnchor constant:8],
        [title.leadingAnchor constraintEqualToAnchor:header.leadingAnchor constant:16],
        [title.trailingAnchor constraintEqualToAnchor:header.trailingAnchor constant:-16],
        [subtitle.topAnchor constraintEqualToAnchor:title.bottomAnchor constant:4],
        [subtitle.leadingAnchor constraintEqualToAnchor:title.leadingAnchor],
        [subtitle.trailingAnchor constraintEqualToAnchor:title.trailingAnchor],
        [upload.topAnchor constraintEqualToAnchor:subtitle.bottomAnchor constant:14],
        [upload.leadingAnchor constraintEqualToAnchor:title.leadingAnchor],
        [upload.trailingAnchor constraintEqualToAnchor:title.trailingAnchor],
        [upload.heightAnchor constraintEqualToConstant:48],
        [upload.bottomAnchor constraintEqualToAnchor:header.bottomAnchor constant:-8],
        [self.tableView.topAnchor constraintEqualToAnchor:header.bottomAnchor],
        [self.tableView.leadingAnchor constraintEqualToAnchor:self.view.leadingAnchor],
        [self.tableView.trailingAnchor constraintEqualToAnchor:self.view.trailingAnchor],
        [self.tableView.bottomAnchor constraintEqualToAnchor:self.view.bottomAnchor],
    ]];
    if (self.noItemsView) {
        [NSLayoutConstraint activateConstraints:@[
            [self.noItemsView.topAnchor constraintEqualToAnchor:self.tableView.topAnchor],
            [self.noItemsView.leadingAnchor constraintEqualToAnchor:self.tableView.leadingAnchor],
            [self.noItemsView.trailingAnchor constraintEqualToAnchor:self.tableView.trailingAnchor],
            [self.noItemsView.bottomAnchor constraintEqualToAnchor:self.tableView.bottomAnchor],
        ]];
    }
}

// MARK: - Admin Portal

- (void)openAdminPortal {
    [BayunSessionCoordinator prepareForAdminPortal];
    // Present the Bayun Admin Portal using the dedicated view controller
    BayunAdminViewController *adminVC = [[BayunAdminViewController alloc] initWithDefaultPage:BayunAdminDefaultPageEmployees];
    UINavigationController *navController = [[UINavigationController alloc] initWithRootViewController:adminVC];
    navController.modalPresentationStyle = UIModalPresentationFullScreen;
    [self presentViewController:navController animated:YES completion:nil];
}

-(void) refresh {
    [[self.user getDetails] continueWithBlock:^id _Nullable(AWSTask<AWSCognitoIdentityUserGetDetailsResponse *> * _Nonnull task) {
        dispatch_async(dispatch_get_main_queue(), ^{
            if (task.error) {
                self.bucketLoadInProgress = NO;
                [SVProgressHUD showErrorWithStatus:task.error.userInfo[NSLocalizedDescriptionKey]];
                [self.navigationController setToolbarHidden:YES];
            } else {
                self.response = task.result;
                if (self.view.window) {
                    [self showFilesLoadingHUD];
                }
                //if bucket already exists, files in the bucket are loaded.
                [self createS3Bucket];
            }
        });
        return nil;
    }];
}

- (void)viewWillAppear:(BOOL)animated {
    [super viewWillAppear:animated];
    if (self.embeddedInMeetShell) {
        // First open after login: show loader while bucket create + list run (or if preload still in flight).
        [self startBucketLoadIfNeededShowingHUD:YES];
    }
    //default encryption policy is BayunEncryptionPolicyDefault
    self.selectedEncryptionPolicyRow = [[NSUserDefaults standardUserDefaults] integerForKey:kSelectedEncryptionPolicy];
    self.selectedKeyGenPolicyRow = [[NSUserDefaults standardUserDefaults] integerForKey:kSelectedKeyGenPolicy];
    [self.navigationItem setHidesBackButton:YES];
}

- (void)didReceiveMemoryWarning {
    [super didReceiveMemoryWarning];
    // Dispose of any resources that can be recreated.
}

- (void)setupDocumentControllerWithURL:(NSURL *)url {
    //checks if docInteractionController has been initialized with the URL
    if (self.docInteractionController == nil) {
        self.docInteractionController = [UIDocumentInteractionController interactionControllerWithURL:url];
        self.docInteractionController.delegate = self;
    } else {
        self.docInteractionController.URL = url;
    }
}

- (IBAction)moreButtonIsPressed:(id)sender {
    [self presentOptionsMenu];
}

- (void)presentOptionsMenu {
    [self presentOptionsMenuFromPresenter:[self optionsPresentationHost]];
}

- (void)presentOptionsMenuFromPresenter:(UIViewController *)presenter {
    if (!presenter) {
        presenter = [self optionsPresentationHost];
    }
    UIAlertController *sheet = [UIAlertController alertControllerWithTitle:nil
                                                                   message:nil
                                                            preferredStyle:UIAlertControllerStyleActionSheet];
    __weak typeof(self) weakSelf = self;
    void (^run)(void (^)(void)) = ^(void (^block)(void)) {
        // Load Files VC only after the user picks an action (menu stays instant).
        dispatch_async(dispatch_get_main_queue(), ^{
            [weakSelf loadViewIfNeeded];
            if (block) {
                block();
            }
        });
    };
    [sheet addAction:[UIAlertAction actionWithTitle:@"Upload" style:UIAlertActionStyleDefault handler:^(UIAlertAction *a) {
        run(^{ [weakSelf promptUploadFile]; });
    }]];
    [sheet addAction:[UIAlertAction actionWithTitle:@"Groups" style:UIAlertActionStyleDefault handler:^(UIAlertAction *a) {
        run(^{ [weakSelf openGroups]; });
    }]];
    [sheet addAction:[UIAlertAction actionWithTitle:@"Create Meeting" style:UIAlertActionStyleDefault handler:^(UIAlertAction *a) {
        run(^{ [weakSelf createMeeting]; });
    }]];
    [sheet addAction:[UIAlertAction actionWithTitle:@"Join Meeting" style:UIAlertActionStyleDefault handler:^(UIAlertAction *a) {
        run(^{ [weakSelf promptJoinMeeting]; });
    }]];
    [sheet addAction:[UIAlertAction actionWithTitle:@"Encryption Policy" style:UIAlertActionStyleDefault handler:^(UIAlertAction *a) {
        run(^{ [weakSelf showDropdownWithTag:DropDownMenuEncryptionPolicy]; });
    }]];
    [sheet addAction:[UIAlertAction actionWithTitle:@"Key Generation Policy" style:UIAlertActionStyleDefault handler:^(UIAlertAction *a) {
        run(^{ [weakSelf showDropdownWithTag:DropDownMenuKeyGenPolicy]; });
    }]];
    [sheet addAction:[UIAlertAction actionWithTitle:@"Logout" style:UIAlertActionStyleDestructive handler:^(UIAlertAction *a) {
        run(^{
            [[SecureAuthentication sharedInstance] signOut:weakSelf.user];
            weakSelf.title = nil;
            weakSelf.response = nil;
            [weakSelf.tableView reloadData];
            [weakSelf logout];
        });
    }]];
    [sheet addAction:[UIAlertAction actionWithTitle:@"Cancel" style:UIAlertActionStyleCancel handler:nil]];
    if (sheet.popoverPresentationController) {
        sheet.popoverPresentationController.sourceView = presenter.view;
        sheet.popoverPresentationController.sourceRect = CGRectMake(CGRectGetMidX(presenter.view.bounds), 56, 1, 1);
    }
    [presenter presentViewController:sheet animated:YES completion:nil];
}

- (void)openGroups {
    if (self.navigationController) {
        [self performSegueWithIdentifier:@"groupsListSegue" sender:nil];
        return;
    }
    UIStoryboard *sb = self.storyboard ?: [UIStoryboard storyboardWithName:@"Main" bundle:nil];
    GroupsViewController *vc = [sb instantiateViewControllerWithIdentifier:@"GroupsViewController"];
    if (!vc) {
        [SVProgressHUD showErrorWithStatus:@"Unable to open Groups"];
        return;
    }
    vc.user = self.user;
    UINavigationController *nav = [[UINavigationController alloc] initWithRootViewController:vc];
    nav.modalPresentationStyle = UIModalPresentationFullScreen;
    UIViewController *host = [self optionsPresentationHost];
    [host presentViewController:nav animated:YES completion:nil];
}

- (void)promptUploadFile {
    // Match Android Upload dialog: Create a New File / Choose From Library.
    UIViewController *host = [self optionsPresentationHost];
    UIAlertController *alert = [UIAlertController alertControllerWithTitle:@"Upload a File"
                                                                   message:nil
                                                            preferredStyle:UIAlertControllerStyleActionSheet];
    __weak typeof(self) weakSelf = self;
    [alert addAction:[UIAlertAction actionWithTitle:@"Create a New File"
                                              style:UIAlertActionStyleDefault
                                            handler:^(UIAlertAction * _Nonnull action) {
        [weakSelf presentCreateTextFile];
    }]];
    [alert addAction:[UIAlertAction actionWithTitle:@"Choose From Library"
                                              style:UIAlertActionStyleDefault
                                            handler:^(UIAlertAction * _Nonnull action) {
        UIViewController *h = [weakSelf optionsPresentationHost];
        if (h.presentedViewController) {
            [h dismissViewControllerAnimated:NO completion:^{
                [weakSelf presentDocumentPicker];
            }];
        } else {
            [weakSelf presentDocumentPicker];
        }
    }]];
    [alert addAction:[UIAlertAction actionWithTitle:@"Cancel" style:UIAlertActionStyleCancel handler:nil]];
    if (alert.popoverPresentationController) {
        alert.popoverPresentationController.sourceView = host.view;
        alert.popoverPresentationController.sourceRect = CGRectMake(CGRectGetMidX(host.view.bounds), 80, 1, 1);
    }
    [host presentViewController:alert animated:YES completion:nil];
}

- (void)presentCreateTextFile {
    // Shell has no UINavigationController — push segue would fail; present modally like Android.
    UIStoryboard *sb = self.storyboard ?: [UIStoryboard storyboardWithName:@"Main" bundle:nil];
    CreateTextFileViewController *vc = [sb instantiateViewControllerWithIdentifier:@"CreateTextFileViewController"];
    if (!vc) {
        // Fallback: try segue when hosted in a nav stack.
        if (self.navigationController) {
            [self performSegueWithIdentifier:@"createTextSegue" sender:nil];
        } else {
            [SVProgressHUD showErrorWithStatus:@"Unable to open Create File"];
        }
        return;
    }
    vc.bucketName = self.bucketName;
    UINavigationController *nav = [[UINavigationController alloc] initWithRootViewController:vc];
    nav.modalPresentationStyle = UIModalPresentationFullScreen;
    [[self optionsPresentationHost] presentViewController:nav animated:YES completion:nil];
}

- (void)createS3Bucket {
    // Gap before listObjects used to leave Files blank with no spinner (first open after login).
    if (self.view.window) {
        [self showFilesLoadingHUD];
    }
    AWSManager *awsManagerInstance = [AWSManager sharedInstance];
    awsManagerInstance.delegate = self;
    [awsManagerInstance createS3BucketWithName:[self.bucketName lowercaseString] success:^{
        [self getS3BucketObjects];
    } failure:^(NSError *error){
        dispatch_async(dispatch_get_main_queue(), ^{
            self.bucketLoadInProgress = NO;
            [SVProgressHUD dismiss];
            [SVProgressHUD showErrorWithStatus:kErrorMsgSomethingWentWrong];
        });
    }];
}

- (void)getS3BucketObjects {
    if (self.orgName) {
        AppDelegate *appDelegate = (AppDelegate*)[[UIApplication sharedApplication] delegate];
        
        if (appDelegate.isNetworkReachable) {
            AWSManager *awsManagerInstance = [AWSManager sharedInstance];
            awsManagerInstance.delegate = self;
            
            if (self.view.window) {
                [self showFilesLoadingHUD];
            }
            [awsManagerInstance getBucketFiles:self.bucketName success:^(AWSS3ListObjectsOutput *bucketObjectsList) {
                [self performSelectorOnMainThread:@selector(renderFiles:)
                                       withObject:bucketObjectsList
                                    waitUntilDone:YES];
            } failure:^(NSError *error){
                dispatch_async(dispatch_get_main_queue(), ^{
                    self.bucketLoadInProgress = NO;
                    [self showMessageForAWSError:error.code];
                });
            }];
        } else {
            self.bucketLoadInProgress = NO;
            [self endRefreshing];
            [SVProgressHUD showErrorWithStatus:kErrorMsgInternetConnection];
        }
    }
}

-(void)renderFiles:(AWSS3ListObjectsOutput*)bucketObjectsList {
    self.bucketLoadInProgress = NO;
    self.hasCompletedInitialBucketLoad = YES;
    [SVProgressHUD dismiss];
    [self endRefreshing];
    
    NSMutableArray *objectsArray = [[NSMutableArray alloc] init];
    
    for (AWSS3Object *s3Object in bucketObjectsList.contents) {
        [objectsArray addObject:s3Object];
    }
    
    NSSortDescriptor *sortDescriptor = [NSSortDescriptor sortDescriptorWithKey:@"lastModified" ascending:NO];
    self.s3BucketObjectArray   =  [objectsArray sortedArrayUsingDescriptors:@[sortDescriptor]];
    
    if (self.s3BucketObjectArray.count == 0) {
        self.noItemsView.hidden = NO;
        self.tableView.hidden = YES;
    } else {
        self.noItemsView.hidden = YES;
        self.tableView.hidden = NO;
    }
    [self.tableView reloadData];
}

- (void)uploadFileAtPath:(NSURL*)filePath {
    
    [[AWSManager sharedInstance] uploadFile:filePath bucketName:self.bucketName success:^{
        dispatch_async(dispatch_get_main_queue(), ^{
            [SVProgressHUD dismiss];
        });
        [SVProgressHUD setDefaultMaskType:SVProgressHUDMaskTypeClear];
        
        // Post notification to trigger file list refresh in other view controllers
        [[NSNotificationCenter defaultCenter] postNotificationName:kNewFileCreated object:nil];
        
        // Refresh file list with a small delay to ensure S3 has indexed the new file
        dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(0.5 * NSEC_PER_SEC)), dispatch_get_main_queue(), ^{
            [self getS3BucketObjects];
        });

    } failure:^(NSError *error) {
        dispatch_async(dispatch_get_main_queue(), ^{
            [self endRefreshing];
            [self showMessageForAWSError:error.code];
        });
    }];
}

- (void)endRefreshing {
    if ([self.refreshControl isRefreshing]) {
        [self.refreshControl endRefreshing];
    }
}

- (void)refreshInvoked:(id)sender forState:(UIControlState)state {
    [self getS3BucketObjects];
}

- (void)notifyInactiveUser {
    UIAlertView *alertView = [[UIAlertView alloc] initWithTitle:kPermissionDenied
                                                        message:kErrorMsgUserInActive
                                                       delegate:self
                                              cancelButtonTitle:@"OK"
                                              otherButtonTitles:nil, nil];
    [alertView show];
}

- (void)navigationController:(UINavigationController *)navigationController willShowViewController:(UIViewController *)viewController animated:(BOOL)animated {
    [[UIApplication sharedApplication] setStatusBarStyle:UIStatusBarStyleLightContent];
}

- (void)showDropdownWithTag:(DropDownMenuTag)tag{
    
    //show encryption policy to encrypt the file
    DLAVAlertView *alertView = [[DLAVAlertView alloc] initWithTitle:nil
                                                            message:nil
                                                           delegate:nil
                                                  cancelButtonTitle:@"Cancel"
                                                  otherButtonTitles:@"Ok", nil];
    alertView.alertViewStyle = DLAVAlertViewStyleDefault;
    
    UIView *contentView = [[UIView alloc] initWithFrame:CGRectMake(0.0, 0.0, 200.0, 80.0)];
    
    
    CGRect frame = CGRectMake(0.0, 0.0, 200.0, 40.0);
    self.selectPolicyLabel = [[UILabel alloc] initWithFrame:frame];
    if (tag == DropDownMenuEncryptionPolicy) {
        self.selectPolicyLabel.text = @"Select Encryption Policy";
    } else {
        self.selectPolicyLabel.text = @"Select Key Generation Policy";
        self.selectPolicyLabel.font = [UIFont systemFontOfSize:14 weight:UIFontWeightMedium];
    }
    self.selectPolicyLabel.textAlignment = NSTextAlignmentCenter;
    
    self.dropDownMenu.tag = tag;
    [contentView addSubview:self.selectPolicyLabel];
    [contentView addSubview:self.dropDownMenu];
    
    DLAVAlertViewTheme *theme = [DLAVAlertViewTheme defaultTheme];
    theme.backgroundColor = [UIColor whiteColor];
    [alertView applyTheme:theme];
    alertView.contentView = contentView;
    
    [alertView showWithCompletion:^(DLAVAlertView *alertView, NSInteger buttonIndex) {
        if (buttonIndex == 1) {
            //Ok button is pressed
            if (tag == DropDownMenuEncryptionPolicy) {
                [[NSUserDefaults standardUserDefaults] setInteger:self.selectedEncryptionPolicyRow forKey:kSelectedEncryptionPolicy];
                [[AWSManager sharedInstance] setEncryptionPolicy:self.selectedEncryptionPolicyRow];
            } else if(tag == DropDownMenuKeyGenPolicy) {
                [[NSUserDefaults standardUserDefaults] setInteger:self.selectedKeyGenPolicyRow forKey:kSelectedKeyGenPolicy];
                [[AWSManager sharedInstance] setKeyGenerationPolicy:self.selectedKeyGenPolicyRow];
            }
            [[NSUserDefaults standardUserDefaults] synchronize];
        }
    }];
}

- (void)showMessageForAWSError :(SecureAWSS3TransferUtilityErrorType) errorType {
  if (errorType == SecureAWSS3TransferUtilityErrorUserInactive) {
        [SVProgressHUD showErrorWithStatus:kErrorMsgUserInActive];
  } else if (errorType == SecureAWSS3TransferUtilityErrorAccessDenied) {
        [SVProgressHUD showErrorWithStatus:kErrorMsgAccessDenied];
  } else if (errorType == SecureAWSS3TransferUtilityErrorNoInternetConnection) {
        [SVProgressHUD showErrorWithStatus:kErrorMsgInternetConnection];
  } else if (errorType == SecureAWSS3TransferUtilityErrorUnlockingFailed) {
        [SVProgressHUD showErrorWithStatus:kErrorMsgFileDecryptionFailed];
    } else if(errorType == SecureAWSS3TransferErrorReAuthenticationNeeded ||
              errorType == SecureAWSS3TransferErrorPasscodeAuthenticationCanceledByUser ||
              errorType == SecureAWSS3TransferUtilityErrorInvalidAppSecret) {
       
        if (errorType == BayunErrorInvalidAppSecret) {
            [SVProgressHUD showErrorWithStatus:kErrorMsgInvalidAppSecret];
        } else if (errorType == BayunErrorReAuthenticationNeeded){
            [SVProgressHUD showErrorWithStatus:kErrorMsgBayunReauthenticationNeeded];
        } else if (errorType == SecureAWSS3TransferErrorPasscodeAuthenticationCanceledByUser){
            [SVProgressHUD showErrorWithStatus:kErrorMsgPasscodeAuthenticationFailed];
        }
    } else if (errorType == SecureAWSS3TransferErrorPasscodeAuthenticationCanceledByUser) {
        [SVProgressHUD showErrorWithStatus:kErrorMsgPasscodeAuthenticationFailed];
    } else if(errorType == SecureAWSS3TransferErrorReAuthenticationNeeded) {
        [Utilities logoutUser:self.user];
        [SVProgressHUD dismiss];
    } else  {
        [SVProgressHUD showErrorWithStatus:kErrorMsgSomethingWentWrong];
    }
}

#pragma mark - UIActionSheet Delegate

-(void)actionSheet:(UIActionSheet *)actionSheet clickedButtonAtIndex:(NSInteger)buttonIndex{
    if (buttonIndex == 0) {
        //Upload is opted
        if (self.presentedViewController) {
            [self dismissViewControllerAnimated:NO completion:^{
                [self presentDocumentPicker];
            }];
        } else {
            [self presentDocumentPicker];
        }
    } else if (buttonIndex == 1) {
        [self performSegueWithIdentifier:@"groupsListSegue" sender:nil];
    } else if (buttonIndex == 2) {
        [self createMeeting];
    } else if (buttonIndex == 3) {
        [self promptJoinMeeting];
    } else if (buttonIndex == 4) {
        //encryption policy is opted
        [self showDropdownWithTag:DropDownMenuEncryptionPolicy];
    } else if (buttonIndex == 5) {
        [self showDropdownWithTag:DropDownMenuKeyGenPolicy];
    } else if (buttonIndex == 6) {
        //logout is opted
        [[SecureAuthentication sharedInstance] signOut:self.user];
        self.title = nil;
        self.response = nil;
        [self.tableView reloadData];
        [self logout];
    }
}

- (void)createMeeting {
    [BayunMeetRoomCoordinator presentCreateMeetingFrom:[self optionsPresentationHost]];
}

- (void)promptJoinMeeting {
    [BayunMeetRoomCoordinator presentJoinMeetingPromptFrom:[self optionsPresentationHost]];
}

-(void)logout {
  [self performHostLogout];
}

- (void)reloadAfterAccountSwitch {
  self.bucketLoadInProgress = NO;
  self.deferredBucketLoadStarted = NO;
  self.hasCompletedInitialBucketLoad = NO;
  self.response = nil;
  [self.tableView reloadData];
  [self refresh];
}

- (void)performHostLogout {
  NSArray *accounts = [BayunAccountRegistry accounts];
  if (accounts.count <= 1) {
    NSString *sid = [BayunAccountRegistry activeSessionId] ?: [[BayunSDK sharedInstance] sessionId];
    if (sid.length > 0) {
      [[BayunSDK sharedInstance] setSessionId:sid];
    }
    [[BayunSDK sharedInstance] clearSessionForLogoutWithLmsBaseURL:kBayunBaseURL];
    [BayunAccountRegistry removeAllAccounts];
  } else {
    // Log out only the active account; keep other signed-in sessions (web parity).
    NSString *sid = [BayunAccountRegistry activeSessionId] ?: [[BayunSDK sharedInstance] sessionId];
    if (sid.length > 0) {
      [[BayunSDK sharedInstance] setSessionId:sid];
      [[BayunSDK sharedInstance] clearSessionForLogoutWithLmsBaseURL:kBayunBaseURL];
      [BayunAccountRegistry removeAccountWithSessionId:sid];
    }
    if ([BayunAccountRegistry accounts].count > 0) {
      [self reloadAfterAccountSwitch];
      return;
    }
  }

  [[NSUserDefaults standardUserDefaults] setBool:NO forKey:kIsUserLoggedIn];
  [[NSUserDefaults standardUserDefaults] synchronize];
  self.bucketLoadInProgress = NO;
  self.deferredBucketLoadStarted = NO;
  self.hasCompletedInitialBucketLoad = NO;
  [SVProgressHUD dismiss];

  if (self.isCognitoLogin) {
    [Utilities clearKeychainAndUserDefaults];
  }
  AppDelegate *appDelegate = (AppDelegate *)[[UIApplication sharedApplication] delegate];
  [appDelegate startPasswordAuthentication];
}

- (void)presentDocumentPicker {
    UIDocumentMenuViewController *importMenu =
    [[UIDocumentMenuViewController alloc] initWithDocumentTypes:
     @[@"public.image",@"public.data",@"public.content",@"public.text",@"public.plain-text",@"public.composite-​content",@"public.audio",@"public.presentation",@"public.movie"]
                                                         inMode:UIDocumentPickerModeImport];
    
    importMenu.navigationController.navigationBar.translucent = false;
    importMenu.navigationController.navigationBar.tintColor = [UIColor whiteColor];
    importMenu.navigationController.navigationBar.barTintColor =[UIColor colorWithRed:3/255.0f green:97/255.0f blue:134/255.0f alpha:1.0] ;
    
    [importMenu addOptionWithTitle:@"Photos" image:nil order:UIDocumentMenuOrderFirst handler:^{
        
        UIImagePickerController *imagePickerController = [[UIImagePickerController alloc] init];
        imagePickerController.navigationBar.translucent = false;
        imagePickerController.navigationBar.tintColor = [UIColor whiteColor];
        imagePickerController.navigationBar.barTintColor =[UIColor colorWithRed:3/255.0f green:97/255.0f blue:134/255.0f alpha:1.0] ;
        
        imagePickerController.delegate = self;
        [self presentViewController:imagePickerController animated:YES completion:nil];
    }];
    
    [importMenu addOptionWithTitle:@"Create New File" image:nil order:UIDocumentMenuOrderFirst handler:^{
        
        [self performSegueWithIdentifier:@"createTextSegue" sender:nil];
        
    }];
    
    importMenu.delegate = self;
    self.navigationController.navigationBar.tintColor = [UIColor whiteColor];
    self.navigationController.navigationBar.barTintColor =[UIColor colorWithRed:3/255.0f green:97/255.0f blue:134/255.0f alpha:1.0] ;
    
    UIViewController *host = [self optionsPresentationHost];
    if ([importMenu respondsToSelector:@selector(popoverPresentationController)]) {
        importMenu.popoverPresentationController.sourceView = host.view;
    }
    [host presentViewController:importMenu animated:YES completion:nil];
}

- (void)prepareForSegue:(UIStoryboardSegue *)segue sender:(id)sender {
    if ([segue.identifier isEqualToString:@"createTextSegue"]) {
        CreateTextFileViewController *vc = segue.destinationViewController;
        vc.bucketName = self.bucketName;
    } else if ([segue.identifier isEqualToString:@"groupsListSegue"]) {
        GroupsViewController *vc = segue.destinationViewController;
        vc.user = self.user;
    }
}

#pragma mark - Table View Delegate methods


- (NSInteger)tableView:(UITableView *)tableView numberOfRowsInSection:(NSInteger)section {
    return self.s3BucketObjectArray.count;
}

- (UITableViewCell *)tableView:(UITableView *)tableView cellForRowAtIndexPath:(NSIndexPath *)indexPath {
    static NSString *CellIdentifier = @"Cell";
    
    UITableViewCell *cell = [tableView dequeueReusableCellWithIdentifier:CellIdentifier];
    if (cell == nil) {
        cell = [[UITableViewCell alloc] initWithStyle:UITableViewCellStyleSubtitle reuseIdentifier:CellIdentifier] ;
    }
    
    AWSS3Object *s3Object = (AWSS3Object*)[self.s3BucketObjectArray objectAtIndex:indexPath.row];
    
    NSString *fileName = [s3Object valueForKey:@"key"];
    cell.textLabel.text = [[fileName stringByReplacingOccurrencesOfString:@".txt" withString:@""] capitalizedString];
    cell.textLabel.textColor = [UIColor colorWithRed:0.220f green:0.220f blue:0.220f alpha:1.0f];
    cell.textLabel.font = [UIFont boldSystemFontOfSize:15];
    
    NSDate *fileLastModifiedDate = [s3Object valueForKey:@"lastModified"];
    
    cell.detailTextLabel.text = [NSString stringWithFormat:@"Size:%@  Last Modified: %@",
                                 [Utilities getFileSize:[s3Object valueForKey:@"size"]],
                                 [Utilities getCurrentTimeStampDateString:fileLastModifiedDate]];
    cell.detailTextLabel.font = [UIFont systemFontOfSize:12];
    cell.detailTextLabel.textColor = [UIColor colorWithRed:0.353f green:0.365f blue:0.369f alpha:1.0f];
    
    cell.accessoryType = UITableViewCellAccessoryDisclosureIndicator;
    cell.imageView.image = [UIImage imageNamed:@"fileImage"];
    cell.backgroundColor = UIColor.whiteColor;
    cell.contentView.backgroundColor = UIColor.whiteColor;
    
    NSString *downloadedFilePath = [NSTemporaryDirectory() stringByAppendingPathComponent:[s3Object valueForKey:@"key"]];
    [self setupDocumentControllerWithURL:[NSURL fileURLWithPath:downloadedFilePath]];
    
    return cell;
}

- (CGFloat)tableView:(UITableView *)tableView heightForRowAtIndexPath:(NSIndexPath *)indexPath {
    return 60;
}

- (void)tableView:(UITableView *)tableView didSelectRowAtIndexPath:(NSIndexPath *)indexPath {
    
    AWSS3Object *s3Object = (AWSS3Object*)[self.s3BucketObjectArray objectAtIndex:indexPath.row];
    
    NSString *filePath = [NSTemporaryDirectory()
                          stringByAppendingPathComponent:[s3Object valueForKey:@"key"]];
    
    [[AWSManager sharedInstance] downloadFile:[NSURL fileURLWithPath:filePath] bucketName:self.bucketName success:^{
        dispatch_async(dispatch_get_main_queue(), ^{
            [SVProgressHUD dismiss];
        });
        [self.previewController refreshCurrentPreviewItem];
    } failure:^(NSError *error) {
        [self showMessageForAWSError:error.code];
    }];
    
    self.selectedIndexPath =  indexPath;
    
    self.previewController = [[QLPreviewController alloc] init];
    self.previewController.dataSource = self;
    self.previewController.delegate = self;
    
    // start previewing the document at the current section index
    self.previewController.currentPreviewItemIndex = indexPath.row;
    
    
    [[self navigationController] pushViewController:self.previewController animated:YES];
}

- (BOOL)tableView:(UITableView *)tableView canEditRowAtIndexPath:(NSIndexPath *)indexPath {
    return YES;
}

- (void)tableView:(UITableView *)tableView commitEditingStyle:(UITableViewCellEditingStyle)editingStyle forRowAtIndexPath:(NSIndexPath *)indexPath {
    if (editingStyle == UITableViewCellEditingStyleDelete) {
        if ([[BayunSDK sharedInstance] isEmployeeActive]) {
            self.indexPathOfRowToDelete = indexPath;
            AWSS3Object *s3Object = (AWSS3Object*)[self.s3BucketObjectArray objectAtIndex:indexPath.row];
            UIAlertView *alertView = [[UIAlertView alloc] initWithTitle:kDeleteFile
                                                                message:[NSString stringWithFormat:@"Delete %@ permanently?",s3Object.key]
                                                               delegate:self cancelButtonTitle:@"Cancel"
                                                      otherButtonTitles:@"OK",nil];
            [alertView show];
        } else if ([BayunSDK sharedInstance].employeeStatus == BayunEmployeeStatusUnknown) {
            UIAlertView *alertView = [[UIAlertView alloc] initWithTitle:@""
                                                                message:kErrorMsgFileDeletionFailed
                                                               delegate:self
                                                      cancelButtonTitle:@"OK"
                                                      otherButtonTitles:nil];
            [alertView show];
        } else {
            [self notifyInactiveUser];
        }
    }
}


#pragma mark - AWSManager Delegate Methods

- (void)s3UploadProgress:(float)progress {
    [SVProgressHUD showProgress:progress status:@"Uploading"];
    [SVProgressHUD setDefaultMaskType:SVProgressHUDMaskTypeClear];
}

- (void)s3DownloadProgress:(float)progress {
    [SVProgressHUD showProgress:progress status:@"Downloading"];
    [SVProgressHUD setDefaultMaskType:SVProgressHUDMaskTypeClear];
}

#pragma mark - alert view delegate method

- (void)alertView:(UIAlertView *)alertView didDismissWithButtonIndex:(NSInteger)buttonIndex {
    if(buttonIndex == 1) {  // OK button is pressed to delete a file
        AWSS3Object *s3Object = (AWSS3Object*)[self.s3BucketObjectArray objectAtIndex:self.indexPathOfRowToDelete.row];
        [[AWSManager sharedInstance]deleteFile:s3Object.key bucketName:self.bucketName success:^{
            [SVProgressHUD dismiss];
            [self.tableView reloadData];
            [self getS3BucketObjects];
            self.indexPathOfRowToDelete = nil;
            [SVProgressHUD showSuccessWithStatus:kFileDeletedSuccessfully];
            
        } failure:^(NSError *error) {
            dispatch_async(dispatch_get_main_queue(), ^{
                [SVProgressHUD dismiss];
                [SVProgressHUD showErrorWithStatus:kErrorMsgFileDeletionFailed];
                [self.tableView reloadRowsAtIndexPaths:@[self.indexPathOfRowToDelete] withRowAnimation:UITableViewRowAnimationNone];
                self.indexPathOfRowToDelete = nil;
            });
        }];
        [SVProgressHUD show];
    }
}

#pragma mark - UIDocumentMenuDelegate

- (void)documentMenu:(UIDocumentMenuViewController *)documentMenu didPickDocumentPicker:(UIDocumentPickerViewController *)documentPicker {
    documentPicker.delegate = self;
    [self presentViewController:documentPicker animated:YES completion:nil];
}

#pragma mark - UIDocumentPickerDelegate

- (void)documentPicker:(UIDocumentPickerViewController *)controller didPickDocumentAtURL:(NSURL *)url {
    [self uploadFileAtPath:url];
}

#pragma mark - UIImagePickerControllerDelegate

- (void)imagePickerController:(UIImagePickerController *)picker didFinishPickingMediaWithInfo:(NSDictionary<NSString *,id> *)info {
    [picker dismissViewControllerAnimated:YES completion:^{
        
        // define the block to call when we get the asset based on the url (below)
        NSURL *imageRefURL = [info valueForKey:UIImagePickerControllerReferenceURL];
        __block NSString *imageName;
        
        // get the asset library and fetch the asset based on the ref url (pass in block above)
        ALAssetsLibrary* assetslibrary = [[ALAssetsLibrary alloc] init];
        [assetslibrary assetForURL:imageRefURL resultBlock:^(ALAsset *imageAsset) {
            
            ALAssetRepresentation *imageRep = [imageAsset defaultRepresentation];
            imageName = [imageRep filename];
            
            UIImage *image = [info objectForKey:UIImagePickerControllerOriginalImage];
            NSString *imageExtension = @"png";
            if(imageRefURL){
                imageExtension  = [imageRefURL pathExtension];
            }
            
            NSString *filePath = [NSTemporaryDirectory() stringByAppendingPathComponent:imageName];
            NSData *imageData;
            
            if ([[imageExtension uppercaseString] isEqualToString:@"JPG"]) {
                imageData = UIImageJPEGRepresentation(image, 0.8);
            } else {
                imageData = UIImagePNGRepresentation(image);
            }
            
            [imageData writeToFile:filePath atomically:NO];
            
            //Setting groupId and encryption policy to BayunEncryptionPolicyGroup
            [[AWSManager sharedInstance] setKeyGenerationPolicy:self.selectedKeyGenPolicyRow];
            [[AWSManager sharedInstance] setEncryptionPolicy:self.selectedEncryptionPolicyRow];
            [[AWSManager sharedInstance] setGroupId:nil];
            [self uploadFileAtPath:[NSURL fileURLWithPath:filePath]];
        } failureBlock:nil];
    }];
}

#pragma mark - UIDocumentInteractionControllerDelegate

- (UIViewController *)documentInteractionControllerViewControllerForPreview:(UIDocumentInteractionController *)interactionController {
    return self;
}


#pragma mark - QLPreviewControllerDataSource


// Returns the number of items that the preview controller should preview
- (NSInteger)numberOfPreviewItemsInPreviewController:(QLPreviewController *)previewController {
    return 1;
}

// Returns the item that the preview controller should preview
- (id)previewController:(QLPreviewController *)previewController previewItemAtIndex:(NSInteger)idx {
    NSIndexPath *selectedIndexPath = self.selectedIndexPath;
    AWSS3Object *s3Object = (AWSS3Object*)[self.s3BucketObjectArray objectAtIndex:selectedIndexPath.row];
    NSString *filePath = [NSTemporaryDirectory()
                          stringByAppendingPathComponent:[s3Object valueForKey:@"key"]];
    
    if (![QLPreviewController canPreviewItem:[NSURL fileURLWithPath:filePath]]) {
        ALAlertBanner *banner = [ALAlertBanner alertBannerForView:previewController.view
                                                            style:ALAlertBannerStyleFailure
                                                         position:ALAlertBannerPositionTop
                                                            title:@"Cannot preview file"
                                                         subtitle:@"Please choose an application from Activity menu."];
        [banner show];
    }
    return [NSURL fileURLWithPath:filePath];
}

- (void)previewControllerWillDismiss:(QLPreviewController *)controller {
    AWSManager *awsManagerInstance = [AWSManager sharedInstance];
    awsManagerInstance.delegate = self;
    [awsManagerInstance s3CancelAll];
}

#pragma mark - MKDropdownMenuDataSource

- (NSInteger)numberOfComponentsInDropdownMenu:(MKDropdownMenu *)dropdownMenu {
    return 1;
}

- (NSInteger)dropdownMenu:(MKDropdownMenu *)dropdownMenu numberOfRowsInComponent:(NSInteger)component {
     if (dropdownMenu.tag == DropDownMenuEncryptionPolicy) {
         return self.encryptionPolicies.count;
     } else {
         return self.keyGenerationPolicies.count;
     }
}

#pragma mark - MKDropdownMenuDelegate

- (CGFloat)dropdownMenu:(MKDropdownMenu *)dropdownMenu rowHeightForComponent:(NSInteger)component {
    return 0; // use default row height
}

- (CGFloat)dropdownMenu:(MKDropdownMenu *)dropdownMenu widthForComponent:(NSInteger)component {
    return 0; // use automatic width
}

- (BOOL)dropdownMenu:(MKDropdownMenu *)dropdownMenu shouldUseFullRowWidthForComponent:(NSInteger)component {
    return NO;
}

- (NSAttributedString *)dropdownMenu:(MKDropdownMenu *)dropdownMenu attributedTitleForComponent:(NSInteger)component {
    
    if (dropdownMenu.tag == DropDownMenuEncryptionPolicy) {
        NSString *encryptionPolicy = self.encryptionPolicies[self.selectedEncryptionPolicyRow];
        self.selectedEncryptionPolicy = encryptionPolicy;
        return [[NSAttributedString alloc] initWithString:encryptionPolicy
                                               attributes:@{NSFontAttributeName: [UIFont systemFontOfSize:16 weight:UIFontWeightLight],
                                                            NSForegroundColorAttributeName: [UIColor blackColor]}];
    } else if (dropdownMenu.tag == DropDownMenuKeyGenPolicy) {
        NSString *keyGenPolicy = self.keyGenerationPolicies[self.selectedKeyGenPolicyRow];
        self.selectedKeyGenPolicy = keyGenPolicy;
        return [[NSAttributedString alloc] initWithString:keyGenPolicy
                                               attributes:@{NSFontAttributeName: [UIFont systemFontOfSize:16 weight:UIFontWeightLight],
                                                            NSForegroundColorAttributeName: [UIColor blackColor]}];
    }
    return nil;
}

- (NSAttributedString *)dropdownMenu:(MKDropdownMenu *)dropdownMenu attributedTitleForSelectedComponent:(NSInteger)component {
    
    if (dropdownMenu.tag == DropDownMenuEncryptionPolicy) {
        NSString *encryptionPolicy = self.encryptionPolicies[self.selectedEncryptionPolicyRow];
        return [[NSAttributedString alloc] initWithString:encryptionPolicy
                                               attributes:@{NSFontAttributeName: [UIFont systemFontOfSize:16 weight:UIFontWeightRegular],
                                                            NSForegroundColorAttributeName: [UIColor blackColor]}];
    } else if (dropdownMenu.tag == DropDownMenuKeyGenPolicy)  {
        NSString *keyGenPolicy = self.keyGenerationPolicies[self.selectedKeyGenPolicyRow];
        return [[NSAttributedString alloc] initWithString:keyGenPolicy
                                               attributes:@{NSFontAttributeName: [UIFont systemFontOfSize:16 weight:UIFontWeightRegular],
                                                            NSForegroundColorAttributeName: [UIColor blackColor]}];
    }
    return nil;
}

- (UIView *)dropdownMenu:(MKDropdownMenu *)dropdownMenu
              viewForRow:(NSInteger)row
            forComponent:(NSInteger)component
             reusingView:(UIView *)view {
    DropDownView *dropDownView = (DropDownView*) view;
    
    if (dropDownView == nil || ![DropDownView isKindOfClass:[DropDownView class]]) {
        dropDownView = [[[NSBundle mainBundle] loadNibNamed:NSStringFromClass([DropDownView class]) owner:nil options:nil] firstObject];
    }
    if (dropdownMenu.tag == DropDownMenuEncryptionPolicy) {
        NSString *encryptionPolicy = self.encryptionPolicies[row];
        dropDownView.textLabel.text = encryptionPolicy;
    } else if (dropdownMenu.tag == DropDownMenuKeyGenPolicy) {
        NSString *keyGenPolicy = self.keyGenerationPolicies[row];
        dropDownView.textLabel.text = keyGenPolicy;
    }
    
    return dropDownView;
}

- (UIColor *)dropdownMenu:(MKDropdownMenu *)dropdownMenu backgroundColorForRow:(NSInteger)row forComponent:(NSInteger)component {
    return nil;
}

- (void)dropdownMenu:(MKDropdownMenu *)dropdownMenu didSelectRow:(NSInteger)row inComponent:(NSInteger)component {
     if (dropdownMenu.tag == DropDownMenuEncryptionPolicy) {
         self.selectedEncryptionPolicyRow = row;
     } else if (dropdownMenu.tag == DropDownMenuKeyGenPolicy) {
         self.selectedKeyGenPolicyRow = row;
     }
    [dropdownMenu reloadComponent:component];
}

@end

