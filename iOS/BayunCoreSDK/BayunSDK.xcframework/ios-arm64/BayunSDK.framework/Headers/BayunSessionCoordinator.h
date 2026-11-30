//
//  BayunSessionCoordinator.h
//  BayunSDK
//

#import <Foundation/Foundation.h>

NS_ASSUME_NONNULL_BEGIN

/**
 * Single entry point for session + Admin portal alignment so host apps do not duplicate
 * `prepareAdminSession` calls in different orders (which can leave prefs out of sync with
 * the C++ cookie jar).
 *
 * Matches Android `BayunSessionCoordinator.prepareForAdminPortal()`.
 */
@interface BayunSessionCoordinator : NSObject

+ (instancetype)new NS_UNAVAILABLE;
- (instancetype)init NS_UNAVAILABLE;

/** Flushes native LMS tokens and bootstrap fields into encrypted BayunSdkPrefs (same as `prepareAdminSession`). */
+ (void)prepareForAdminPortal;

@end

NS_ASSUME_NONNULL_END
