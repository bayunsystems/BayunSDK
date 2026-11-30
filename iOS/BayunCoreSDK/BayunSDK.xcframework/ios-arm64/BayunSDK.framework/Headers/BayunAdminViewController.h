//
//  BayunAdminViewController.h
//  BayunSDK
//
//  Thin UIViewController host for the AdminComponent WKWebView. Creates the WKWebView and
//  forwards navigation/UI delegates; loading lives in BayunAdminRuntime (minimal host).
//

#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>

NS_ASSUME_NONNULL_BEGIN

/**
 * Default page options for Admin Portal
 */
typedef NS_ENUM(NSInteger, BayunAdminDefaultPage) {
    BayunAdminDefaultPageEmployees = 0,
    BayunAdminDefaultPageTransactions,
    BayunAdminDefaultPageApplications,
    BayunAdminDefaultPageGroups,
    BayunAdminDefaultPageAnalytics,
    BayunAdminDefaultPageLockboxRequests,
    BayunAdminDefaultPageTransferLockbox,
    BayunAdminDefaultPageAdminSettings,
    BayunAdminDefaultPageSecuritySettings
};

/**
 * Thin view controller that hosts the AdminComponent React app in a WKWebView.
 */
@interface BayunAdminViewController : UIViewController

/**
 * Initializes the admin view controller with a default page.
 *
 * @param defaultPage The default page to show when the portal opens.
 * @return An initialized BayunAdminViewController instance.
 */
- (instancetype)initWithDefaultPage:(BayunAdminDefaultPage)defaultPage;

@end

NS_ASSUME_NONNULL_END
