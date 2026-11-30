//
//  BayunMeetRoomCoordinator.m
//  BayunS3
//

#import "BayunMeetRoomCoordinator.h"
#import "MeetCallViewController.h"
#import "Constants.h"
#import <BayunSDK/BayunSDK.h>
#import "SVProgressHUD.h"

@implementation BayunMeetRoomCoordinator

+ (void)presentMeetCall:(MeetCallViewController *)vc from:(UIViewController *)presenter {
    UINavigationController *nav = [[UINavigationController alloc] initWithRootViewController:vc];
    nav.modalPresentationStyle = UIModalPresentationFullScreen;
    [presenter presentViewController:nav animated:YES completion:nil];
}

+ (void)presentCreateMeetingFrom:(UIViewController *)presenter {
    NSString *sessionId = [[BayunSDK sharedInstance] sessionId];
    if (sessionId.length == 0) {
        [SVProgressHUD showErrorWithStatus:@"No active Bayun session"];
        return;
    }
    [SVProgressHUD show];
    __weak UIViewController *weakPresenter = presenter;
    [[BayunSDK sharedInstance] createGroup:@"WebRTC Meeting Room"
                                 groupType:GroupTypePrivate
                                   success:^(NSString *groupId) {
        dispatch_async(dispatch_get_main_queue(), ^{
            [SVProgressHUD dismiss];
            MeetCallViewController *vc = [MeetCallViewController authenticatedWithRoomId:groupId];
            [self presentMeetCall:vc from:weakPresenter];
        });
    } failure:^(BayunError bayunError) {
        dispatch_async(dispatch_get_main_queue(), ^{
            if (bayunError == BayunErrorUserInActive) {
                [SVProgressHUD showErrorWithStatus:kPermissionDenied];
            } else {
                [SVProgressHUD showErrorWithStatus:kErrorMsgSomethingWentWrong];
            }
        });
    }];
}

+ (void)presentJoinMeetingPromptFrom:(UIViewController *)presenter {
    UIAlertController *alert = [UIAlertController alertControllerWithTitle:@"Join Meeting"
                                                                   message:@"Enter Room ID"
                                                            preferredStyle:UIAlertControllerStyleAlert];
    [alert addTextFieldWithConfigurationHandler:^(UITextField * _Nonnull textField) {
        textField.placeholder = @"Room ID";
        textField.autocapitalizationType = UITextAutocapitalizationTypeNone;
        textField.autocorrectionType = UITextAutocorrectionTypeNo;
    }];
    __weak UIViewController *weakPresenter = presenter;
    [alert addAction:[UIAlertAction actionWithTitle:@"Cancel" style:UIAlertActionStyleCancel handler:nil]];
    [alert addAction:[UIAlertAction actionWithTitle:@"Join" style:UIAlertActionStyleDefault handler:^(UIAlertAction * _Nonnull action) {
        NSString *roomId = [alert.textFields.firstObject.text stringByTrimmingCharactersInSet:
                            [NSCharacterSet whitespaceAndNewlineCharacterSet]];
        if (roomId.length == 0) {
            [SVProgressHUD showErrorWithStatus:@"Please provide the Room ID"];
            return;
        }
        [self joinMeetingWithRoomId:roomId from:weakPresenter];
    }]];
    [presenter presentViewController:alert animated:YES completion:nil];
}

+ (void)joinMeetingWithRoomId:(NSString *)roomId from:(UIViewController *)presenter {
    NSString *sessionId = [[BayunSDK sharedInstance] sessionId];
    if (sessionId.length == 0) {
        [SVProgressHUD showErrorWithStatus:@"No active Bayun session"];
        return;
    }
    [SVProgressHUD show];
    __weak UIViewController *weakPresenter = presenter;
    [[BayunSDK sharedInstance] getGroupById:roomId
                                    success:^(NSString *detailsJson) {
        (void)detailsJson;
        dispatch_async(dispatch_get_main_queue(), ^{
            [SVProgressHUD dismiss];
            MeetCallViewController *vc = [MeetCallViewController authenticatedWithRoomId:roomId];
            [self presentMeetCall:vc from:weakPresenter];
        });
    } failure:^(BayunError bayunError) {
        dispatch_async(dispatch_get_main_queue(), ^{
            NSString *mapped = [BayunSDK userFacingMessageForBayunError:bayunError];
            NSString *lower = mapped.lowercaseString ?: @"";
            if (bayunError == BayunErrorEmployeeDoesNotBelongToGroup
                || bayunError == BayunErrorInvalidGroupId
                || [lower containsString:@"not linked with the given group"]
                || [lower containsString:@"not a member"]
                || [lower containsString:@"does not belong"]) {
                [SVProgressHUD showErrorWithStatus:@"User is not a member of the specified Room Id."];
            } else if (bayunError == BayunErrorUserInActive) {
                [SVProgressHUD showErrorWithStatus:kPermissionDenied];
            } else {
                [SVProgressHUD showErrorWithStatus:mapped.length ? mapped : kErrorMsgSomethingWentWrong];
            }
        });
    }];
}

@end
