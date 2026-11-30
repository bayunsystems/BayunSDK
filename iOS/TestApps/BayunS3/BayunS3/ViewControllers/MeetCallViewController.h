//
//  MeetCallViewController.h
//  BayunS3
//
//  Native Meet call: WebRTC + Socket.IO + SFrame (Android MeetCallActivity parity).
//

#import <UIKit/UIKit.h>

@interface MeetCallViewController : UIViewController

+ (instancetype)guestWithRoomId:(NSString *)roomId;
+ (instancetype)authenticatedWithRoomId:(NSString *)roomId;

@end
