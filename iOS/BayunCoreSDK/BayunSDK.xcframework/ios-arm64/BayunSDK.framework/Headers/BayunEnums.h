//
//  BayunCommonWrapper.h
//  BayunSDK
//
//  Created by Varun Kumar1 on 18/03/25.
//

typedef NS_ENUM(NSInteger, BayunAuthResponseCode) {
    BayunAuthResponseCodeSuccess = 1,
    BayunAuthResponseCodeVerifySecurityQuestions,
    BayunAuthResponseCodeVerifyPassphrase,
    BayunAuthResponseCodeEmployeeAuthorizationPending,
    BayunAuthResponseCodeEnableTwoFA,
    BayunAuthResponseCodeAuthenticationFailed,
    BayunAuthResponseCodeFail = 0
};

/*!
 @typedef BayunEmployeeStatus
 @brief Types of Employee Status
 */
typedef NS_ENUM(NSInteger, BayunEmployeeStatus) {
  /**Active employee with Admin rights.*/
  BayunEmployeeStatusAdmin = 0,
  /**Active employee*/
  BayunEmployeeStatusApproved,
  /**Inactive employee (inactivated by Admin)*/
  BayunEmployeeStatusCancelled,
  /**Registered employee but inactive, need to get approved by Admin. Cannot perform any operation.*/
  BayunEmployeeStatusRegistered,
  /**Active employee with Security Admin rights.*/
  BayunEmployeeStatusSecurityAdmin,
  /**Employee status unknown.*/
  BayunEmployeeStatusUnknown,
  /**Active via org AutoApprove policy (not yet explicitly Approved).*/
  BayunEmployeeStatusAutoApproved,
};
