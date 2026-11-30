#import <Foundation/Foundation.h>

NS_ASSUME_NONNULL_BEGIN

/// Keychain-backed preferences for session tokens, Admin bridge keys, and related SDK fields
/// (Android `BayunSdkPrefs` / EncryptedSharedPreferences parity).
@interface BayunSdkPrefs : NSObject

+ (instancetype)shared;

- (nullable NSString *)stringForKey:(NSString *)key;
- (nullable id)objectForKey:(NSString *)key;
- (BOOL)boolForKey:(NSString *)key;
- (NSInteger)integerForKey:(NSString *)key;

- (void)setObject:(nullable id)value forKey:(NSString *)key;
- (void)setBool:(BOOL)value forKey:(NSString *)key;
- (void)setInteger:(NSInteger)value forKey:(NSString *)key;
- (void)removeObjectForKey:(NSString *)key;
- (void)removeObjectsForKeys:(NSArray<NSString *> *)keys;
- (BOOL)synchronize;

/// Clears all Bayun SDK session / Admin keys (logout).
- (void)clearBayunSessionKeys;

/// For tests: drop in-memory cache so the next access reloads from Keychain.
+ (void)clearMemoryCacheForTests;

@end

NS_ASSUME_NONNULL_END
