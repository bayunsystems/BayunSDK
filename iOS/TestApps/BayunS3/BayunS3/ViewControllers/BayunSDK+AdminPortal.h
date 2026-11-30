//
//  BayunSDK+AdminPortal.h
//  BayunS3
//
//  Category extension to BayunSDK for Admin Portal functionality
//

#import <Foundation/Foundation.h>
#import <UIKit/UIKit.h>
#import <BayunSDK/BayunSDK.h>

@class BayunAdminViewController;

NS_ASSUME_NONNULL_BEGIN

/**
 * Category extension to BayunSDK that provides Admin Portal functionality.
 * This allows customers to easily present the AdminComponent React app.
 */
@interface BayunSDK (AdminPortal)

/**
 * Presents the Bayun Admin Portal in a modal view controller.
 *
 * @param presentingViewController The view controller from which to present the admin portal.
 * @param defaultPage The default page to show when the portal opens. Defaults to Employees List.
 */
+ (void)presentAdminPortalFrom:(UIViewController *)presentingViewController
                    defaultPage:(BayunAdminDefaultPage)defaultPage;

/**
 * Presents the Bayun Admin Portal in a modal view controller with default page (Employees List).
 *
 * @param presentingViewController The view controller from which to present the admin portal.
 */
+ (void)presentAdminPortalFrom:(UIViewController *)presentingViewController;

@end

NS_ASSUME_NONNULL_END
