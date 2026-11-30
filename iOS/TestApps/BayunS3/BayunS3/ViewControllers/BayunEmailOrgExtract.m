#import "BayunEmailOrgExtract.h"

@implementation BayunEmailOrgExtract

+ (void)orgName:(NSString *__autoreleasing _Nonnull *_Nonnull)orgNameOut
    orgMemberId:(NSString *__autoreleasing _Nonnull *_Nonnull)orgMemberIdOut
       fromEmail:(NSString *)email {
    NSString *trimmed = [email stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
    if (trimmed.length == 0) {
        *orgNameOut = @"";
        *orgMemberIdOut = @"";
        return;
    }
    NSString *lower = [trimmed lowercaseString];
    // Strip tester OTP bypass suffix so domain/orgMemberId stay clean (e.g. user@org.com#skip).
    if ([lower hasSuffix:@"#skip"]) {
        lower = [[lower substringToIndex:lower.length - 5]
                 stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
    }
    NSArray<NSString *> *parts = [lower componentsSeparatedByString:@"@"];
    NSString *local = parts.firstObject ?: @"";
    NSString *domain = parts.count > 1 ? parts[1] : @"";
    // Member id is the full email/login id (not local-part only).
    *orgMemberIdOut = [lower copy];

    if (domain.length > 0) {
        *orgNameOut = [domain copy];
        return;
    }

    NSError *err = nil;
    NSRegularExpression *re = [NSRegularExpression regularExpressionWithPattern:@"org[0-9]+"
                                                                        options:0
                                                                          error:&err];
    NSTextCheckingResult *m = [re firstMatchInString:local options:0 range:NSMakeRange(0, local.length)];
    if (m && m.range.location != NSNotFound) {
        *orgNameOut = [local substringWithRange:m.range];
        return;
    }
    *orgNameOut = local.length > 0 ? [local copy] : @"";
}

@end
