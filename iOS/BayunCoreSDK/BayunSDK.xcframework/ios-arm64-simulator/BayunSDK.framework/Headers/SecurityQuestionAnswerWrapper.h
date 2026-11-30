//
//  SecurityQuestionAnswerWrapper.h
//  BayunSDK
//
//  Created by Varun Kumar1 on 17/03/25.
//

#import <Foundation/Foundation.h>

NS_ASSUME_NONNULL_BEGIN

// SecurityQuestionAnswerWrapper.h
@interface SecurityQuestionAnswerWrapper : NSObject

@property (nonatomic, copy, readonly) NSString *questionId;
@property (nonatomic, copy, readonly) NSString *question;
@property (nonatomic, copy, readonly) NSString *answer;

/**
 * Validate SQA (login): pass the server-provided questionId.
 * For Set SQA (registration), prefer initWithQuestion:answer: (JS parity).
 */
- (instancetype)initWithQuestionId:(NSString *)questionId
                          question:(NSString *)question
                            answer:(NSString *)answer;

/**
 * Set SQA only (JS parity): question text + answer.
 * questionId is left empty; native setSecurityQuestions assigns "1".."N".
 * Do not use for validateSecurityQuestions — that needs server questionIds.
 */
- (instancetype)initWithQuestion:(NSString *)question
                          answer:(NSString *)answer;

@end


NS_ASSUME_NONNULL_END


