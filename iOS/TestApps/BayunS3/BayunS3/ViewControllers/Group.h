//
//  Group.h
//  BayunS3
//
//  Created for compatibility with legacy API
//

#import <Foundation/Foundation.h>

@interface Group : NSObject

@property (strong, nonatomic) NSString *groupId;
@property (strong, nonatomic) NSString *name;
@property (strong, nonatomic) NSString *groupName; // Alias for name
@property (nonatomic) NSInteger type; // GroupType

@end

