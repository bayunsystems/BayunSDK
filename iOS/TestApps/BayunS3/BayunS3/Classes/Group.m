//
//  Group.m
//  BayunS3
//
//  Created for compatibility with legacy API
//

#import "Group.h"

@implementation Group

- (NSString *)groupName {
    return self.name;
}

- (void)setGroupName:(NSString *)groupName {
    self.name = groupName;
}

@end

