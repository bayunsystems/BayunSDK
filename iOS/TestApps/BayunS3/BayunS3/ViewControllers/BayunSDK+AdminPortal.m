//
//  BayunSDK+AdminPortal.m
//  BayunS3
//
//  Category extension to BayunSDK for Admin Portal functionality
//

#import "BayunSDK+AdminPortal.h"
#import <BayunSDK/BayunSDK.h>

@implementation BayunSDK (AdminPortal)

+ (void)presentAdminPortalFrom:(UIViewController *)presentingViewController
                    defaultPage:(BayunAdminDefaultPage)defaultPage {
    if (!presentingViewController) {
        NSLog(@"[BayunSDK] Error: presentingViewController cannot be nil");
        return;
    }

    // Ensure tokens/orgKey/role are flushed before WebView Members load (Android prepareAdminSession parity).
    [BayunSessionCoordinator prepareForAdminPortal];

    // Create admin view controller
    BayunAdminViewController *adminVC = [[BayunAdminViewController alloc] initWithDefaultPage:defaultPage];
    
    // Wrap in navigation controller for better presentation
    UINavigationController *navController = [[UINavigationController alloc] initWithRootViewController:adminVC];
    navController.modalPresentationStyle = UIModalPresentationFullScreen;
    
    // Present modally
    [presentingViewController presentViewController:navController animated:YES completion:nil];
}

+ (void)presentAdminPortalFrom:(UIViewController *)presentingViewController {
    [self presentAdminPortalFrom:presentingViewController defaultPage:BayunAdminDefaultPageEmployees];
}

@end
