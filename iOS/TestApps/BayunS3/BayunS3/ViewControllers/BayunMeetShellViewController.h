//
//  BayunMeetShellViewController.h
//  BayunS3
//

#import <UIKit/UIKit.h>

@class ListFilesViewController;

NS_ASSUME_NONNULL_BEGIN

@interface BayunMeetShellViewController : UIViewController

+ (instancetype)shellWithFilesViewController:(ListFilesViewController *)filesViewController;

/// Replaces the key window root with Meet shell (bottom nav + tabs). Used after login/signup
/// and on cold start when a session is already restored.
+ (void)installAsRootFromViewController:(nullable UIViewController *)source;

/// Same as installAsRootFromViewController: but prefers an explicit window (AppDelegate launch).
+ (void)installAsRootInWindow:(nullable UIWindow *)window;

@end

NS_ASSUME_NONNULL_END
