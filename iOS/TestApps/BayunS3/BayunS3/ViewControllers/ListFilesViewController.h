//
//  ListFilesViewController.h
//  Bayun
//
//  Created by Preeti Gaur on 02/06/2015.
//  Copyright (c) 2023 Bayun Systems, Inc. All rights reserved.
//

#import <UIKit/UIKit.h>

@interface ListFilesViewController : UIViewController

/// When YES, hosted inside BayunMeetShellViewController (Files tab): no nav bar meet header.
@property (nonatomic, assign) BOOL embeddedInMeetShell;

@property (strong, nonatomic) IBOutlet UITableView *tableView;
@property (weak, nonatomic) IBOutlet UIView *noItemsView;

- (IBAction)moreButtonIsPressed:(id)sender;
/// Opens the same Options action sheet as the More / hamburger menu.
- (void)presentOptionsMenu;
/// Present options from an already-visible host (Meet shell). Avoids loading Files tab first.
- (void)presentOptionsMenuFromPresenter:(UIViewController *)presenter;
/// Upload flow only (Create New File / document picker), matching Android Upload.
- (void)promptUploadFile;
/// Start S3 bucket/list load in the background (no HUD). Call after Meet shell appears so Files is ready sooner.
- (void)preloadBucketInBackgroundIfNeeded;
/// After AccountSwitcher changes the active Bayun session — refresh file list for the new account.
- (void)reloadAfterAccountSwitch;
/// Full host logout (current Cognito user + Bayun session + back to Sign In).
- (void)performHostLogout;
/// YES after the first successful file list render (or empty list).
@property (nonatomic, assign, readonly) BOOL hasCompletedInitialBucketLoad;

@end
