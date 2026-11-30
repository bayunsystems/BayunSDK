//
//  BayunMeetPlaceholderViewController.h
//  BayunS3
//

#import <UIKit/UIKit.h>

NS_ASSUME_NONNULL_BEGIN

@interface BayunMeetPlaceholderViewController : UIViewController

- (instancetype)initWithTitle:(NSString *)title
                     subtitle:(NSString *)subtitle
              primaryButtonTitle:(nullable NSString *)primaryButtonTitle
                      action:(nullable void (^)(void))action NS_DESIGNATED_INITIALIZER;

- (instancetype)initWithNibName:(nullable NSString *)nibNameOrNil bundle:(nullable NSBundle *)nibBundleOrNil NS_UNAVAILABLE;
- (instancetype)initWithCoder:(NSCoder *)coder NS_UNAVAILABLE;

@end

NS_ASSUME_NONNULL_END
