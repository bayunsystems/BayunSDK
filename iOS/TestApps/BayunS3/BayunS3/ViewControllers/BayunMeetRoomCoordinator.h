//
//  BayunMeetRoomCoordinator.h
//  BayunS3
//

#import <UIKit/UIKit.h>

NS_ASSUME_NONNULL_BEGIN

@interface BayunMeetRoomCoordinator : NSObject

+ (void)presentCreateMeetingFrom:(UIViewController *)presenter;
+ (void)presentJoinMeetingPromptFrom:(UIViewController *)presenter;

@end

NS_ASSUME_NONNULL_END
