#import <Foundation/Foundation.h>

NS_ASSUME_NONNULL_BEGIN

/// Derives org name and org member id from an email when the user does not set them explicitly.
@interface BayunEmailOrgExtract : NSObject

+ (void)orgName:(NSString * _Nullable * _Nonnull)orgNameOut
    orgMemberId:(NSString * _Nullable * _Nonnull)orgMemberIdOut
       fromEmail:(NSString *)email;

@end

NS_ASSUME_NONNULL_END
