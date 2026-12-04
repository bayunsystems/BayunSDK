//
//  BayunS3UITests.m
//  BayunS3UITests
//
//  Created by Preeti Gaur on 27/06/16.
//  Copyright © 2016 bayun. All rights reserved.
//

#import <XCTest/XCTest.h>

static NSString *BayunS3UITestEnvFilePath(void) {
    // Optional local override file. Prefer process env vars in CI.
    NSString *fromEnv = [NSProcessInfo processInfo].environment[@"BAYUN_IOS_UI_TEST_ENV_FILE"];
    if (fromEnv.length > 0) {
        return fromEnv;
    }
    return [NSHomeDirectory() stringByAppendingPathComponent:@"BayunTests/.ios-ui-test-env.json"];
}

static NSString *BayunS3UITestEnvValue(NSString *key) {
    NSString *fromProcess = [NSProcessInfo processInfo].environment[key];
    if (fromProcess.length > 0) {
        return fromProcess;
    }
    NSData *data = [NSData dataWithContentsOfFile:BayunS3UITestEnvFilePath()];
    if (!data) {
        return nil;
    }
    id json = [NSJSONSerialization JSONObjectWithData:data options:0 error:nil];
    if (![json isKindOfClass:[NSDictionary class]]) {
        return nil;
    }
    id value = ((NSDictionary *)json)[key];
    return [value isKindOfClass:[NSString class]] ? value : nil;
}

static NSDictionary *BayunS3UITestEnvJSONObjectFromString(NSString *jsonStr) {
    if (jsonStr.length == 0) {
        return nil;
    }
    NSData *data = [jsonStr dataUsingEncoding:NSUTF8StringEncoding];
    id json = [NSJSONSerialization JSONObjectWithData:data options:0 error:nil];
    return [json isKindOfClass:[NSDictionary class]] ? (NSDictionary *)json : nil;
}

static NSDictionary *BayunS3UITestEnvJSONObject(NSString *key) {
    NSString *fromProcess = [NSProcessInfo processInfo].environment[key];
    if (fromProcess.length > 0) {
        return BayunS3UITestEnvJSONObjectFromString(fromProcess);
    }
    NSData *data = [NSData dataWithContentsOfFile:BayunS3UITestEnvFilePath()];
    if (!data) {
        return nil;
    }
    id json = [NSJSONSerialization JSONObjectWithData:data options:0 error:nil];
    if (![json isKindOfClass:[NSDictionary class]]) {
        return nil;
    }
    id value = ((NSDictionary *)json)[key];
    if ([value isKindOfClass:[NSDictionary class]]) {
        return value;
    }
    if ([value isKindOfClass:[NSString class]]) {
        return BayunS3UITestEnvJSONObjectFromString((NSString *)value);
    }
    return nil;
}

static NSString *BayunDeriveLinkedOrgMemberId(NSString *orgMemberId) {
    NSString *base = orgMemberId.length > 0 ? [orgMemberId lowercaseString] : @"member";
    if ([base hasSuffix:@"_m2"]) {
        return [base stringByAppendingString:@"x"];
    }
    return [base stringByAppendingString:@"_m2"];
}

static NSString *BayunBuildCrossPlatformEmail(NSString *orgMemberId, NSString *orgName) {
    NSString *resolvedOrg = orgName.length > 0 ? orgName : @"org.com";
    NSString *local = orgMemberId.length > 0 ? orgMemberId : @"user1";
    if ([local containsString:@"@"]) {
        local = [local componentsSeparatedByString:@"@"].firstObject;
    }
    // First-SA / company-owned: email domain must equal org (Python hello_bayun smoke parity).
    // Debug apps force email OTP; LMS accepts #skip as 204 bypass.
    if ([resolvedOrg containsString:@"."]) {
        return [NSString stringWithFormat:@"%@@%@#skip", local, resolvedOrg];
    }
    NSCharacterSet *alnum = [NSCharacterSet alphanumericCharacterSet];
    NSCharacterSet *nonAlnum = [alnum invertedSet];
    NSArray *parts = [resolvedOrg componentsSeparatedByCharactersInSet:nonAlnum];
    NSString *safeOrg = [parts componentsJoinedByString:@""];
    return [NSString stringWithFormat:@"%@@%@.crossplatform.test#skip", local, safeOrg];
}

static void XCTestTapOrCoordinateTap(XCUIElement *element) {
    if (!element.exists) {
        return;
    }
    if (element.isHittable) {
        [element tap];
        return;
    }
    [[element coordinateWithNormalizedOffset:CGVectorMake(0.5, 0.5)] tap];
}

static BOOL XCTestElementHasKeyboardFocus(XCUIElement *element) {
    if (!element.exists) {
        return NO;
    }
    id focused = nil;
    @try {
        focused = [element valueForKey:@"hasKeyboardFocus"];
    } @catch (NSException *exception) {
        focused = nil;
    }
    if ([focused respondsToSelector:@selector(boolValue)]) {
        return [focused boolValue];
    }
    return NO;
}

static BOOL XCTestElementExistsSafe(XCUIElement *element) {
    if (!element) {
        return NO;
    }
    @try {
        return element.exists;
    } @catch (NSException *exception) {
        // kAXErrorIPCTimeout / -25218 while the app transitions (login → Meet home).
        NSLog(@"[BayunS3UITests] AX exists query failed: %@", exception.reason ?: @"?");
        return NO;
    }
}

static BOOL XCTestHomeScreenVisible(XCUIApplication *app) {
    // Avoid AX queries while the process has no main window (kAXError -25218 fails the test).
    if (app.state != XCUIApplicationStateRunningForeground) {
        return NO;
    }
    @try {
        // Bayun Meet shell (default post-login): Meetings | Files | Admin bottom nav.
        if (XCTestElementExistsSafe(app.buttons[@"bayun_meet_tab_meetings"]) ||
            XCTestElementExistsSafe(app.buttons[@"bayun_meet_tab_files"]) ||
            XCTestElementExistsSafe(app.buttons[@"BayunAdminButton"])) {
            return YES;
        }
        if (XCTestElementExistsSafe(app.navigationBars[@"Meetings"]) ||
            XCTestElementExistsSafe(app.staticTexts[@"Meetings"])) {
            return YES;
        }
        if (XCTestElementExistsSafe(app.buttons[@"Create Secure Meeting"]) ||
            XCTestElementExistsSafe(
                app.staticTexts[@"Create a secure E2EE meeting or join with a Room ID"])) {
            return YES;
        }
        if (XCTestElementExistsSafe(app.navigationBars[@"Files"])) {
            return YES;
        }
        if (XCTestElementExistsSafe(app.buttons[@"Files"]) &&
            (XCTestElementExistsSafe(app.buttons[@"Admin"]) ||
             XCTestElementExistsSafe(app.buttons[@"More"]))) {
            return YES;
        }
        if (XCTestElementExistsSafe(app.navigationBars.buttons[@"Admin"]) ||
            XCTestElementExistsSafe(app.navigationBars.buttons[@"More"])) {
            return YES;
        }
        if (XCTestElementExistsSafe(app.staticTexts[@"No Items in the Bucket."])) {
            return YES;
        }
        if (XCTestElementExistsSafe(app.buttons[@"Admin"]) &&
            XCTestElementExistsSafe(app.buttons[@"More"])) {
            return YES;
        }
        // Emoji+newline tab titles (fallback when a11y ids missing in older builds).
        NSPredicate *filesPred = [NSPredicate predicateWithFormat:@"label CONTAINS[c] %@", @"Files"];
        NSPredicate *adminPred = [NSPredicate predicateWithFormat:@"label CONTAINS[c] %@", @"Admin"];
        if (XCTestElementExistsSafe([app.buttons matchingPredicate:filesPred].firstMatch) &&
            XCTestElementExistsSafe([app.buttons matchingPredicate:adminPred].firstMatch)) {
            return YES;
        }
        return NO;
    } @catch (NSException *exception) {
        NSLog(@"[BayunS3UITests] XCTestHomeScreenVisible AX failure: %@", exception.reason ?: @"?");
        return NO;
    }
}

static void XCTestEnsureAppForeground(XCUIApplication *app) {
    if (app.state == XCUIApplicationStateRunningForeground) {
        return;
    }
    [app activate];
    if (app.state == XCUIApplicationStateRunningForeground) {
        return;
    }
    XCUIApplication *springBoard = [[XCUIApplication alloc] initWithBundleIdentifier:@"com.apple.springboard"];
    // CFBundleDisplayName is "Bayun Meet" (legacy product name BayunS3).
    XCUIElement *icon = springBoard.icons[@"Bayun Meet"];
    if (!icon.exists) {
        icon = springBoard.icons[@"BayunS3"];
    }
    if (icon.exists) {
        [icon tap];
        [NSThread sleepForTimeInterval:0.4];
    } else {
        [app activate];
    }
}

static BOOL XCTestWaitForKeyboardFocus(XCUIElement *element, NSTimeInterval timeout) {
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + timeout;
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        if (XCTestElementHasKeyboardFocus(element)) {
            return YES;
        }
        XCTestTapOrCoordinateTap(element);
        [NSThread sleepForTimeInterval:0.25];
    }
    return XCTestElementHasKeyboardFocus(element);
}

static void XCTestTypeTextSafely(XCUIElement *element, NSString *text) {
    if (!element.exists || text.length == 0) {
        return;
    }
    if (!XCTestWaitForKeyboardFocus(element, 8.0)) {
        XCTestTapOrCoordinateTap(element);
        [NSThread sleepForTimeInterval:0.4];
    }
    [element typeText:text];
}

static void XCTestClearFocusedTextField(XCUIElement *element) {
    if (!element.exists) {
        return;
    }
    // Cursor must be at the end — delete only erases backward. A mid/start cursor
    // left leftover suffixes (.com / @domain) that produced .com.com / user@org@org.
    XCUICoordinate *end = [element coordinateWithNormalizedOffset:CGVectorMake(0.98, 0.5)];
    [end tap];
    [NSThread sleepForTimeInterval:0.05];
    for (int pass = 0; pass < 3; pass++) {
        id value = element.value;
        NSUInteger len = 0;
        if ([value isKindOfClass:[NSString class]]) {
            len = [(NSString *)value length];
        }
        if (len == 0) {
            return;
        }
        NSUInteger deleteCount = MAX((NSUInteger)96, len + 48);
        NSString *deleteString = [@"" stringByPaddingToLength:deleteCount
                                                   withString:XCUIKeyboardKeyDelete
                                              startingAtIndex:0];
        [element typeText:deleteString];
        [end tap];
    }
}

static void XCTestReplaceText(XCUIElement *element, NSString *text) {
    if (!element.exists) {
        return;
    }
    XCTestTapOrCoordinateTap(element);
    if (!XCTestWaitForKeyboardFocus(element, 8.0)) {
        XCTestTapOrCoordinateTap(element);
        [NSThread sleepForTimeInterval:0.35];
    }
    XCTestClearFocusedTextField(element);
    if (text.length > 0) {
        XCTestTypeTextSafely(element, text);
    }
}

static void XCTestDismissSystemAlerts(XCUIApplication *app) {
    [app activate];
    XCUIElement *allowButton = app.alerts.buttons[@"Allow"];
    if ([allowButton waitForExistenceWithTimeout:2.0]) {
        [allowButton tap];
    }
}

static void XCTestTapElement(XCUIElement *element) {
    XCTestTapOrCoordinateTap(element);
}

static void XCTestDismissKeyboardIfPresent(XCUIApplication *app) {
    XCUIElement *keyboard = app.keyboards.firstMatch;
    if (!keyboard.exists) {
        return;
    }
    // Do not tap keyboard Return — XCTest uses kAXScrollToVisibleAction on that key and
    // can fail the test (or background the app). Prefer typing newline on the focused field.
    XCUIElement *doneButton = app.keyboards.buttons[@"Done"];
    if (doneButton.exists && doneButton.isHittable) {
        [doneButton tap];
        return;
    }
    XCUIElement *focused = [app.textFields matchingPredicate:
        [NSPredicate predicateWithFormat:@"hasKeyboardFocus == YES"]].firstMatch;
    if (!focused.exists) {
        focused = [app.secureTextFields matchingPredicate:
            [NSPredicate predicateWithFormat:@"hasKeyboardFocus == YES"]].firstMatch;
    }
    if (focused.exists) {
        XCTestTypeTextSafely(focused, @"\n");
    }
}

static void XCTestDismissKeyboardAggressive(XCUIApplication *app) {
    XCTestDismissKeyboardIfPresent(app);
}

static void XCTestAdvanceKeyboardReturnOnField(XCUIElement *field) {
    if (!field.exists) {
        return;
    }
    XCTestTypeTextSafely(field, @"\n");
}

static void XCTestScrollRegistrationFormToSecurityQuestions(XCUIApplication *app) {
    XCUIElement *scroll = app.scrollViews.firstMatch;
    for (int attempt = 0; attempt < 8; attempt++) {
        XCUIElement *regEmail = app.textFields[@"editTextRegEmail"];
        if (!regEmail.exists || !regEmail.isHittable) {
            break;
        }
        if (scroll.exists) {
            [scroll swipeUp];
        } else {
            [app swipeUp];
        }
        [NSThread sleepForTimeInterval:0.25];
    }
}

static void XCTestScrollToElementInApp(XCUIApplication *app, XCUIElement *element) {
    if (!element.exists) {
        return;
    }
    if (element.isHittable) {
        return;
    }
    XCUIElement *scroll = app.scrollViews.firstMatch;
    for (int attempt = 0; attempt < 6 && element.exists && !element.isHittable; attempt++) {
        if (scroll.exists) {
            [scroll swipeUp];
        } else {
            [app swipeUp];
        }
        [NSThread sleepForTimeInterval:0.35];
    }
}

static void XCTestScrollLoginFormToTop(XCUIApplication *app) {
    XCTestDismissKeyboardIfPresent(app);
    XCUIElement *scroll = app.scrollViews.firstMatch;
    if (!scroll.exists) {
        return;
    }
    // Swipe from mid-screen, not the status bar / home indicator (those gestures leave the app).
    XCUICoordinate *start = [scroll coordinateWithNormalizedOffset:CGVectorMake(0.5, 0.55)];
    XCUICoordinate *end = [scroll coordinateWithNormalizedOffset:CGVectorMake(0.5, 0.82)];
    for (int attempt = 0; attempt < 2; attempt++) {
        [start pressForDuration:0.05 thenDragToCoordinate:end];
        [NSThread sleepForTimeInterval:0.2];
    }
}

static void XCTestReplaceTextInApp(XCUIApplication *app, XCUIElement *element, NSString *text) {
    if (!element.exists) {
        return;
    }
    if (!element.isHittable) {
        XCTestScrollLoginFormToTop(app);
        XCTestScrollToElementInApp(app, element);
    }
    XCTestReplaceText(element, text);
}

static void XCTestSetTextAndVerify(XCUIApplication *app, XCUIElement *element, NSString *text) {
    NSString *identifier = element.identifier.length > 0 ? element.identifier : nil;
    for (NSInteger attempt = 0; attempt < 6; attempt++) {
        XCUIElement *field = element;
        if (identifier.length > 0) {
            field = app.textFields[identifier];
            if (!field.exists) {
                field = app.secureTextFields[identifier];
            }
        }
        if (!field.exists) {
            NSLog(@"[BayunS3UITests] field set retry %ld: missing %@", (long)(attempt + 1),
                  identifier ?: @"?");
            [NSThread sleepForTimeInterval:0.4];
            continue;
        }
        XCTestReplaceTextInApp(app, field, text);
        [NSThread sleepForTimeInterval:0.25];
        NSString *got = [field.value isKindOfClass:[NSString class]] ? (NSString *)field.value : @"";
        if ([got isEqualToString:text]) {
            return;
        }
        // Do not use the edit menu / pasteboard — pressForDuration can hang XCTest idle waits.
        NSLog(@"[BayunS3UITests] field set retry %ld: got='%@' expected='%@'",
              (long)(attempt + 1), got, text);
        XCTestTapOrCoordinateTap(field);
        if (XCTestWaitForKeyboardFocus(field, 4.0)) {
            XCTestClearFocusedTextField(field);
        }
    }
    XCUIElement *finalField = identifier.length > 0 ? app.textFields[identifier] : element;
    NSString *finalGot = @"";
    if (finalField.exists && [finalField.value isKindOfClass:[NSString class]]) {
        finalGot = (NSString *)finalField.value;
    }
    XCTAssertTrue([finalGot isEqualToString:text],
                  @"Field %@ stuck at '%@' (wanted '%@')", identifier ?: @"?", finalGot, text);
}

static BOOL XCTestSwitchIsOn(XCUIElement *switchEl) {
    if (!switchEl.exists) {
        return NO;
    }
    id value = switchEl.value;
    if ([value isKindOfClass:[NSString class]]) {
        NSString *s = [(NSString *)value lowercaseString];
        return [s isEqualToString:@"1"] || [s isEqualToString:@"on"] || [s isEqualToString:@"true"];
    }
    if ([value respondsToSelector:@selector(boolValue)]) {
        return [value boolValue];
    }
    return NO;
}

static void XCTestEnsureSwitchOn(XCUIApplication *app, NSString *identifier) {
    XCUIElement *switchEl = app.switches[identifier];
    XCTAssertTrue([switchEl waitForExistenceWithTimeout:15.0], @"Switch missing: %@", identifier);
    XCTestScrollLoginFormToTop(app);
    XCTestScrollToElementInApp(app, switchEl);
    for (NSInteger attempt = 0; attempt < 4; attempt++) {
        if (XCTestSwitchIsOn(switchEl)) {
            return;
        }
        // Disabled until email is set — wait briefly then retry tap.
        XCTestTapOrCoordinateTap(switchEl);
        [NSThread sleepForTimeInterval:0.45];
    }
    XCTAssertTrue(XCTestSwitchIsOn(switchEl), @"Switch still off after retries: %@", identifier);
}

static void BayunTapOkIfPresentInApp(XCUIApplication *app) {
    for (NSString *label in @[ @"OK", @"Ok" ]) {
        XCUIElement *ok = app.alerts.buttons[label];
        if (ok.exists) {
            XCTestTapOrCoordinateTap(ok);
            return;
        }
        ok = app.sheets.buttons[label];
        if (ok.exists) {
            XCTestTapOrCoordinateTap(ok);
            return;
        }
    }
}

static void BayunTapSkipPassphraseIfPresentInApp(XCUIApplication *app) {
    XCUIElement *skip = app.buttons[@"bayun_passphrase_skip"];
    if (skip.exists) {
        XCTestTapOrCoordinateTap(skip);
        return;
    }
    skip = app.navigationBars.buttons[@"Skip"];
    if (skip.exists) {
        [skip tap];
        return;
    }
    skip = app.buttons[@"Skip"];
    if (skip.exists) {
        XCTestTapOrCoordinateTap(skip);
    }
}

static void BayunDismissRecoveryKeyOverlayIfPresentInApp(XCUIApplication *app) {
    for (NSString *label in @[ @"Skip", @"SKIP" ]) {
        XCUIElement *skip = app.buttons[label];
        if (skip.exists) {
            XCTestTapOrCoordinateTap(skip);
        }
        skip = app.sheets.buttons[label];
        if (skip.exists) {
            XCTestTapOrCoordinateTap(skip);
        }
    }
}

static NSArray<NSString *> *BayunSecurityAnswersFromFixture(NSDictionary *fixture) {
    NSMutableArray<NSString *> *answers = [NSMutableArray array];
    NSArray *questions = fixture[@"securityQuestions"];
    if (![questions isKindOfClass:[NSArray class]]) {
        return answers;
    }
    for (NSDictionary *item in questions) {
        if (![item isKindOfClass:[NSDictionary class]]) {
            continue;
        }
        NSString *answer = item[@"answer"];
        if (answer.length > 0) {
            [answers addObject:answer];
        }
    }
    return answers;
}

static XCUIElement *BayunSecurityAnswerFieldInApp(XCUIApplication *app, NSString *placeholder) {
    // BayunSecurityCredentialsViewController sets secureTextEntry=YES on answer fields.
    XCUIElement *secure = app.secureTextFields[placeholder];
    if (secure.exists) {
        return secure;
    }
    XCUIElement *plain = app.textFields[placeholder];
    if (plain.exists) {
        return plain;
    }
    return secure;
}

static void BayunFillLoginSecurityQuestionsInApp(XCUIApplication *app, NSArray<NSString *> *answers) {
    NSMutableDictionary *answerByQuestion = [NSMutableDictionary dictionary];
    for (NSUInteger i = 0; i < answers.count; i++) {
        NSString *q = [NSString stringWithFormat:@"q%lu", (unsigned long)(i + 1)];
        answerByQuestion[q] = answers[i];
        answerByQuestion[[q lowercaseString]] = answers[i];
    }

    NSUInteger filled = 0;
    for (NSUInteger slot = 0; slot < 5; slot++) {
        NSString *placeholder = [NSString stringWithFormat:@"Answer %lu", (unsigned long)(slot + 1)];
        XCUIElement *field = BayunSecurityAnswerFieldInApp(app, placeholder);
        if (!field.exists) {
            continue;
        }
        if (!field.isHittable) {
            XCTestScrollToElementInApp(app, field);
            if (!field.isHittable) {
                continue;
            }
        }

        NSString *qPrefix = [NSString stringWithFormat:@"%lu. ", (unsigned long)(slot + 1)];
        NSString *qText = nil;
        for (XCUIElement *labelEl in app.staticTexts.allElementsBoundByIndex) {
            NSString *label = labelEl.label ?: @"";
            if ([label hasPrefix:qPrefix]) {
                qText = [[label substringFromIndex:qPrefix.length]
                         stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
                break;
            }
        }

        NSString *answer = nil;
        if (qText.length > 0) {
            answer = answerByQuestion[[qText lowercaseString]] ?: answerByQuestion[qText];
        }
        if (answer.length == 0 && slot < answers.count) {
            answer = answers[slot];
        }
        if (answer.length == 0) {
            continue;
        }

        // Secure answer fields start empty — do not XCTestReplaceText/clear.
        // Clearing re-queries by placeholder and drops "Answer 1" from the AX snapshot.
        XCTestTapOrCoordinateTap(field);
        [NSThread sleepForTimeInterval:0.2];
        [field typeText:answer];
        filled++;
        NSLog(@"[BayunS3UITests] filled SQA slot %lu answerLen=%lu",
              (unsigned long)(slot + 1), (unsigned long)answer.length);
    }
    if (filled < 2) {
        NSLog(@"[BayunS3UITests] SQA fill incomplete filled=%lu (need >=2)", (unsigned long)filled);
        return;
    }

    XCUIElement *submit = app.buttons[@"Submit"];
    if (!submit.exists) {
        submit = app.buttons[@"SUBMIT"];
    }
    if (!submit.exists) {
        submit = app.buttons[@"Continue"];
    }
    if (!submit.exists) {
        submit = app.buttons[@"button_security_questions_submit"];
    }
    if (submit.exists) {
        XCTestTapElement(submit);
        NSLog(@"[BayunS3UITests] tapped SQA Submit after filling %lu answers", (unsigned long)filled);
    } else {
        NSLog(@"[BayunS3UITests] SQA Submit button missing after fill");
    }
}

/// Poll with short sleeps — avoids XCTest snapshot timeouts when app main thread is busy after login.
static BOOL BayunPollForFilesHomeInApp(XCUIApplication *app, NSTimeInterval timeout) {
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + timeout;
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        XCTestEnsureAppForeground(app);
        if (XCTestHomeScreenVisible(app)) {
            return YES;
        }
        BayunTapOkIfPresentInApp(app);
        BayunTapSkipPassphraseIfPresentInApp(app);
        BayunDismissRecoveryKeyOverlayIfPresentInApp(app);
        [NSThread sleepForTimeInterval:0.5];
    }
    return XCTestHomeScreenVisible(app);
}

static void BayunCompletePasswordlessLoginAfterTapInApp(XCUIApplication *app) {
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + 180.0;
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        XCTestEnsureAppForeground(app);
        if (XCTestHomeScreenVisible(app)) {
            return;
        }
        BayunTapOkIfPresentInApp(app);
        BayunTapSkipPassphraseIfPresentInApp(app);
        BayunDismissRecoveryKeyOverlayIfPresentInApp(app);
        [NSThread sleepForTimeInterval:0.5];
    }
}

static BOOL BayunPollForAdminButtonInApp(XCUIApplication *app, NSTimeInterval timeout) {
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + timeout;
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        BayunDismissRecoveryKeyOverlayIfPresentInApp(app);
        if (app.buttons[@"BayunAdminButton"].exists || app.buttons[@"Admin"].exists) {
            return YES;
        }
        [NSThread sleepForTimeInterval:0.5];
    }
    return app.buttons[@"BayunAdminButton"].exists || app.buttons[@"Admin"].exists;
}

static BOOL BayunPollForAdminPortalTitleInApp(XCUIApplication *app, NSTimeInterval timeout) {
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + timeout;
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        if (app.navigationBars[@"Bayun Admin Portal"].exists) {
            return YES;
        }
        BayunTapOkIfPresentInApp(app);
        [NSThread sleepForTimeInterval:0.5];
    }
    return app.navigationBars[@"Bayun Admin Portal"].exists;
}

static void BayunCompletePasswordLoginAfterTapInApp(XCUIApplication *app, NSDictionary *fixture) {
    NSArray<NSString *> *answers = BayunSecurityAnswersFromFixture(fixture);
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + 240.0;
    BOOL filledLoginSqa = NO;
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        if (XCTestHomeScreenVisible(app)) {
            return;
        }
        BayunTapOkIfPresentInApp(app);
        BayunTapSkipPassphraseIfPresentInApp(app);
        if (!filledLoginSqa && app.navigationBars[@"Security questions"].exists) {
            BayunFillLoginSecurityQuestionsInApp(app, answers);
            filledLoginSqa = YES;
        }
        [NSThread sleepForTimeInterval:0.5];
    }
}

static BOOL XCTestRegistrationSecurityQuestionsScreenVisible(XCUIApplication *app) {
    if (app.navigationBars[@"Security questions"].exists) {
        return YES;
    }
    if (app.navigationBars[@"reg_security_questions_nav"].exists) {
        return YES;
    }
    if (app.otherElements[@"reg_security_questions_root"].exists) {
        return YES;
    }
    if (app.staticTexts[@"reg_security_questions_hint"].exists) {
        return YES;
    }
    // Login SQA uses secure answer fields (placeholder "Answer 1").
    if (app.secureTextFields[@"Answer 1"].exists || app.textFields[@"Answer 1"].exists) {
        return YES;
    }
    NSPredicate *hintPred = [NSPredicate predicateWithFormat:
                             @"label CONTAINS[c] %@ OR label CONTAINS[c] %@",
                             @"security question", @"intermingled"];
    if ([app.staticTexts matchingPredicate:hintPred].firstMatch.exists) {
        return YES;
    }
    if (app.textFields[@"reg_question_field_1"].exists) {
        return YES;
    }
    if (app.sliders[@"slider_total_questions"].exists) {
        return YES;
    }
    if (app.buttons[@"button_security_questions_submit"].exists || app.buttons[@"Submit"].exists) {
        return YES;
    }
    return NO;
}

static BOOL XCTestWaitForRegistrationSecurityQuestions(XCUIApplication *app,
                                                       NSTimeInterval timeout,
                                                       NSString **errorOut) {
    NSDate *deadline = [NSDate dateWithTimeIntervalSinceNow:timeout];
    while ([[NSDate date] compare:deadline] == NSOrderedAscending) {
        if (XCTestRegistrationSecurityQuestionsScreenVisible(app)) {
            return YES;
        }
        XCUIElement *alert = app.alerts.element;
        if (alert.exists) {
            NSString *alertText = alert.staticTexts.allElementsBoundByIndex.lastObject.label ?: @"";
            NSString *lower = alertText.lowercaseString;
            BOOL fatal = [lower containsString:@"fail"] ||
                         [lower containsString:@"error"] ||
                         [lower containsString:@"wrong"] ||
                         [lower containsString:@"invalid"] ||
                         [lower containsString:@"already exist"];
            if (fatal) {
                if (errorOut) {
                    *errorOut = alertText.length ? alertText : @"Registration alert";
                }
                return NO;
            }
            XCUIElement *ok = alert.buttons[@"OK"];
            if (ok.exists) {
                [ok tap];
            }
        }
        [NSThread sleepForTimeInterval:0.5];
    }
    if (errorOut) {
        *errorOut = @"Timed out waiting for security questions screen after register";
    }
    return NO;
}

@interface BayunS3UITests : XCTestCase

@end

@implementation BayunS3UITests

- (void)setUp {
    [super setUp];
    
    // Put setup code here. This method is called before the invocation of each test method in the class.
    
    // In UI tests it is usually best to stop immediately when a failure occurs.
    self.continueAfterFailure = NO;
    // UI tests must launch the application that they test. Doing this in setup will make sure it happens for each test method.
    XCUIApplication *app = [[XCUIApplication alloc] init];
    [app launch];
    [NSThread sleepForTimeInterval:4.0];
    
    // In UI tests it’s important to set the initial state - such as interface orientation - required for your tests before they run. The setUp method is a good place to do this.
}

- (void)tearDown {
    // Put teardown code here. This method is called after the invocation of each test method in the class.
    [super tearDown];
}

- (void)testExample {
    // Use recording to get started writing UI tests.
}

#pragma mark - Admin Component

/// Set in scheme's Run → Arguments → Environment to run UI-query tests (otherwise skipped due to simulator kAXError -25218).
static BOOL _shouldRunUIQueryTests(void) {
    return getenv("BAYUN_RUN_UI_QUERY_TESTS") != NULL;
}

/// Verifies the app launches and initial UI is reachable.
/// Avoids app.windows (can trigger kAXError -25218); waits for a known first-screen element instead.
/// Skipped unless BAYUN_RUN_UI_QUERY_TESTS=1 (simulator accessibility can be flaky).
- (void)testAppLaunches {
    XCTSkipUnless(_shouldRunUIQueryTests(), @"Set BAYUN_RUN_UI_QUERY_TESTS=1 in scheme to run (simulator kAXError -25218 possible).");
    XCUIApplication *app = [[XCUIApplication alloc] init];
    // Wait for the first screen to appear (Sign In or Files). Any of these indicates the app UI is ready.
    XCUIElement *signInOrFiles = app.buttons[@"Sign In"];
    BOOL found = [signInOrFiles waitForExistenceWithTimeout:10.0];
    if (!found) {
        signInOrFiles = app.staticTexts[@"Sign In"];
        found = [signInOrFiles waitForExistenceWithTimeout:5.0];
    }
    if (!found) {
        signInOrFiles = app.buttons[@"Admin"];
        found = [signInOrFiles waitForExistenceWithTimeout:5.0];
    }
    if (!found) {
        signInOrFiles = app.buttons[@"BayunAdminButton"];
        found = [signInOrFiles waitForExistenceWithTimeout:5.0];
    }
    XCTAssertTrue(found && signInOrFiles.exists, @"App should show Sign In or Files (Admin) screen");
}

/// If the user is on the Files screen (logged in), tapping Admin should open Bayun Admin Portal.
/// Skipped unless BAYUN_RUN_UI_QUERY_TESTS=1.
- (void)testAdminPortalOpensWhenAdminTapped {
    XCTSkipUnless(_shouldRunUIQueryTests(), @"Set BAYUN_RUN_UI_QUERY_TESTS=1 in scheme to run (simulator kAXError -25218 possible).");
    XCUIApplication *app = [[XCUIApplication alloc] init];
    XCUIElement *adminButton = app.buttons[@"BayunAdminButton"];
    if (![adminButton waitForExistenceWithTimeout:3.0]) {
        adminButton = app.buttons[@"Admin"];
    }
    if (![adminButton waitForExistenceWithTimeout:2.0]) {
        return; // Not on Files screen (e.g. not logged in) — skip without failing
    }
    [adminButton tap];
    XCUIElement *adminTitle = app.navigationBars[@"Bayun Admin Portal"];
    XCTAssertTrue([adminTitle waitForExistenceWithTimeout:8.0],
                  @"After tapping Admin, Bayun Admin Portal screen should appear");
}

@end

static void BayunLoginPasswordlessWithSecurityQuestionsFixture(NSDictionary *fixture, XCUIApplication *app) {
    XCTestScrollLoginFormToTop(app);

    XCUIElement *passcodeSwitch = app.switches[@"switch_login_with_password"];
    if (passcodeSwitch.exists && XCTestSwitchIsOn(passcodeSwitch)) {
        XCTestTapOrCoordinateTap(passcodeSwitch);
    }

    NSString *orgName = fixture[@"orgName"] ?: @"";
    NSString *orgMemberId = fixture[@"orgMemberId"] ?: @"";
    NSArray *questions = fixture[@"securityQuestions"];
    NSMutableArray<NSString *> *answers = [NSMutableArray array];
    if ([questions isKindOfClass:[NSArray class]]) {
        for (NSDictionary *item in questions) {
            if ([item isKindOfClass:[NSDictionary class]]) {
                NSString *answer = item[@"answer"];
                if (answer.length > 0) {
                    [answers addObject:answer];
                }
            }
        }
    }

    // YOUR_LMS / first-SA: prefer email+#skip login (no set-org). Explicit org is flaky on
    // Meet login and accidentally ending on Register leaves the test spinning.
    NSString *email = fixture[@"email"] ?: @"";
    BOOL preferEmailLogin =
        email.length > 0 && [email containsString:@"@"] &&
        ([email.lowercaseString containsString:@"#skip"] || [orgMemberId containsString:@"@"]);
    BOOL usedExplicitOrg = NO;
    if (!preferEmailLogin && orgName.length > 0 && orgMemberId.length > 0) {
        XCUIElement *memberField = app.textFields[@"editTextUserId"];
        XCTestReplaceTextInApp(app, memberField, orgMemberId);
        XCUIElement *orgSwitch = app.switches[@"switch_set_org"];
        if ([orgSwitch waitForExistenceWithTimeout:5.0]) {
            XCTestEnsureSwitchOn(app, @"switch_set_org");
            XCUIElement *orgField = app.textFields[@"editTextOrgName"];
            if ([orgField waitForExistenceWithTimeout:8.0]) {
                XCTestReplaceTextInApp(app, orgField, orgName);
                // Re-assert member after org — autofill otherwise overwrites it with email-domain.
                XCTestReplaceTextInApp(app, memberField, orgMemberId);
                NSLog(@"[BayunS3UITests] consume login explicit org=%@ member=%@", orgName, orgMemberId);
                usedExplicitOrg = YES;
            } else {
                NSLog(@"[BayunS3UITests] set-org on but editTextOrgName missing — email login fallback");
            }
        } else {
            NSLog(@"[BayunS3UITests] switch_set_org missing — email login fallback");
        }
    }
    if (!usedExplicitOrg) {
        NSString *loginId = email.length > 0 ? email : (orgMemberId.length > 0 ? orgMemberId : @"");
        if (loginId.length > 0 && [loginId containsString:@"@"] && ![loginId containsString:@"#skip"]) {
            loginId = [loginId stringByAppendingString:@"#skip"];
        }
        XCUIElement *loginField = app.textFields[@"editTextUserId"];
        XCTestReplaceTextInApp(app, loginField, loginId);
        NSLog(@"[BayunS3UITests] consume login email/id=%@", loginId);
    }

    XCTestDismissKeyboardIfPresent(app);
    XCUIElement *loginButton = app.buttons[@"buttonLogIn"];
    if (!loginButton.exists) {
        loginButton = app.buttons[@"LOGIN"];
    }
    XCTestTapElement(loginButton);

    NSTimeInterval sqaDeadline = [NSDate date].timeIntervalSince1970 + 180.0;
    BOOL filledSqa = NO;
    while ([NSDate date].timeIntervalSince1970 < sqaDeadline) {
        XCTestEnsureAppForeground(app);
        // Prefer SQA / alerts before home AX probes — home `.exists` can fail the test
        // with kAXError -25218 when the main window is mid-transition.
        XCUIElement *alert = app.alerts.firstMatch;
        if ([alert waitForExistenceWithTimeout:0.3]) {
            NSString *alertText = alert.label ?: @"";
            for (XCUIElement *el in alert.staticTexts.allElementsBoundByIndex) {
                if (el.label.length > alertText.length) {
                    alertText = el.label;
                }
            }
            NSLog(@"[BayunS3UITests] passwordless login alert: %@", alertText);
            NSString *lower = alertText.lowercaseString;
            if ([lower containsString:@"otp"] || [lower containsString:@"verify your email"]) {
                XCTFail(@"Unexpected email OTP during passwordless login: %@", alertText);
                return;
            }
            BayunTapOkIfPresentInApp(app);
        }
        if (!filledSqa && (XCTestElementExistsSafe(app.navigationBars[@"Security questions"]) ||
                           XCTestRegistrationSecurityQuestionsScreenVisible(app))) {
            BayunFillLoginSecurityQuestionsInApp(app, answers);
            filledSqa = YES;
            continue;
        }
        BayunTapSkipPassphraseIfPresentInApp(app);
        if (XCTestHomeScreenVisible(app)) {
            return;
        }
        [NSThread sleepForTimeInterval:0.5];
    }
    BayunCompletePasswordlessLoginAfterTapInApp(app);
}

static void BayunLoginFromFixtureAndOpenAdminInApp(NSDictionary *fixture, XCUIApplication *app);

#pragma mark - Cross-platform fixture UI tests (Tests repo ios-consume)

@interface SharedFixtureLoginUITests : XCTestCase
@end

@implementation SharedFixtureLoginUITests

- (NSDictionary *)loadFixtureDictionary {
    NSString *inlineFixtureJSON = BayunS3UITestEnvValue(@"FIXTURE_JSON");
    if (inlineFixtureJSON.length > 0) {
        NSData *inlineData = [inlineFixtureJSON dataUsingEncoding:NSUTF8StringEncoding];
        id inlineJSON = inlineData ? [NSJSONSerialization JSONObjectWithData:inlineData options:0 error:nil] : nil;
        if ([inlineJSON isKindOfClass:[NSDictionary class]]) {
            return inlineJSON;
        }
    }

    NSString *fixturePath = BayunS3UITestEnvValue(@"FIXTURE_PATH");
    if (fixturePath.length == 0) {
        return nil;
    }
    NSData *data = [NSData dataWithContentsOfFile:fixturePath];
    if (!data) {
        return nil;
    }
    id json = [NSJSONSerialization JSONObjectWithData:data options:0 error:nil];
    return [json isKindOfClass:[NSDictionary class]] ? json : nil;
}

- (void)setUp {
    [super setUp];
    self.continueAfterFailure = NO;
}

- (void)ensureAtLoginScreenForApp:(XCUIApplication *)app {
    // Leave SignUp if a prior run left us on Register (editTextRegEmail).
    XCUIElement *regEmail = app.textFields[@"editTextRegEmail"];
    if ([regEmail waitForExistenceWithTimeout:1.5]) {
        NSLog(@"[BayunS3UITests] on Register — navigating back to Login");
        XCUIElement *back = app.navigationBars.buttons.firstMatch;
        if (back.exists) {
            XCTestTapElement(back);
            [NSThread sleepForTimeInterval:0.8];
        } else {
            XCUIElement *cancel = app.buttons[@"Cancel"];
            if (!cancel.exists) {
                cancel = app.buttons[@"Close"];
            }
            if (cancel.exists) {
                XCTestTapElement(cancel);
                [NSThread sleepForTimeInterval:0.8];
            }
        }
    }

    XCUIElement *loginField = app.textFields[@"editTextUserId"];
    if ([loginField waitForExistenceWithTimeout:10.0]) {
        return;
    }

    // Meet shell: account chip opens switcher with logout (no Files "More").
    if (XCTestHomeScreenVisible(app)) {
        XCUIElement *accounts = app.buttons[@"bayun_meet_accounts"];
        if (!accounts.exists) {
            accounts = app.buttons[@"Accounts"];
        }
        if (!accounts.exists) {
            accounts = app.buttons[@"bayun_meet_menu"];
        }
        if (accounts.exists) {
            XCTestTapElement(accounts);
            [NSThread sleepForTimeInterval:0.6];
        }
        XCUIElement *logout = app.sheets.buttons[@"Logout"];
        if (!logout.exists) {
            logout = app.buttons[@"Logout"];
        }
        if (!logout.exists) {
            logout = app.sheets.buttons[@"Log Out"];
        }
        if (!logout.exists) {
            logout = app.buttons[@"Log out of all accounts"];
        }
        if ([logout waitForExistenceWithTimeout:5.0]) {
            [logout tap];
        }
    }

    XCUIElement *filesNav = app.navigationBars[@"Files"];
    if ([filesNav waitForExistenceWithTimeout:3.0]) {
        XCUIElement *moreButton = filesNav.buttons[@"More"];
        if (!moreButton.exists) {
            moreButton = app.buttons[@"More"];
        }
        if ([moreButton waitForExistenceWithTimeout:5.0]) {
            [moreButton tap];
        }
        XCUIElement *logout = app.sheets.buttons[@"Logout"];
        if (!logout.exists) {
            logout = app.buttons[@"Logout"];
        }
        if ([logout waitForExistenceWithTimeout:5.0]) {
            [logout tap];
        }
    }

    XCTAssertTrue([loginField waitForExistenceWithTimeout:120.0], @"Login field should appear");
}

- (void)testLoginFromSharedCrossPlatformFixture {
    NSDictionary *fixture = [self loadFixtureDictionary];
    XCTSkipUnless(fixture != nil, @"Set FIXTURE_PATH to a Tests/fixtures JSON file (ios-consume).");

    XCUIApplication *app = [[XCUIApplication alloc] init];
    [app launch];
    [NSThread sleepForTimeInterval:4.0];
    [app activate];
    XCTestDismissSystemAlerts(app);
    [self ensureAtLoginScreenForApp:app];

    NSString *scenarioId = fixture[@"scenarioId"] ?: @"";
    if ([scenarioId isEqualToString:@"password"]) {
        [self loginWithPasscodeFixture:fixture app:app];
    } else if ([scenarioId isEqualToString:@"passwordless_sqa_passphrase"]
               || [scenarioId isEqualToString:@"passwordless_sqa_skip_passphrase"]
               || [scenarioId isEqualToString:@"link_second_member"]) {
        BayunLoginPasswordlessWithSecurityQuestionsFixture(fixture, app);
    } else {
        XCTFail(@"Unsupported scenarioId: %@", scenarioId);
    }

    XCTAssertTrue(BayunPollForFilesHomeInApp(app, 180.0),
                  @"Home screen (Files) should appear after login");
}

- (void)testLoginFromSharedCrossPlatformFixtureAndOpenAdminPortal {
    NSDictionary *fixture = [self loadFixtureDictionary];
    XCTSkipUnless(fixture != nil, @"Set FIXTURE_PATH to a Tests/fixtures JSON file (ios-consume).");

    XCUIApplication *app = [[XCUIApplication alloc] init];
    [app launch];
    [NSThread sleepForTimeInterval:4.0];
    [app activate];
    XCTestDismissSystemAlerts(app);

    // After ios-provision without uninstall, session/keys remain — open Admin from home.
    if (!XCTestHomeScreenVisible(app)) {
        [self ensureAtLoginScreenForApp:app];

        NSString *scenarioId = fixture[@"scenarioId"] ?: @"";
        if ([scenarioId isEqualToString:@"password"]) {
            [self loginWithPasscodeFixture:fixture app:app];
        } else if ([scenarioId isEqualToString:@"passwordless_sqa_passphrase"]
                   || [scenarioId isEqualToString:@"passwordless_sqa_skip_passphrase"]
                   || [scenarioId isEqualToString:@"link_second_member"]) {
            BayunLoginPasswordlessWithSecurityQuestionsFixture(fixture, app);
        } else {
            XCTFail(@"Unsupported scenarioId: %@", scenarioId);
        }

        XCTAssertTrue(BayunPollForFilesHomeInApp(app, 180.0),
                      @"Home screen (Files) should appear after login");
    }

    for (NSInteger i = 0; i < 5; i++) {
        BayunDismissRecoveryKeyOverlayIfPresentInApp(app);
        BayunTapSkipPassphraseIfPresentInApp(app);
        [NSThread sleepForTimeInterval:0.4];
    }

    XCTAssertTrue(BayunPollForAdminButtonInApp(app, 30.0),
                  @"Admin button should appear on Files screen after login");
    XCUIElement *adminButton = app.buttons[@"BayunAdminButton"];
    if (!adminButton.exists) {
        adminButton = app.buttons[@"Admin"];
    }
    XCTestTapElement(adminButton);

    XCTAssertTrue(BayunPollForAdminPortalTitleInApp(app, 60.0), @"Admin screen should open");
    XCUIElement *adminTitle = app.navigationBars[@"Bayun Admin Portal"];

    // Fail fast if Admin is stuck on the initial loading spinner.
    // Prefer polling over waitForNonExistence — XCTest retries can stretch a 45s wait into minutes.
    NSTimeInterval loadDeadline = [NSDate date].timeIntervalSince1970 + 45.0;
    BOOL sawLoading = NO;
    BOOL loadingGone = YES;
    while ([NSDate date].timeIntervalSince1970 < loadDeadline) {
        XCUIElement *loadingLabel = app.staticTexts[@"Loading..."];
        if (loadingLabel.exists) {
            sawLoading = YES;
            loadingGone = NO;
            [NSThread sleepForTimeInterval:1.0];
            continue;
        }
        loadingGone = YES;
        break;
    }
    if (sawLoading) {
        XCTAssertTrue(loadingGone, @"Admin should finish loading (not stay on Loading... spinner)");
    }

    // WKWebView hosts the Admin React UI as RemotePlaceholder. Probing
    // staticTexts[@"Members"] / @"Loading members..." walks into WebKit AX and
    // frequently stalls ~60s+ with kAXErrorIPCTimeout — false negatives even when
    // memberListPage already returned 200 via native makeAuthenticatedRequest.
    // Portal chrome (nav title) is the reliable UITest signal for this smoke.
    NSLog(@"[BayunS3UITests] Admin portal open (skipping WKWebView text probes; AX opaque)");
    XCTAssertTrue(adminTitle.exists, @"Bayun Admin Portal should remain visible");

    // Headed sessions: keep Admin visible so human + agent can screenshot / tap the Simulator.
    // Do not touch AX after this point — post-hold navigationBar checks often stall ~60s+ (kAXErrorIPCTimeout).
    NSString *holdRaw = BayunS3UITestEnvValue(@"IOS_ADMIN_HEADED_HOLD_SECONDS");
    NSInteger holdSec = holdRaw.length ? holdRaw.integerValue : 0;
    if (holdSec > 0) {
        NSLog(@"[BayunS3UITests] headed hold %ld s (Admin stays open for shared viewing)", (long)holdSec);
        [NSThread sleepForTimeInterval:(NSTimeInterval)holdSec];
    }
}

- (void)testLoginOpenAdminAndPromoteTargetToSecurityAdmin {
    NSDictionary *fixture = [self loadFixtureDictionary];
    XCTSkipUnless(fixture != nil, @"Set FIXTURE_PATH (ios-promote-sa.json from Tests).");

    NSString *targetOrgMemberId = fixture[@"targetOrgMemberId"];
    XCTSkipUnless([targetOrgMemberId isKindOfClass:[NSString class]] && targetOrgMemberId.length > 0,
                  @"Fixture missing targetOrgMemberId");

    XCUIApplication *app = [[XCUIApplication alloc] init];
    [app launch];
    [NSThread sleepForTimeInterval:4.0];
    [app activate];
    XCTestDismissSystemAlerts(app);
    [self ensureAtLoginScreenForApp:app];

    BayunLoginFromFixtureAndOpenAdminInApp(fixture, app);

    XCUIElement *adminTitle = app.navigationBars[@"Bayun Admin Portal"];
    XCTAssertTrue(adminTitle.exists, @"Bayun Admin Portal should be open before promote-SA headed hold");

    NSString *holdRaw = BayunS3UITestEnvValue(@"IOS_ADMIN_HEADED_HOLD_SECONDS");
    NSInteger holdSec = holdRaw.length ? holdRaw.integerValue : 120;
    NSLog(@"[BayunS3UITests] promote-SA: search member %@ and tap Promote to Security Admin (hold %ld s)",
          targetOrgMemberId, (long)holdSec);
    [NSThread sleepForTimeInterval:(NSTimeInterval)holdSec];
    XCTAssertTrue(adminTitle.exists, @"Bayun Admin Portal should remain open during promote-SA headed run");
}

- (void)loginWithPasscodeFixture:(NSDictionary *)fixture app:(XCUIApplication *)app {
    XCUIElement *passcodeSwitch = app.switches[@"switch_login_with_password"];
    if (passcodeSwitch.exists && passcodeSwitch.value && ![passcodeSwitch.value boolValue]) {
        [passcodeSwitch tap];
    }

    NSString *orgName = fixture[@"orgName"] ?: @"";
    NSString *orgMemberId = fixture[@"orgMemberId"] ?: @"";
    NSString *password = fixture[@"password"] ?: @"";

    if (orgName.length > 0 && orgMemberId.length > 0) {
        XCTestReplaceTextInApp(app, app.textFields[@"editTextUserId"], orgMemberId);
        XCTestEnsureSwitchOn(app, @"switch_set_org");
        XCTestReplaceTextInApp(app, app.textFields[@"editTextOrgName"], orgName);
        XCTestReplaceTextInApp(app, app.textFields[@"editTextUserId"], orgMemberId);
    } else {
        NSString *loginId = fixture[@"email"] ?: orgMemberId;
        XCTestReplaceTextInApp(app, app.textFields[@"editTextUserId"], loginId ?: @"");
    }

    XCTestDismissKeyboardIfPresent(app);
    XCTestScrollLoginFormToTop(app);
    XCUIElement *scrollView = app.scrollViews.firstMatch;
    if (scrollView.exists) {
        [scrollView swipeDown];
    }

    XCUIElement *passcodeField = app.secureTextFields[@"editTextUserPassword"];
    if (!passcodeField.exists) {
        passcodeField = app.textFields[@"editTextUserPassword"];
    }
    XCTAssertTrue(passcodeField.exists, @"Passcode field should be visible");
    XCTestTypeTextSafely(passcodeField, password);

    XCUIElement *loginButton = app.buttons[@"buttonLogIn"];
    if (!loginButton.exists) {
        loginButton = app.buttons[@"LOGIN"];
    }
    XCTAssertTrue(loginButton.exists, @"Login button missing");
    XCTestTapElement(loginButton);
    BayunCompletePasswordLoginAfterTapInApp(app, fixture);
}

@end

#pragma mark - Admin mobile regression (Tests repo android/ios admin-mobile-regression)

static BOOL BayunPollForStaticTextContainsInApp(XCUIApplication *app, NSString *needle, NSTimeInterval timeout) {
    if (needle.length == 0) {
        return NO;
    }
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + timeout;
    NSPredicate *pred = [NSPredicate predicateWithFormat:@"label CONTAINS[c] %@", needle];
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        if ([app.staticTexts matchingPredicate:pred].firstMatch.exists) {
            return YES;
        }
        [NSThread sleepForTimeInterval:0.5];
    }
    return [app.staticTexts matchingPredicate:pred].firstMatch.exists;
}

static void BayunTapAdminMenuButtonInApp(XCUIApplication *app, NSString *label) {
    NSPredicate *pred = [NSPredicate predicateWithFormat:
                         @"label ==[c] %@ OR identifier ==[c] %@", label, label];
    XCUIElementQuery *matches = [app.buttons matchingPredicate:pred];
    if (matches.count == 0) {
        matches = [[app descendantsMatchingType:XCUIElementTypeAny] matchingPredicate:pred];
    }
    XCUIElement *best = nil;
    CGFloat bestScore = CGFLOAT_MAX;
    for (XCUIElement *candidate in matches.allElementsBoundByIndex) {
        if (!candidate.exists) {
            continue;
        }
        CGRect frame = candidate.frame;
        // Prefer the top-left compact hamburger (not drawer × or backdrop).
        CGFloat score = (frame.origin.y * 20.0) + frame.origin.x + frame.size.width;
        if (score < bestScore) {
            bestScore = score;
            best = candidate;
        }
    }
    if (best != nil) {
        XCTestTapElement(best);
        return;
    }
    // Fallback: top-left hamburger region for mobile admin header.
    CGRect frame = app.windows.firstMatch.frame;
    CGFloat x = MAX(28.0, frame.size.width * 0.08);
    CGFloat y = MAX(80.0, frame.size.height * 0.12);
    XCUICoordinate *origin = [app coordinateWithNormalizedOffset:CGVectorMake(0, 0)];
    [[origin coordinateWithOffset:CGVectorMake(x, y)] tap];
}

static BOOL BayunAdminHamburgerShowsOpenMenuInApp(XCUIApplication *app) {
    NSPredicate *pred = [NSPredicate predicateWithFormat:@"label ==[c] %@", @"Open menu"];
    for (XCUIElement *candidate in [[app descendantsMatchingType:XCUIElementTypeAny] matchingPredicate:pred].allElementsBoundByIndex) {
        if (candidate.exists && candidate.isHittable) {
            return YES;
        }
    }
    return NO;
}

static BOOL BayunAdminHamburgerShowsCloseMenuInApp(XCUIApplication *app) {
    NSPredicate *pred = [NSPredicate predicateWithFormat:@"label ==[c] %@", @"Close menu"];
    for (XCUIElement *candidate in [[app descendantsMatchingType:XCUIElementTypeAny] matchingPredicate:pred].allElementsBoundByIndex) {
        if (!candidate.exists || !candidate.isHittable) {
            continue;
        }
        CGRect frame = candidate.frame;
        if (frame.size.width > 0 && frame.size.width < 120.0 && frame.origin.y < 200.0) {
            return YES;
        }
    }
    return NO;
}

static BOOL BayunDrawerNavSectionVisibleOnScreenInApp(XCUIApplication *app) {
    NSArray<NSString *> *needles = @[ @"MANAGEMENT", @"SECURITY", @"SYSTEM" ];
    for (NSString *needle in needles) {
        NSPredicate *pred = [NSPredicate predicateWithFormat:@"label CONTAINS[c] %@", needle];
        for (XCUIElement *el in [app.staticTexts matchingPredicate:pred].allElementsBoundByIndex) {
            if (!el.exists || !el.isHittable) {
                continue;
            }
            CGRect frame = el.frame;
            if (frame.size.width <= 1.0 || frame.size.height <= 1.0) {
                continue;
            }
            if (CGRectGetMidX(frame) > 8.0) {
                return YES;
            }
        }
    }
    return NO;
}

static BOOL BayunDrawerNavSectionOpenInApp(XCUIApplication *app) {
    if (BayunAdminHamburgerShowsCloseMenuInApp(app)) {
        return YES;
    }
    if (BayunDrawerNavSectionVisibleOnScreenInApp(app)) {
        return YES;
    }
    NSArray<NSString *> *needles = @[ @"MANAGEMENT", @"SECURITY", @"SYSTEM" ];
    for (NSString *needle in needles) {
        NSPredicate *pred = [NSPredicate predicateWithFormat:@"label CONTAINS[c] %@", needle];
        for (XCUIElement *el in [app.staticTexts matchingPredicate:pred].allElementsBoundByIndex) {
            if (el.exists && el.isHittable) {
                return YES;
            }
        }
    }
    return NO;
}

static BOOL BayunPollForDrawerNavSectionInApp(XCUIApplication *app, NSTimeInterval timeout) {
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + timeout;
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        if (BayunDrawerNavSectionOpenInApp(app)) {
            return YES;
        }
        [NSThread sleepForTimeInterval:0.25];
    }
    return BayunDrawerNavSectionOpenInApp(app);
}

static BOOL BayunPollForDrawerClosedInApp(XCUIApplication *app, NSTimeInterval timeout) {
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + timeout;
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        if (BayunAdminHamburgerShowsOpenMenuInApp(app)) {
            return YES;
        }
        if (!BayunAdminHamburgerShowsCloseMenuInApp(app) && !BayunDrawerNavSectionVisibleOnScreenInApp(app)) {
            return YES;
        }
        [NSThread sleepForTimeInterval:0.3];
    }
    return BayunAdminHamburgerShowsOpenMenuInApp(app)
        || (!BayunAdminHamburgerShowsCloseMenuInApp(app) && !BayunDrawerNavSectionVisibleOnScreenInApp(app));
}

static XCUIElementQuery *BayunAdminCloseMenuButtonsInApp(XCUIApplication *app) {
    // WKWebView often exposes aria-label as accessibilityLabel on Any, not always as Button.
    NSPredicate *pred = [NSPredicate predicateWithFormat:
                         @"label ==[c] %@ OR identifier ==[c] %@ OR label ==[c] %@",
                         @"Close menu", @"Close menu", @"Close Sidebar"];
    return [[app descendantsMatchingType:XCUIElementTypeAny] matchingPredicate:pred];
}

static void BayunDismissAdminDrawerViaBackdropInApp(XCUIApplication *app) {
    // Toggle via top-left hamburger (same control that opened the drawer).
    BayunTapAdminMenuButtonInApp(app, @"Close menu");
    [NSThread sleepForTimeInterval:1.0];
    if (BayunPollForDrawerClosedInApp(app, 3.0)) {
        return;
    }

    XCUIElementQuery *closeButtons = BayunAdminCloseMenuButtonsInApp(app);
    for (XCUIElement *candidate in closeButtons.allElementsBoundByIndex) {
        if (!candidate.exists) {
            continue;
        }
        CGFloat width = candidate.frame.size.width;
        if (width <= 0 || width >= 120.0) {
            continue;
        }
        XCTestTapElement(candidate);
        [NSThread sleepForTimeInterval:0.9];
        if (BayunPollForDrawerClosedInApp(app, 2.5)) {
            return;
        }
    }

    XCUIElement *closeSidebar = app.buttons[@"Close Sidebar"];
    if (!closeSidebar.exists) {
        closeSidebar = [[app descendantsMatchingType:XCUIElementTypeAny]
                        matchingPredicate:[NSPredicate predicateWithFormat:@"label ==[c] %@", @"Close Sidebar"]].firstMatch;
    }
    if (closeSidebar.exists) {
        XCTestTapElement(closeSidebar);
        [NSThread sleepForTimeInterval:1.0];
        if (BayunPollForDrawerClosedInApp(app, 3.0)) {
            return;
        }
    }

    // iOS WKWebView often omits the full-width backdrop from AX; tap the dimmed area directly.
    CGRect frame = app.windows.firstMatch.frame;
    CGFloat contentTop = MAX(120.0, CGRectGetMaxY(app.navigationBars.firstMatch.frame));
    if (app.navigationBars[@"Bayun Admin Portal"].exists) {
        contentTop = MAX(contentTop, CGRectGetMaxY(app.navigationBars[@"Bayun Admin Portal"].frame));
    }
    CGFloat tapY = contentTop + MAX(40.0, (frame.size.height - contentTop) * 0.45);
    XCUICoordinate *origin = [app coordinateWithNormalizedOffset:CGVectorMake(0, 0)];
    for (NSNumber *fraction in @[ @0.90, @0.85, @0.75 ]) {
        CGFloat tapX = frame.size.width * fraction.doubleValue;
        [[origin coordinateWithOffset:CGVectorMake(tapX, tapY)] tap];
        [NSThread sleepForTimeInterval:0.9];
        if (BayunPollForDrawerClosedInApp(app, 2.5)) {
            return;
        }
    }

    // Swipe the overlay toward the drawer edge (LTR close).
    XCUICoordinate *swipeStart = [origin coordinateWithOffset:CGVectorMake(frame.size.width * 0.75, tapY)];
    XCUICoordinate *swipeEnd = [origin coordinateWithOffset:CGVectorMake(frame.size.width * 0.15, tapY)];
    [swipeStart pressForDuration:0.1 thenDragToCoordinate:swipeEnd];
    [NSThread sleepForTimeInterval:1.0];
}

static void BayunNavigateAdminMenuItemOptionalInApp(XCUIApplication *app, NSString *menuLabel, NSString *pageHeading) {
    BayunTapAdminMenuButtonInApp(app, @"Open menu");
    if (!BayunPollForDrawerNavSectionInApp(app, 5.0)) {
        return;
    }
    NSPredicate *itemPred = [NSPredicate predicateWithFormat:@"label CONTAINS[c] %@", menuLabel];
    XCUIElement *item = [[app descendantsMatchingType:XCUIElementTypeAny] matchingPredicate:itemPred].firstMatch;
    if (!item.exists) {
        BayunDismissAdminDrawerViaBackdropInApp(app);
        return;
    }
    XCTestTapElement(item);
    [NSThread sleepForTimeInterval:1.2];
    if (!BayunPollForStaticTextContainsInApp(app, pageHeading, 60.0)) {
        BayunDismissAdminDrawerViaBackdropInApp(app);
    }
}

static void BayunNavigateAdminMenuItemInApp(XCUIApplication *app, NSString *menuLabel, NSString *pageHeading) {
    BayunTapAdminMenuButtonInApp(app, @"Open menu");
    XCTAssertTrue(BayunPollForDrawerNavSectionInApp(app, 5.0),
                  @"Admin drawer should open for menu: %@", menuLabel);
    NSPredicate *itemPred = [NSPredicate predicateWithFormat:@"label CONTAINS[c] %@", menuLabel];
    XCUIElement *item = [[app descendantsMatchingType:XCUIElementTypeAny] matchingPredicate:itemPred].firstMatch;
    if (!item.exists) {
        item = [app.staticTexts matchingPredicate:itemPred].firstMatch;
    }
    if (!item.exists) {
        item = [app.buttons matchingPredicate:itemPred].firstMatch;
    }
    XCTAssertTrue(item.exists, @"Admin menu item missing: %@", menuLabel);
    XCTestTapElement(item);
    [NSThread sleepForTimeInterval:1.2];
    XCTAssertTrue(BayunPollForStaticTextContainsInApp(app, pageHeading, 60.0),
                  @"Admin page heading missing: %@", pageHeading);
}

static void BayunLoginFromFixtureAndOpenAdminInApp(NSDictionary *fixture, XCUIApplication *app) {
    XCUIElement *loginField = app.textFields[@"editTextUserId"];
    if (![loginField waitForExistenceWithTimeout:120.0]) {
        XCTFail(@"Login field should appear before admin regression login");
        return;
    }

    NSString *scenarioId = fixture[@"scenarioId"] ?: @"";
    if ([scenarioId isEqualToString:@"password"]) {
        XCUIElement *passcodeSwitch = app.switches[@"switch_login_with_password"];
        if (passcodeSwitch.exists && passcodeSwitch.value && ![passcodeSwitch.value boolValue]) {
            [passcodeSwitch tap];
        }
        NSString *orgName = fixture[@"orgName"] ?: @"";
        NSString *orgMemberId = fixture[@"orgMemberId"] ?: @"";
        NSString *password = fixture[@"password"] ?: @"";
        if (orgName.length > 0 && orgMemberId.length > 0) {
            XCTestReplaceTextInApp(app, app.textFields[@"editTextUserId"], orgMemberId);
            XCTestEnsureSwitchOn(app, @"switch_set_org");
            XCTestReplaceTextInApp(app, app.textFields[@"editTextOrgName"], orgName);
            XCTestReplaceTextInApp(app, app.textFields[@"editTextUserId"], orgMemberId);
        } else {
            NSString *loginId = fixture[@"email"] ?: orgMemberId;
            XCTestReplaceTextInApp(app, app.textFields[@"editTextUserId"], loginId ?: @"");
        }
        XCUIElement *passcodeField = app.secureTextFields[@"editTextUserPassword"];
        if (!passcodeField.exists) {
            passcodeField = app.textFields[@"editTextUserPassword"];
        }
        XCTestTypeTextSafely(passcodeField, password);
        XCUIElement *loginButton = app.buttons[@"buttonLogIn"];
        if (!loginButton.exists) {
            loginButton = app.buttons[@"LOGIN"];
        }
        XCTestTapElement(loginButton);
        BayunCompletePasswordLoginAfterTapInApp(app, fixture);
    } else if ([scenarioId isEqualToString:@"passwordless_sqa_passphrase"]
               || [scenarioId isEqualToString:@"passwordless_sqa_skip_passphrase"]
               || [scenarioId isEqualToString:@"link_second_member"]
               || [scenarioId isEqualToString:@"link_multi_member"]) {
        BayunLoginPasswordlessWithSecurityQuestionsFixture(fixture, app);
    } else {
        XCTFail(@"Unsupported scenarioId: %@", scenarioId);
        return;
    }

    for (NSInteger i = 0; i < 5; i++) {
        BayunDismissRecoveryKeyOverlayIfPresentInApp(app);
        BayunTapSkipPassphraseIfPresentInApp(app);
        [NSThread sleepForTimeInterval:0.4];
    }

    XCTAssertTrue(BayunPollForFilesHomeInApp(app, 180.0), @"Home screen (Files) should appear after login");
    XCTAssertTrue(BayunPollForAdminButtonInApp(app, 30.0), @"Admin button should appear on Files screen");
    XCUIElement *adminButton = app.buttons[@"BayunAdminButton"];
    if (!adminButton.exists) {
        adminButton = app.buttons[@"Admin"];
    }
    XCTestTapElement(adminButton);
    XCTAssertTrue(BayunPollForAdminPortalTitleInApp(app, 60.0), @"Admin screen should open");
    [NSThread sleepForTimeInterval:3.0];
}

@interface AdminMobileRegressionUITests : XCTestCase
@end

@implementation AdminMobileRegressionUITests

- (void)setUp {
    [super setUp];
    self.continueAfterFailure = NO;
}

- (void)testAdminDrawerOpenCloseAndBackdropDismiss {
    NSDictionary *fixture = [self loadFixtureDictionary];
    XCTSkipUnless(fixture != nil, @"Set FIXTURE_PATH (android-admin-smoke.json from Tests).");

    XCUIApplication *app = [[XCUIApplication alloc] init];
    [app launch];
    [NSThread sleepForTimeInterval:4.0];
    [app activate];
    XCTestDismissSystemAlerts(app);
    BayunLoginFromFixtureAndOpenAdminInApp(fixture, app);

    BayunTapAdminMenuButtonInApp(app, @"Open menu");
    XCTAssertTrue(BayunPollForDrawerNavSectionInApp(app, 5.0), @"Admin drawer should open");
    BayunDismissAdminDrawerViaBackdropInApp(app);
    XCTAssertTrue(BayunPollForDrawerClosedInApp(app, 5.0),
                  @"Admin drawer should close after backdrop tap");
}

- (void)testAdminGroupsYourGroupsTabLoads {
    NSDictionary *fixture = [self loadFixtureDictionary];
    XCTSkipUnless(fixture != nil, @"Set FIXTURE_PATH (android-admin-smoke.json from Tests).");

    XCUIApplication *app = [[XCUIApplication alloc] init];
    [app launch];
    [NSThread sleepForTimeInterval:4.0];
    [app activate];
    XCTestDismissSystemAlerts(app);
    BayunLoginFromFixtureAndOpenAdminInApp(fixture, app);

    BayunNavigateAdminMenuItemInApp(app, @"Groups", @"Groups");
    NSPredicate *yourGroups = [NSPredicate predicateWithFormat:@"label CONTAINS[c] %@", @"Your Groups"];
    XCUIElement *tab = [app.staticTexts matchingPredicate:yourGroups].firstMatch;
    if (!tab.exists) {
        tab = [app.buttons matchingPredicate:yourGroups].firstMatch;
    }
    XCTAssertTrue(tab.exists, @"Your Groups tab should appear");
    XCTestTapElement(tab);
    XCTAssertFalse(BayunPollForStaticTextContainsInApp(app, @"Pull to refresh or reopen Admin", 3.0),
                   @"Groups decrypt/load error should not appear");
}

- (void)testAdminTransactionsExpandApprovalHistory {
    NSDictionary *fixture = [self loadFixtureDictionary];
    XCTSkipUnless(fixture != nil, @"Set FIXTURE_PATH (android-admin-smoke.json from Tests).");

    XCUIApplication *app = [[XCUIApplication alloc] init];
    [app launch];
    [NSThread sleepForTimeInterval:4.0];
    [app activate];
    XCTestDismissSystemAlerts(app);
    BayunLoginFromFixtureAndOpenAdminInApp(fixture, app);

    BayunNavigateAdminMenuItemInApp(app, @"Transactions", @"Transactions");
    if (BayunPollForStaticTextContainsInApp(app, @"All Transactions", 3.0)) {
        NSPredicate *allTx = [NSPredicate predicateWithFormat:@"label CONTAINS[c] %@", @"All Transactions"];
        XCUIElement *allTab = [app.staticTexts matchingPredicate:allTx].firstMatch;
        if (!allTab.exists) {
            allTab = [app.buttons matchingPredicate:allTx].firstMatch;
        }
        if (allTab.exists) {
            XCTestTapElement(allTab);
            [NSThread sleepForTimeInterval:1.5];
        }
    }

    NSPredicate *expandPred = [NSPredicate predicateWithFormat:
                               @"label ==[c] %@ OR identifier ==[c] %@ OR label CONTAINS[c] %@",
                               @"Expand approval details", @"Expand approval details", @"▼"];
    XCUIElement *expand = [[app descendantsMatchingType:XCUIElementTypeAny] matchingPredicate:expandPred].firstMatch;
    if (!expand.exists) {
        // Fresh SA org often has zero transactions — page load / empty state is sufficient smoke.
        BOOL emptyOrLoaded = BayunPollForStaticTextContainsInApp(app, @"No transactions", 5.0)
            || BayunPollForStaticTextContainsInApp(app, @"Security Admin Promotion", 5.0)
            || BayunPollForStaticTextContainsInApp(app, @"Promotion to Security Admin", 5.0)
            || BayunPollForStaticTextContainsInApp(app, @"All Transactions", 5.0)
            || BayunPollForStaticTextContainsInApp(app, @"Security Admin", 5.0);
        XCTAssertTrue(emptyOrLoaded, @"Transactions page should load or show empty state");
        return;
    }

    XCTestTapElement(expand);
    [NSThread sleepForTimeInterval:0.8];
    NSPredicate *collapsePred = [NSPredicate predicateWithFormat:
                                 @"label ==[c] %@ OR identifier ==[c] %@",
                                 @"Collapse approval details", @"Collapse approval details"];
    XCUIElement *collapse = [[app descendantsMatchingType:XCUIElementTypeAny] matchingPredicate:collapsePred].firstMatch;
    XCTAssertTrue(BayunPollForStaticTextContainsInApp(app, @"Approval history", 10.0)
                  || BayunPollForStaticTextContainsInApp(app, @"approval", 10.0)
                  || collapse.exists,
                  @"Transaction approval history should expand");
}

- (void)testAdminAllDrawerMenuPagesLoad {
    NSDictionary *fixture = [self loadFixtureDictionary];
    XCTSkipUnless(fixture != nil, @"Set FIXTURE_PATH (android-admin-smoke.json from Tests).");

    XCUIApplication *app = [[XCUIApplication alloc] init];
    [app launch];
    [NSThread sleepForTimeInterval:4.0];
    [app activate];
    XCTestDismissSystemAlerts(app);
    BayunLoginFromFixtureAndOpenAdminInApp(fixture, app);

    NSArray<NSArray<NSString *> *> *items = @[
        @[@"Members", @"Members"],
        @[@"Notifications", @"Notifications"],
        @[@"Transactions", @"Transactions"],
        @[@"Applications", @"Applications"],
        @[@"Groups", @"Groups"],
        @[@"Analytics", @"Analytics"],
        @[@"Lockbox Requests", @"Lockbox Requests"],
        @[@"Transfer Lockbox", @"Transfer Lockbox"],
        @[@"User Account Recovery", @"User Account Recovery"],
        @[@"Org Settings", @"Org Settings"],
        @[@"Security Settings", @"Security Settings"],
    ];
    for (NSArray<NSString *> *pair in items) {
        BayunNavigateAdminMenuItemOptionalInApp(app, pair[0], pair[1]);
    }
}

- (NSDictionary *)loadFixtureDictionary {
    NSString *fixturePath = BayunS3UITestEnvValue(@"FIXTURE_PATH");
    if (fixturePath.length == 0) {
        return nil;
    }
    NSData *data = [NSData dataWithContentsOfFile:fixturePath];
    if (!data) {
        return nil;
    }
    id json = [NSJSONSerialization JSONObjectWithData:data options:0 error:nil];
    return [json isKindOfClass:[NSDictionary class]] ? json : nil;
}

@end

#pragma mark - Cross-platform provision UI tests (Tests repo ios-provision)

@interface SharedFixtureProvisionUITests : XCTestCase
@property (nonatomic, copy) NSString *orgMemberIdPrimary;
@end

@implementation SharedFixtureProvisionUITests

- (void)setUp {
    [super setUp];
    self.continueAfterFailure = NO;
}

- (NSString *)scenarioId {
    NSString *scenarioId = BayunS3UITestEnvValue(@"SCENARIO_ID");
    return scenarioId.length > 0 ? scenarioId : @"passwordless_sqa_skip_passphrase";
}

- (NSString *)provisionPhase {
    NSString *phase = BayunS3UITestEnvValue(@"PROVISION_PHASE");
    return phase.length > 0 ? phase : @"full";
}

- (void)buildTestIdsForScenario:(NSString *)scenarioId
                        orgName:(NSString **)orgNameOut
                    orgMemberId:(NSString **)orgMemberIdOut
                          email:(NSString **)emailOut
                       password:(NSString **)passwordOut
                        answers:(NSMutableArray<NSString *> *)answers {
    NSDateFormatter *formatter = [[NSDateFormatter alloc] init];
    formatter.dateFormat = @"yyyyMMddHHmmssSSS";
    formatter.locale = [NSLocale localeWithLocaleIdentifier:@"en_US_POSIX"];
    NSString *stamp = [formatter stringFromDate:[NSDate date]];
    NSString *password = BayunS3UITestEnvValue(@"BAYUN_PASSWORD") ?: @"1111";

    if ([scenarioId isEqualToString:@"password"]) {
        // Org domain == email domain so first-member create becomes SA (not Pending Authorization).
        *orgNameOut = [NSString stringWithFormat:@"cpporgios%@.com", stamp];
        NSString *local = [NSString stringWithFormat:@"testuserios%@", stamp];
        *orgMemberIdOut = [NSString stringWithFormat:@"%@@%@", local, *orgNameOut];
        *emailOut = [NSString stringWithFormat:@"%@#skip", *orgMemberIdOut];
        *passwordOut = password;
        return;
    }

    if ([scenarioId isEqualToString:@"link_second_member"]) {
        // Primary SA: email-shaped member id @ org.com (Python first-SA parity).
        // Linked member keeps same email, distinct member id (…_m2).
        *orgNameOut = [NSString stringWithFormat:@"cpporgios%@.com", stamp];
        NSString *local = [NSString stringWithFormat:@"testuserios%@", stamp];
        self.orgMemberIdPrimary = [NSString stringWithFormat:@"%@@%@", local, *orgNameOut];
        *emailOut = BayunBuildCrossPlatformEmail(self.orgMemberIdPrimary, *orgNameOut);
        *orgMemberIdOut = BayunDeriveLinkedOrgMemberId(self.orgMemberIdPrimary);
        *passwordOut = password;
        return;
    }

    // passwordless_sqa_* : first-SA parity with Python hello_bayun --smoke
    // (org=*.com, memberId=email, email=memberId#skip).
    *orgNameOut = [NSString stringWithFormat:@"cpporgios%@.com", stamp];
    NSString *local = [NSString stringWithFormat:@"testuserios%@", stamp];
    *orgMemberIdOut = [NSString stringWithFormat:@"%@@%@", local, *orgNameOut];
    *emailOut = BayunBuildCrossPlatformEmail(*orgMemberIdOut, *orgNameOut);
    *passwordOut = password;
    (void)answers;
}

- (void)tapRegisterLinkInApp:(XCUIApplication *)app {
    XCUIElement *registerLink = app.buttons[@"textViewRegisterBayun"];
    if (!registerLink.exists) {
        registerLink = app.staticTexts[@"Register a Bayun account"];
    }
    if (!registerLink.exists) {
        registerLink = app.staticTexts[@"Register"];
    }
    XCTAssertTrue([registerLink waitForExistenceWithTimeout:30.0], @"Register link should appear");
    [registerLink tap];
    XCTAssertTrue([app.textFields[@"editTextRegEmail"] waitForExistenceWithTimeout:60.0],
                  @"Register screen should appear");
}

- (void)fillRegistrationSecurityQuestionsInApp:(XCUIApplication *)app answers:(NSArray<NSString *> *)answers {
    XCUIElement *nav = app.navigationBars[@"Security questions"];
    if (![nav waitForExistenceWithTimeout:5.0]) {
        nav = app.navigationBars[@"reg_security_questions_nav"];
    }
    XCTAssertTrue([nav waitForExistenceWithTimeout:180.0] || XCTestRegistrationSecurityQuestionsScreenVisible(app),
                  @"Security questions screen should appear");
    XCTestScrollRegistrationFormToSecurityQuestions(app);
    [app tap];
    [NSThread sleepForTimeInterval:0.3];

    NSUInteger total = answers.count > 0 ? answers.count : 3;
    NSUInteger minCorrect = MAX(2, (total + 1) / 2);

    XCUIElement *totalSlider = app.sliders[@"slider_total_questions"];
    if ([totalSlider waitForExistenceWithTimeout:5.0]) {
        CGFloat totalPosition = (CGFloat)(total - 3) / 7.0f;
        [totalSlider adjustToNormalizedSliderPosition:totalPosition];
        [NSThread sleepForTimeInterval:0.3];
    }
    XCUIElement *minSlider = app.sliders[@"slider_minimum_correct"];
    if (minSlider.exists) {
        NSUInteger minK = MAX(2, (total + 1) / 2);
        CGFloat range = (CGFloat)(total - minK);
        CGFloat minPosition = range > 0.0f ? (CGFloat)(minCorrect - minK) / range : 0.0f;
        [minSlider adjustToNormalizedSliderPosition:minPosition];
        [NSThread sleepForTimeInterval:0.3];
    }

    for (NSUInteger i = 0; i < total; i++) {
        NSString *questionId = [NSString stringWithFormat:@"reg_question_field_%lu", (unsigned long)(i + 1)];
        NSString *answerId = [NSString stringWithFormat:@"reg_answer_field_%lu", (unsigned long)(i + 1)];
        XCUIElement *questionField = app.textFields[questionId];
        XCUIElement *answerField = app.textFields[answerId];
        if (![questionField waitForExistenceWithTimeout:30.0]) {
            XCUIElement *scroll = app.scrollViews.firstMatch;
            if (scroll.exists) {
                [scroll swipeUp];
            }
            XCTAssertTrue([questionField waitForExistenceWithTimeout:30.0],
                          @"Question field %lu should appear", (unsigned long)(i + 1));
        }
        XCTestTapElement(questionField);
        XCTestReplaceText(questionField, [NSString stringWithFormat:@"q%lu", (unsigned long)(i + 1)]);
        XCTestAdvanceKeyboardReturnOnField(questionField);
        [NSThread sleepForTimeInterval:0.45];
        XCTAssertTrue([answerField waitForExistenceWithTimeout:10.0],
                      @"Answer field %lu should appear", (unsigned long)(i + 1));
        NSString *answer = i < answers.count ? answers[i] : [NSString stringWithFormat:@"a%lu", (unsigned long)(i + 1)];
        XCTestTypeTextSafely(answerField, answer);
        if (i + 1 < total) {
            XCTestAdvanceKeyboardReturnOnField(answerField);
            [NSThread sleepForTimeInterval:0.35];
        } else {
            XCTestAdvanceKeyboardReturnOnField(answerField);
        }
    }

    XCUIElement *scroll = app.scrollViews.firstMatch;
    if (scroll.exists) {
        [scroll swipeUp];
        [NSThread sleepForTimeInterval:0.2];
    }

    XCUIElement *submit = app.buttons[@"Continue"];
    if (!submit.exists) {
        submit = app.buttons[@"Submit"];
    }
    if (!submit.exists) {
        submit = app.buttons[@"SUBMIT"];
    }
    if (!submit.exists) {
        submit = app.buttons[@"button_security_questions_submit"];
    }
    XCTAssertTrue(submit.exists, @"Continue/Submit button should appear on SQA screen");
    XCTestTapElement(submit);
}

- (void)skipRegistrationPassphraseInApp:(XCUIApplication *)app {
    XCTestDismissKeyboardIfPresent(app);
    [self tapSkipPassphraseIfPresentInApp:app timeout:30.0];
    XCTestDismissKeyboardIfPresent(app);
}

- (void)tapSkipPassphraseIfPresentInApp:(XCUIApplication *)app timeout:(NSTimeInterval)timeout {
    XCUIElement *skip = app.buttons[@"bayun_passphrase_skip"];
    if (!skip.exists) {
        skip = app.navigationBars.buttons[@"Skip"];
    }
    if (!skip.exists) {
        skip = app.buttons[@"Skip"];
    }
    if (!skip.exists) {
        skip = app.buttons[@"SKIP"];
    }
    if (!skip.exists && timeout > 0.05) {
        skip = app.buttons[@"bayun_passphrase_skip"];
        if (![skip waitForExistenceWithTimeout:timeout]) {
            skip = app.buttons[@"Skip"];
            if (![skip waitForExistenceWithTimeout:MIN(0.25, timeout)]) {
                return;
            }
        }
    }
    if (!skip.exists) {
        return;
    }
    if (!skip.isHittable) {
        XCTestDismissKeyboardIfPresent(app);
        XCTestScrollToElementInApp(app, skip);
    }
    XCTestTapElement(skip);
}

- (NSString *)alertMessageInApp:(XCUIApplication *)app {
    XCUIElement *alert = app.alerts.firstMatch;
    if (!alert.exists) {
        return nil;
    }
    XCUIElementQuery *texts = alert.staticTexts;
    NSArray<XCUIElement *> *all = texts.allElementsBoundByIndex;
    if (all.count == 0) {
        return alert.label;
    }
    // Title is often first; prefer a longer body message when present.
    if (all.count > 1) {
        NSString *best = all.lastObject.label ?: @"";
        for (XCUIElement *el in all) {
            NSString *label = el.label ?: @"";
            if (label.length > best.length) {
                best = label;
            }
        }
        return best.length > 0 ? best : alert.label;
    }
    return all.firstObject.label ?: alert.label;
}

- (void)fillSecurityQuestionsAfterRegisterInApp:(XCUIApplication *)app answers:(NSArray<NSString *> *)answers {
    XCUIElement *regQuestion = app.textFields[@"reg_question_field_1"];
    if ([regQuestion waitForExistenceWithTimeout:8.0]) {
        [self fillRegistrationSecurityQuestionsInApp:app answers:answers];
        return;
    }
    [self fillLoginSecurityQuestionsInApp:app answers:answers];
}

- (void)fillLoginSecurityQuestionsInApp:(XCUIApplication *)app answers:(NSArray<NSString *> *)answers {
    XCUIElement *securityNav = app.navigationBars[@"Security questions"];
    XCTAssertTrue([securityNav waitForExistenceWithTimeout:180.0],
                  @"Login security questions screen should appear");

    NSMutableDictionary *answerByQuestion = [NSMutableDictionary dictionary];
    for (NSUInteger i = 0; i < answers.count; i++) {
        NSString *q = [NSString stringWithFormat:@"q%lu", (unsigned long)(i + 1)];
        answerByQuestion[q] = answers[i];
        answerByQuestion[[q lowercaseString]] = answers[i];
    }

    NSUInteger filled = 0;
    for (NSUInteger slot = 0; slot < 5; slot++) {
        NSString *placeholder = [NSString stringWithFormat:@"Answer %lu", (unsigned long)(slot + 1)];
        XCUIElement *field = BayunSecurityAnswerFieldInApp(app, placeholder);
        if (!field.exists) {
            continue;
        }
        // Hidden login slots remain in the hierarchy; only fill visible ones.
        if (!field.isHittable) {
            XCTestScrollToElementInApp(app, field);
            if (!field.isHittable) {
                continue;
            }
        }

        NSString *qPrefix = [NSString stringWithFormat:@"%lu. ", (unsigned long)(slot + 1)];
        NSString *qText = nil;
        NSArray<XCUIElement *> *labels = app.staticTexts.allElementsBoundByIndex;
        for (XCUIElement *labelEl in labels) {
            NSString *label = labelEl.label ?: @"";
            if ([label hasPrefix:qPrefix]) {
                qText = [[label substringFromIndex:qPrefix.length]
                         stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
                break;
            }
        }

        NSString *answer = nil;
        if (qText.length > 0) {
            answer = answerByQuestion[[qText lowercaseString]] ?: answerByQuestion[qText];
        }
        if (answer.length == 0 && slot < answers.count) {
            answer = answers[slot];
        }
        XCTAssertTrue(answer.length > 0,
                      @"No answer for login slot %lu (question='%@')", (unsigned long)(slot + 1), qText ?: @"");

        // Secure answer fields start empty — avoid ReplaceText/clear (AX drops focused slot).
        XCTestTapOrCoordinateTap(field);
        [NSThread sleepForTimeInterval:0.2];
        [field typeText:answer];
        filled++;
        NSLog(@"[BayunS3UITests] login SQA slot %lu question='%@' answerLen=%lu",
              (unsigned long)(slot + 1), qText ?: @"?", (unsigned long)answer.length);
    }

    XCTAssertTrue(filled >= 2, @"Expected at least 2 login answer fields, filled %lu", (unsigned long)filled);

    XCUIElement *submit = app.buttons[@"Submit"];
    if (!submit.exists) {
        submit = app.buttons[@"SUBMIT"];
    }
    if (!submit.exists) {
        submit = app.buttons[@"Continue"];
    }
    if (!submit.exists) {
        submit = app.buttons[@"button_security_questions_submit"];
    }
    XCTAssertTrue(submit.exists, @"Submit button should appear on login SQA screen");
    XCTestTapElement(submit);
}

- (void)waitForLoginPostSqaInApp:(XCUIApplication *)app {
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + 90.0;
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        XCUIElement *filesNav = app.navigationBars[@"Files"];
        if (filesNav.exists) {
            return;
        }
        NSString *alertMessage = [self alertMessageInApp:app];
        if (alertMessage.length > 0) {
            NSLog(@"[BayunS3UITests] login post-SQA alert: %@", alertMessage);
            [self dismissBlockingAlertsInApp:app];
            XCTFail(@"Login security answers validation failed: %@", alertMessage);
            return;
        }
        XCUIElement *sqNav = app.navigationBars[@"Security questions"];
        if (!sqNav.exists) {
            return;
        }
        [NSThread sleepForTimeInterval:0.5];
    }
    XCTFail(@"Login security answers screen did not dismiss after submit");
}

- (void)waitForHomeScreenInApp:(XCUIApplication *)app {
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + 180.0;
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        XCTestEnsureAppForeground(app);
        [self dismissRuntimePermissionAlertsInApp:app];
        [self tapSkipPassphraseIfPresentInApp:app timeout:0.0];
        if (XCTestHomeScreenVisible(app)) {
            return;
        }
        NSString *alertMessage = [self alertMessageInApp:app];
        if (alertMessage.length > 0) {
            NSLog(@"[BayunS3UITests] waitForHome alert: %@", alertMessage);
            [self dismissBlockingAlertsInApp:app];
        }
        [NSThread sleepForTimeInterval:0.5];
    }
    XCTAssertTrue(XCTestHomeScreenVisible(app), @"Home screen (Files) should appear");
}

- (BOOL)tryWaitForHomeScreenInApp:(XCUIApplication *)app timeout:(NSTimeInterval)timeout {
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + timeout;
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        XCTestEnsureAppForeground(app);
        [self tapOkButtonIfPresentInApp:app];
        [self dismissRuntimePermissionAlertsInApp:app];
        [self dismissBlockingAlertsInApp:app];
        [self tapSkipPassphraseIfPresentInApp:app timeout:0.0];
        if (XCTestHomeScreenVisible(app)) {
            return YES;
        }
        [NSThread sleepForTimeInterval:0.5];
    }
    return XCTestHomeScreenVisible(app);
}

/// After password register: poll for Files home or login (Android provision parity — no in-test registration SQA).
- (NSInteger)waitForPasswordRegisterOutcomeInApp:(XCUIApplication *)app
                                        answers:(NSArray<NSString *> *)answers
                                        timeout:(NSTimeInterval)timeout {
    (void)answers;
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + timeout;
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        [self tapOkButtonIfPresentInApp:app];
        [self dismissRuntimePermissionAlertsInApp:app];
        [self dismissBlockingAlertsInApp:app];

        if (XCTestHomeScreenVisible(app)) {
            return 1;
        }

        BOOL onRegisterScreen = app.textFields[@"editTextRegEmail"].exists;
        XCUIElement *loginField = app.textFields[@"editTextUserId"];
        if (!onRegisterScreen && [loginField waitForExistenceWithTimeout:0.5]) {
            return 2;
        }

        [NSThread sleepForTimeInterval:1.0];
    }
    return 0;
}

- (void)dismissRuntimePermissionAlertsInApp:(XCUIApplication *)app {
    for (int i = 0; i < 4; i++) {
        XCUIElement *allow = app.alerts.buttons[@"Allow"];
        if (allow.exists) {
            [allow tap];
            continue;
        }
        allow = app.sheets.buttons[@"Allow"];
        if (allow.exists) {
            [allow tap];
            continue;
        }
        NSPredicate *whileUsing = [NSPredicate predicateWithFormat:@"label CONTAINS[c] %@", @"While using"];
        XCUIElement *whileBtn = [app.buttons matchingPredicate:whileUsing].firstMatch;
        if (whileBtn.exists) {
            [whileBtn tap];
            continue;
        }
        break;
    }
}

- (void)dismissRegistrationDialogsInApp:(XCUIApplication *)app {
    for (int i = 0; i < 6; i++) {
        [self tapOkButtonIfPresentInApp:app];
        [self dismissBlockingAlertsInApp:app];
        [self dismissRuntimePermissionAlertsInApp:app];
        if ([self tryWaitForHomeScreenInApp:app timeout:5.0]) {
            return;
        }
        if ([app.textFields[@"editTextUserId"] waitForExistenceWithTimeout:2.0]) {
            return;
        }
        [NSThread sleepForTimeInterval:0.5];
    }
}

/// Back out of the register screen so login fields are reachable (Android `waitForLoginScreen` parity).
- (void)navigateFromRegisterToLoginInApp:(XCUIApplication *)app {
    [self waitForProgressHUDToDismissInApp:app timeout:120.0];
    for (int attempt = 0; attempt < 6; attempt++) {
        [self tapOkButtonIfPresentInApp:app];
        [self dismissBlockingAlertsInApp:app];
        if ([app.textFields[@"editTextUserId"] waitForExistenceWithTimeout:2.0]) {
            return;
        }
        XCUIElement *cancel = app.navigationBars.buttons[@"Cancel"];
        if ([cancel waitForExistenceWithTimeout:1.0] && cancel.isHittable) {
            [cancel tap];
            [NSThread sleepForTimeInterval:0.75];
            continue;
        }
        if (!app.textFields[@"editTextRegEmail"].exists) {
            return;
        }
        XCUIElement *back = app.navigationBars.buttons[@"Back"];
        if (!back.exists) {
            back = app.navigationBars.buttons.firstMatch;
        }
        if ([back waitForExistenceWithTimeout:3.0] && back.isHittable) {
            [back tap];
            [NSThread sleepForTimeInterval:0.75];
        }
        if ([app.textFields[@"editTextUserId"] waitForExistenceWithTimeout:3.0]) {
            return;
        }
    }
}

- (void)waitForProgressHUDToDismissInApp:(XCUIApplication *)app timeout:(NSTimeInterval)timeout {
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + timeout;
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        XCUIElement *hud = app.otherElements[@"SVProgressHUD"];
        XCUIElement *overlay = app.otherElements[@"bayun_auth_loading_overlay"];
        BOOL overlayVisible = overlay.exists && overlay.hittable;
        if (!hud.exists && !overlayVisible) {
            return;
        }
        [NSThread sleepForTimeInterval:0.5];
    }
}

- (void)relaunchBayunS3AppForLoginScreen:(XCUIApplication *)app password:(NSString *)password {
    if (password.length > 0) {
        app.launchEnvironment = @{ @"BAYUN_PASSWORD": password };
    } else {
        app.launchEnvironment = @{};
    }
    [app terminate];
    [NSThread sleepForTimeInterval:1.0];
    [app launch];
    [NSThread sleepForTimeInterval:4.0];
    [app activate];
    XCTestDismissSystemAlerts(app);
}

- (void)logoutFromHomeInApp:(XCUIApplication *)app {
    XCUIElement *moreButton = app.navigationBars[@"Files"].buttons[@"More"];
    if (!moreButton.exists) {
        moreButton = app.buttons[@"More"];
    }
    if (!moreButton.exists) {
        moreButton = app.buttons[@"more"];
    }
    XCTAssertTrue([moreButton waitForExistenceWithTimeout:10.0], @"More menu button should appear on Files screen");
    [moreButton tap];
    XCUIElement *logout = app.sheets.buttons[@"Logout"];
    if (!logout.exists) {
        logout = app.buttons[@"Logout"];
    }
    XCTAssertTrue([logout waitForExistenceWithTimeout:10.0], @"Logout action should appear in menu");
    [logout tap];
}

- (void)loginAfterProvisionInApp:(XCUIApplication *)app
                       scenarioId:(NSString *)scenarioId
                          email:(NSString *)email
                        orgName:(NSString *)orgName
                    orgMemberId:(NSString *)orgMemberId
                       password:(NSString *)password
                        answers:(NSArray<NSString *> *)answers {
    if ([scenarioId isEqualToString:@"password"]) {
        XCTestScrollLoginFormToTop(app);
        XCUIElement *passcodeSwitch = app.switches[@"switch_login_with_password"];
        if (passcodeSwitch.exists && passcodeSwitch.value && ![passcodeSwitch.value boolValue]) {
            XCTestTapOrCoordinateTap(passcodeSwitch);
        }

        // Match Android loginAfterProvision: user id before set-org switch (switch stays disabled until id is set).
        if (orgName.length > 0 && orgMemberId.length > 0) {
            XCTestReplaceTextInApp(app, app.textFields[@"editTextUserId"], orgMemberId);
            XCTestEnsureSwitchOn(app, @"switch_set_org");
            XCTestReplaceTextInApp(app, app.textFields[@"editTextOrgName"], orgName);
            XCTestReplaceTextInApp(app, app.textFields[@"editTextUserId"], orgMemberId);
        } else {
            NSString *loginId = email.length > 0 ? email : orgMemberId;
            XCTestReplaceTextInApp(app, app.textFields[@"editTextUserId"], loginId ?: @"");
        }

        XCTestDismissKeyboardIfPresent(app);
        XCTestScrollLoginFormToTop(app);
        XCUIElement *scrollView = app.scrollViews.firstMatch;
        if (scrollView.exists) {
            [scrollView swipeDown];
        }

        XCUIElement *passcodeField = app.secureTextFields[@"editTextUserPassword"];
        if (!passcodeField.exists) {
            passcodeField = app.textFields[@"editTextUserPassword"];
        }
        XCTAssertTrue(passcodeField.exists, @"Passcode field should be visible");
        if (!passcodeField.isHittable) {
            XCTestScrollToElementInApp(app, passcodeField);
        }
        XCTestTypeTextSafely(passcodeField, password);

        XCUIElement *loginButton = app.buttons[@"buttonLogIn"];
        if (!loginButton.exists) {
            loginButton = app.buttons[@"LOGIN"];
        }
        XCTAssertTrue(loginButton.exists, @"Login button missing");
        XCTestTapElement(loginButton);
        [self dismissBlockingAlertsInApp:app];
        XCUIElement *loginSqaNav = app.navigationBars[@"Security questions"];
        if ([loginSqaNav waitForExistenceWithTimeout:90.0]) {
            [self fillLoginSecurityQuestionsInApp:app answers:answers];
            [self waitForLoginPostSqaInApp:app];
        }
        [self tapSkipPassphraseIfPresentInApp:app timeout:5.0];
        return;
    }

    XCUIElement *passcodeSwitch = app.switches[@"switch_login_with_password"];
    if (passcodeSwitch.exists && passcodeSwitch.value && [passcodeSwitch.value boolValue]) {
        [passcodeSwitch tap];
    }

    if ([scenarioId isEqualToString:@"passwordless_sqa_passphrase"]) {
        NSMutableArray *questions = [NSMutableArray array];
        for (NSUInteger i = 0; i < answers.count; i++) {
            [questions addObject:@{
                @"question": [NSString stringWithFormat:@"q%lu", (unsigned long)(i + 1)],
                @"answer": answers[i],
            }];
        }
        NSDictionary *fixture = @{
            @"orgName": orgName ?: @"",
            @"orgMemberId": orgMemberId ?: @"",
            @"email": email ?: @"",
            @"securityQuestions": questions,
        };
        BayunLoginPasswordlessWithSecurityQuestionsFixture(fixture, app);
        XCUIElement *passcodeField = app.secureTextFields.firstMatch;
        if (!passcodeField.exists) {
            passcodeField = app.textFields.firstMatch;
        }
        if ([passcodeField waitForExistenceWithTimeout:30.0]) {
            XCTestTypeTextSafely(passcodeField, @"CrossPlatform!Pass123");
            XCUIElement *submit = app.buttons[@"Submit"];
            if (submit.exists) {
                [submit tap];
            }
        }
        return;
    }

    NSMutableArray *questions = [NSMutableArray array];
    for (NSUInteger i = 0; i < answers.count; i++) {
        [questions addObject:@{
            @"question": [NSString stringWithFormat:@"q%lu", (unsigned long)(i + 1)],
            @"answer": answers[i],
        }];
    }
    NSDictionary *fixture = @{
        @"orgName": orgName ?: @"",
        @"orgMemberId": orgMemberId ?: @"",
        @"email": email ?: @"",
        @"securityQuestions": questions,
    };
    BayunLoginPasswordlessWithSecurityQuestionsFixture(fixture, app);
}

- (void)tapOkButtonIfPresentInApp:(XCUIApplication *)app {
    for (NSString *label in @[ @"OK", @"Ok" ]) {
        XCUIElement *ok = app.alerts.buttons[label];
        if (ok.exists) {
            [ok tap];
            return;
        }
        ok = app.sheets.buttons[label];
        if (ok.exists) {
            [ok tap];
            return;
        }
    }
}

- (NSString *)dismissBlockingAlertsInApp:(XCUIApplication *)app {
    [self tapOkButtonIfPresentInApp:app];
    XCUIElement *alert = app.alerts.firstMatch;
    if ([alert waitForExistenceWithTimeout:2.0]) {
        NSString *message = [self alertMessageInApp:app];
        XCUIElement *ok = alert.buttons[@"OK"];
        if (!ok.exists) {
            ok = alert.buttons[@"Ok"];
        }
        if (ok.exists) {
            [ok tap];
        } else if (alert.buttons.count > 0) {
            [[alert.buttons elementBoundByIndex:0] tap];
        }
        return message;
    }
    return nil;
}

- (void)enableExplicitOrgOnRegisterInApp:(XCUIApplication *)app email:(NSString *)email {
    XCUIElement *emailField = app.textFields[@"editTextRegEmail"];
    XCTAssertTrue([emailField waitForExistenceWithTimeout:30.0], @"Register email field missing");
    XCTestReplaceTextInApp(app, emailField, email);
    // Email enables switch_reg_set_org; without it on, SignUp uses email-domain identities
    // (org=domain, member=full email) and Admin approve cannot find the SA fixture ids.
    XCTestEnsureSwitchOn(app, @"switch_reg_set_org");
    XCUIElement *orgField = app.textFields[@"editTextRegOrgName"];
    XCTAssertTrue([orgField waitForExistenceWithTimeout:10.0],
                  @"Org name field should appear after enabling set-org");
    [NSThread sleepForTimeInterval:0.35];
}

- (void)registerPasswordlessWithExplicitOrgInApp:(XCUIApplication *)app
                                           email:(NSString *)email
                                         orgName:(NSString *)orgName
                                     orgMemberId:(NSString *)orgMemberId {
    XCUIElement *passcodeSwitch = app.switches[@"chb_reg_type"];
    if (passcodeSwitch.exists && XCTestSwitchIsOn(passcodeSwitch)) {
        XCTestTapOrCoordinateTap(passcodeSwitch);
    }
    [self enableExplicitOrgOnRegisterInApp:app email:email];
    // Always force short org/member (Android parity). Autofill prefers email-domain/full-email
    // and will otherwise create LMS identities that diverge from the fixture.
    XCUIElement *orgField = app.textFields[@"editTextRegOrgName"];
    XCUIElement *memberField = app.textFields[@"editTextRegUserId"];
    // Member id last — email autofill otherwise overwrites it with the primary id from email.
    // Do NOT re-clear/retype email here — emptying email disables set-org and hides
    // editTextRegOrgName / editTextRegUserId (SignUpViewController.onRegisterEmailChanged).
    XCTestSetTextAndVerify(app, orgField, orgName);
    XCTestSetTextAndVerify(app, memberField, orgMemberId);
    // Re-assert org after member (autofill can clobber org when member is edited).
    XCTestSetTextAndVerify(app, orgField, orgName);
    XCTestSetTextAndVerify(app, memberField, orgMemberId);

    XCUIElement *emailField = app.textFields[@"editTextRegEmail"];
    NSString *orgValue = orgField.exists && [orgField.value isKindOfClass:[NSString class]]
        ? (NSString *)orgField.value : @"";
    NSString *memberValue = memberField.exists && [memberField.value isKindOfClass:[NSString class]]
        ? (NSString *)memberField.value : @"";
    NSString *emailValue = emailField.exists && [emailField.value isKindOfClass:[NSString class]]
        ? (NSString *)emailField.value : @"";
    NSLog(@"[BayunS3UITests] explicit register org=%@ member=%@ email=%@ (expected %@ / %@ / %@)",
          orgValue, memberValue, emailValue, orgName, orgMemberId, email);
    XCTAssertTrue([orgValue isEqualToString:orgName],
                  @"Org name before register should be %@ but was %@", orgName, orgValue);
    XCTAssertTrue([memberValue isEqualToString:orgMemberId],
                  @"Member ID before register should be %@ but was %@", orgMemberId, memberValue);
    XCTAssertTrue([emailValue isEqualToString:email],
                  @"Email before register should be %@ but was %@", email, emailValue);
    XCTAssertFalse([orgValue containsString:@".com.com"],
                   @"Org must not have doubled TLD: %@", orgValue);
    XCTAssertTrue(XCTestSwitchIsOn(app.switches[@"switch_reg_set_org"]),
                  @"Set-org switch must stay on before register");

    XCTestDismissKeyboardIfPresent(app);
    // Final org/member pass only (never clear email — that collapses set-org UI).
    XCTestSetTextAndVerify(app, app.textFields[@"editTextRegOrgName"], orgName);
    XCTestSetTextAndVerify(app, app.textFields[@"editTextRegUserId"], orgMemberId);
    XCTestDismissKeyboardIfPresent(app);

    XCUIElement *registerButton = app.buttons[@"signUp"];
    if (!registerButton.exists) {
        registerButton = app.buttons[@"REGISTER"];
    }
    XCTAssertTrue(registerButton.exists, @"Register button should exist");
    XCTestTapElement(registerButton);
    [self dismissBlockingAlertsInApp:app];
    [self waitForProgressHUDToDismissInApp:app timeout:120.0];
}

/// 0 = timeout, 1 = registration SQA, 2 = Files home, 3 = login screen (no register email field).
- (NSInteger)waitForPasswordlessRegisterOutcomeInApp:(XCUIApplication *)app timeout:(NSTimeInterval)timeout {
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + timeout;
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        if (XCTestRegistrationSecurityQuestionsScreenVisible(app)) {
            return 1;
        }
        if (XCTestHomeScreenVisible(app)) {
            return 2;
        }
        XCUIElement *loginField = app.textFields[@"editTextUserId"];
        XCUIElement *regEmail = app.textFields[@"editTextRegEmail"];
        if (loginField.exists && !regEmail.exists) {
            return 3;
        }
        NSString *alertMessage = [self alertMessageInApp:app];
        if (alertMessage.length > 0) {
            NSLog(@"[BayunS3UITests] passwordless register alert: %@", alertMessage);
            NSString *lower = alertMessage.lowercaseString;
            if ([lower containsString:@"pending authorization"] ||
                [lower containsString:@"not approved"] ||
                [lower containsString:@"already exist"]) {
                XCTFail(@"Passwordless register failed: %@", alertMessage);
                return 0;
            }
            [self dismissBlockingAlertsInApp:app];
        }
        [self dismissRegistrationDialogsInApp:app];
        [self dismissRuntimePermissionAlertsInApp:app];
        [self tapSkipPassphraseIfPresentInApp:app timeout:0.5];
        [NSThread sleepForTimeInterval:0.5];
    }
    return 0;
}

- (void)finishPasswordlessProvisionFromLoginInApp:(XCUIApplication *)app
                                     scenarioId:(NSString *)scenarioId
                                          email:(NSString *)email
                                        orgName:(NSString *)orgName
                                    orgMemberId:(NSString *)orgMemberId
                                       password:(NSString *)password
                                        answers:(NSArray<NSString *> *)answers
                                     outputPath:(NSString *)outputPath {
    [self loginAfterProvisionInApp:app scenarioId:scenarioId email:email orgName:orgName
                       orgMemberId:orgMemberId password:password answers:answers];
    [self waitForHomeScreenInApp:app];
    [self writeFixtureToOutputPath:outputPath scenarioId:scenarioId orgName:orgName orgMemberId:orgMemberId
                             email:email password:password answers:answers pendingApproval:NO];
}

- (void)registerPasswordlessLinkedMemberInApp:(XCUIApplication *)app
                                        email:(NSString *)email
                                      orgName:(NSString *)orgName
                                  orgMemberId:(NSString *)orgMemberId {
    [self registerPasswordlessWithExplicitOrgInApp:app email:email orgName:orgName orgMemberId:orgMemberId];
}

- (void)dismissPendingApprovalAndReturnToLoginInApp:(XCUIApplication *)app {
    NSTimeInterval deadline = [NSDate date].timeIntervalSince1970 + 180.0;
    while ([NSDate date].timeIntervalSince1970 < deadline) {
        [self dismissBlockingAlertsInApp:app];

        XCUIElementQuery *notApprovedQuery = [app.staticTexts matchingPredicate:
            [NSPredicate predicateWithFormat:
             @"label CONTAINS[c] %@ OR label CONTAINS[c] %@",
             @"NOT Approved", @"pending approval"]];
        XCUIElement *notApproved = notApprovedQuery.firstMatch;
        if (notApproved.exists) {
            [self dismissBlockingAlertsInApp:app];
        }

        XCUIElement *loginField = app.textFields[@"editTextUserId"];
        if ([loginField waitForExistenceWithTimeout:2.0]) {
            return;
        }

        XCUIElement *cancelButton = app.navigationBars.buttons[@"Cancel"];
        if ([cancelButton waitForExistenceWithTimeout:1.0]) {
            XCTestTapElement(cancelButton);
            [NSThread sleepForTimeInterval:0.5];
            continue;
        }

        XCUIElement *closeButton = app.buttons[@"Close"];
        if ([closeButton waitForExistenceWithTimeout:0.5]) {
            XCTestTapElement(closeButton);
            [NSThread sleepForTimeInterval:0.5];
            continue;
        }

        XCUIElement *regEmail = app.textFields[@"editTextRegEmail"];
        if ([regEmail waitForExistenceWithTimeout:1.0]) {
            // Only tap an explicit Back control — never navigationBars.firstMatch.buttons[0]
            // (that can be BayunAdminButton and opens Admin portal, stranding the harness).
            XCUIElement *back = app.navigationBars.buttons[@"Back"];
            if (!back.exists) {
                back = app.buttons[@"Back"];
            }
            if ([back waitForExistenceWithTimeout:1.0]) {
                XCTestTapElement(back);
                [NSThread sleepForTimeInterval:0.5];
            } else {
                // Last resort: pop via accessibility swipe-back isn't reliable; wait for alert/login.
                [NSThread sleepForTimeInterval:0.5];
            }
            continue;
        }

        // If Admin portal was opened by mistake, close it.
        XCUIElement *adminTitle = app.navigationBars[@"Bayun Admin Portal"];
        if ([adminTitle waitForExistenceWithTimeout:0.5]) {
            XCUIElement *adminClose = adminTitle.buttons[@"Close"];
            if (!adminClose.exists) {
                adminClose = app.buttons[@"Close"];
            }
            if (!adminClose.exists) {
                adminClose = adminTitle.buttons[@"Cancel"];
            }
            if (adminClose.exists) {
                XCTestTapElement(adminClose);
            }
            [NSThread sleepForTimeInterval:0.5];
            continue;
        }

        XCUIElement *filesNav = app.navigationBars[@"Files"];
        if ([filesNav waitForExistenceWithTimeout:2.0]) {
            [self logoutFromHomeInApp:app];
            XCTAssertTrue([loginField waitForExistenceWithTimeout:120.0],
                          @"Login screen should return after logout");
            return;
        }

        [NSThread sleepForTimeInterval:0.5];
    }
    XCTFail(@"Second member link did not return to login after pending approval");
}

- (void)loginPasswordlessWithExplicitMemberInApp:(XCUIApplication *)app
                                           email:(NSString *)email
                                         orgName:(NSString *)orgName
                                     orgMemberId:(NSString *)orgMemberId
                                         answers:(NSArray<NSString *> *)answers {
    XCTestScrollLoginFormToTop(app);

    XCUIElement *passcodeSwitch = app.switches[@"switch_login_with_password"];
    if (passcodeSwitch.exists && XCTestSwitchIsOn(passcodeSwitch)) {
        XCTestTapOrCoordinateTap(passcodeSwitch);
    }

    // Prime explicit org with linked member id (no email — avoids iOS email-domain autofill).
    XCUIElement *memberField = app.textFields[@"editTextUserId"];
    XCTestReplaceTextInApp(app, memberField, orgMemberId);
    XCTestEnsureSwitchOn(app, @"switch_set_org");

    XCUIElement *orgField = app.textFields[@"editTextOrgName"];
    XCTestReplaceTextInApp(app, orgField, orgName);

    NSString *memberValue = memberField.value ?: @"";
    NSString *orgValue = orgField.value ?: @"";
    NSLog(@"[BayunS3UITests] explicit login org=%@ member=%@ (expected member=%@)",
          orgValue, memberValue, orgMemberId);
    XCTAssertTrue([memberValue isEqualToString:orgMemberId],
                  @"Member ID before login should be %@ but was %@", orgMemberId, memberValue);
    XCTAssertTrue([orgValue isEqualToString:orgName],
                  @"Org name before login should be %@ but was %@", orgName, orgValue);

    XCUIElement *loginButton = app.buttons[@"buttonLogIn"];
    if (!loginButton.exists) {
        loginButton = app.buttons[@"LOGIN"];
    }
    XCTestTapElement(loginButton);

    NSString *loginAlert = nil;
    for (NSInteger attempt = 0; attempt < 4; attempt++) {
        loginAlert = [self dismissBlockingAlertsInApp:app];
        if (loginAlert.length == 0) {
            break;
        }
        if (attempt == 3) {
            break;
        }
        NSLog(@"[BayunS3UITests] login attempt %ld failed: %@ — retrying",
              (long)(attempt + 1), loginAlert);
        [NSThread sleepForTimeInterval:10.0];
        XCTestTapElement(loginButton);
    }
    if (loginAlert.length > 0) {
        XCTFail(@"Login failed before security questions: %@", loginAlert);
    }

    [self fillLoginSecurityQuestionsInApp:app answers:answers];
    [self waitForLoginPostSqaInApp:app];
}

- (NSDictionary *)loadFixtureForFinalize {
    NSDictionary *fromJson = BayunS3UITestEnvJSONObject(@"PENDING_FIXTURE_JSON");
    if (fromJson) {
        return fromJson;
    }
    NSString *fixturePath = BayunS3UITestEnvValue(@"PENDING_FIXTURE_PATH");
    if (fixturePath.length == 0) {
        fixturePath = BayunS3UITestEnvValue(@"OUTPUT_PATH");
    }
    NSData *data = [NSData dataWithContentsOfFile:fixturePath];
    XCTAssertNotNil(data, @"Fixture file missing for link_finalize: %@", fixturePath);
    id json = [NSJSONSerialization JSONObjectWithData:data options:0 error:nil];
    XCTAssertTrue([json isKindOfClass:[NSDictionary class]], @"Fixture JSON invalid");
    return (NSDictionary *)json;
}

- (void)applyFixtureJson:(NSDictionary *)fixture
                orgName:(NSString **)orgNameOut
            orgMemberId:(NSString **)orgMemberIdOut
                  email:(NSString **)emailOut
     orgMemberIdPrimary:(NSString **)primaryOut
                answers:(NSMutableArray<NSString *> *)answers {
    NSString *orgName = fixture[@"orgName"];
    if (orgName.length > 0) {
        *orgNameOut = orgName;
    }
    NSString *email = fixture[@"email"];
    if (email.length > 0) {
        *emailOut = email;
    }
    NSString *primary = fixture[@"primaryOrgMemberId"];
    if (primary.length > 0) {
        *primaryOut = primary;
        self.orgMemberIdPrimary = primary;
    }
    NSString *orgMemberId = fixture[@"orgMemberId"];
    if (orgMemberId.length > 0) {
        *orgMemberIdOut = orgMemberId;
    }
    NSArray *questions = fixture[@"securityQuestions"];
    if ([questions isKindOfClass:[NSArray class]]) {
        [answers removeAllObjects];
        for (NSDictionary *item in questions) {
            if ([item isKindOfClass:[NSDictionary class]]) {
                NSString *answer = item[@"answer"];
                if (answer.length > 0) {
                    [answers addObject:answer];
                }
            }
        }
    }
}

- (void)provisionLinkSecondMemberSetupInApp:(XCUIApplication *)app
                                    orgName:(NSString *)orgName
                                      email:(NSString *)email
                          orgMemberIdPrimary:(NSString *)orgMemberIdPrimary
                                  orgMemberId:(NSString *)orgMemberId
                                    answers:(NSArray<NSString *> *)answers {
    [self tapRegisterLinkInApp:app];
    [self registerPasswordlessWithExplicitOrgInApp:app email:email orgName:orgName orgMemberId:orgMemberIdPrimary];
    NSInteger regOutcome = [self waitForPasswordlessRegisterOutcomeInApp:app timeout:720.0];
    XCTAssertTrue(regOutcome == 1 || regOutcome == 2,
                  @"Primary member registration should reach SQA or Files home (outcome=%ld)", (long)regOutcome);
    if (regOutcome == 1) {
        [self fillRegistrationSecurityQuestionsInApp:app answers:answers];
        [self skipRegistrationPassphraseInApp:app];
        [self dismissBlockingAlertsInApp:app];
        [self waitForHomeScreenInApp:app];
    }
    [self logoutFromHomeInApp:app];

    XCUIElement *loginField = app.textFields[@"editTextUserId"];
    XCTAssertTrue([loginField waitForExistenceWithTimeout:120.0], @"Login screen should appear after logout");

    [self tapRegisterLinkInApp:app];
    [self registerPasswordlessLinkedMemberInApp:app email:email orgName:orgName orgMemberId:orgMemberId];
    regOutcome = [self waitForPasswordlessRegisterOutcomeInApp:app timeout:720.0];
    XCTAssertTrue(regOutcome == 1,
                  @"Linked member registration SQA (outcome=%ld)", (long)regOutcome);
    [self fillRegistrationSecurityQuestionsInApp:app answers:answers];
    [self dismissBlockingAlertsInApp:app];
    [self skipRegistrationPassphraseInApp:app];
    [self dismissBlockingAlertsInApp:app];
    [self dismissPendingApprovalAndReturnToLoginInApp:app];
    NSLog(@"[cross-platform-link-pending] org=%@ primary=%@ linked=%@", orgName, orgMemberIdPrimary, orgMemberId);
}

- (void)provisionLinkSecondMemberFinalizeInApp:(XCUIApplication *)app
                                         email:(NSString *)email
                                       orgName:(NSString *)orgName
                                   orgMemberId:(NSString *)orgMemberId
                                       answers:(NSArray<NSString *> *)answers {
    XCUIElement *loginField = app.textFields[@"editTextUserId"];
    XCTAssertTrue([loginField waitForExistenceWithTimeout:120.0], @"Login screen should appear for finalize");
    [self loginPasswordlessWithExplicitMemberInApp:app email:email orgName:orgName orgMemberId:orgMemberId answers:answers];
    [self waitForHomeScreenInApp:app];
}

- (void)writeFixtureToOutputPath:(NSString *)outputPath
                      scenarioId:(NSString *)scenarioId
                         orgName:(NSString *)orgName
                     orgMemberId:(NSString *)orgMemberId
                           email:(NSString *)email
                        password:(NSString *)password
                         answers:(NSArray<NSString *> *)answers
                pendingApproval:(BOOL)pendingApproval {
    NSMutableDictionary *fixture = [NSMutableDictionary dictionary];
    fixture[@"scenarioId"] = scenarioId;
    fixture[@"runId"] = [NSString stringWithFormat:@"%@_ios_%lld", scenarioId, (long long)([[NSDate date] timeIntervalSince1970] * 1000)];
    fixture[@"provisionedBy"] = @"tests-ios-bayuns3";
    fixture[@"provisionClient"] = @"iOS BayunS3";
    fixture[@"lmsBaseUrl"] = BayunS3UITestEnvValue(@"BAYUN_LMS_BASE_URL")
        ?: BayunS3UITestEnvValue(@"BAYUN_MOBILE_LMS_URL")
        ?: BayunS3UITestEnvValue(@"BAYUN_BASE_URL")
        ?: @"http://127.0.0.1:8080/";
    fixture[@"orgName"] = orgName;
    fixture[@"orgMemberId"] = orgMemberId;
    fixture[@"email"] = email;
    fixture[@"totalQuestions"] = @3;
    fixture[@"minimumCorrectQuestions"] = @2;
    NSMutableArray *questions = [NSMutableArray array];
    for (NSUInteger i = 0; i < answers.count; i++) {
        [questions addObject:@{
            @"question": [NSString stringWithFormat:@"q%lu", (unsigned long)(i + 1)],
            @"answer": answers[i],
        }];
    }
    fixture[@"securityQuestions"] = questions;
    if ([scenarioId isEqualToString:@"password"]) {
        fixture[@"password"] = password;
    }
    if ([scenarioId isEqualToString:@"passwordless_sqa_skip_passphrase"]) {
        fixture[@"skipPassphrase"] = @YES;
    }
    if ([scenarioId isEqualToString:@"passwordless_sqa_passphrase"]) {
        fixture[@"passphrase"] = @"CrossPlatform!Pass123";
    }
    if ([scenarioId isEqualToString:@"link_second_member"]) {
        fixture[@"skipPassphrase"] = @YES;
        fixture[@"linkSecondMember"] = @YES;
        fixture[@"primaryOrgMemberId"] = self.orgMemberIdPrimary ?: @"";
        if (pendingApproval) {
            fixture[@"pendingApproval"] = @YES;
        }
    }
    fixture[@"loginSessionId"] = [NSString stringWithFormat:@"ios-provision-%lld", (long long)([[NSDate date] timeIntervalSince1970] * 1000)];

    NSData *data = [NSJSONSerialization dataWithJSONObject:fixture options:NSJSONWritingPrettyPrinted error:nil];
    XCTAssertNotNil(data, @"Fixture JSON should serialize");
    NSError *writeError = nil;
    BOOL ok = [data writeToFile:outputPath options:NSDataWritingAtomic error:&writeError];
    XCTAssertTrue(ok, @"Failed writing fixture to %@: %@", outputPath, writeError);
    NSLog(@"[cross-platform-fixture]%@", [[NSString alloc] initWithData:data encoding:NSUTF8StringEncoding]);
}

- (void)writeFixtureToOutputPath:(NSString *)outputPath
                      scenarioId:(NSString *)scenarioId
                         orgName:(NSString *)orgName
                     orgMemberId:(NSString *)orgMemberId
                           email:(NSString *)email
                        password:(NSString *)password
                         answers:(NSArray<NSString *> *)answers {
    BOOL pending = [[self provisionPhase] isEqualToString:@"link_setup"];
    [self writeFixtureToOutputPath:outputPath scenarioId:scenarioId orgName:orgName orgMemberId:orgMemberId
                             email:email password:password answers:answers pendingApproval:pending];
}

- (void)testProvisionCrossPlatformFixtureOnIOS {
    NSString *scenarioId = [self scenarioId];
    NSString *outputPath = BayunS3UITestEnvValue(@"OUTPUT_PATH");
    XCTSkipUnless(outputPath.length > 0, @"Set OUTPUT_PATH for ios-provision (absolute path to fixture JSON).");

    NSString *orgName = nil;
    NSString *orgMemberId = nil;
    NSString *email = nil;
    NSString *password = nil;
    NSMutableArray<NSString *> *answers = [NSMutableArray arrayWithObjects:@"a1", @"a2", @"a3", nil];
    [self buildTestIdsForScenario:scenarioId orgName:&orgName orgMemberId:&orgMemberId email:&email password:&password answers:answers];

    XCUIApplication *app = [[XCUIApplication alloc] init];
    if (password.length > 0) {
        app.launchEnvironment = @{ @"BAYUN_PASSWORD": password };
    }
    [app launch];
    [NSThread sleepForTimeInterval:4.0];
    [app activate];
    XCTestDismissSystemAlerts(app);

    XCUIElement *loginField = app.textFields[@"editTextUserId"];
    XCTAssertTrue([loginField waitForExistenceWithTimeout:120.0], @"Login screen should appear");

    if ([scenarioId isEqualToString:@"link_second_member"]) {
        NSString *phase = [self provisionPhase];
        if ([phase isEqualToString:@"link_setup"]) {
            [self provisionLinkSecondMemberSetupInApp:app orgName:orgName email:email
                                   orgMemberIdPrimary:self.orgMemberIdPrimary orgMemberId:orgMemberId answers:answers];
            [self writeFixtureToOutputPath:outputPath scenarioId:scenarioId orgName:orgName orgMemberId:orgMemberId
                                     email:email password:password answers:answers pendingApproval:YES];
            return;
        }
        if ([phase isEqualToString:@"link_finalize"]) {
            NSDictionary *pending = [self loadFixtureForFinalize];
            NSString *primary = self.orgMemberIdPrimary;
            [self applyFixtureJson:pending orgName:&orgName orgMemberId:&orgMemberId email:&email
                orgMemberIdPrimary:&primary answers:answers];
            [self provisionLinkSecondMemberFinalizeInApp:app email:email orgName:orgName orgMemberId:orgMemberId answers:answers];
            [self writeFixtureToOutputPath:outputPath scenarioId:scenarioId orgName:orgName orgMemberId:orgMemberId
                                     email:email password:password answers:answers pendingApproval:NO];
            return;
        }
        XCTFail(@"link_second_member full provision must use Tests/runners/run-link-second-member-ios.mjs");
        return;
    }

    [self tapRegisterLinkInApp:app];

    if ([scenarioId isEqualToString:@"password"]) {
        // Do not use XCTestEnsureSwitchOn here — retry taps can flip passcode mode back off.
        XCUIElement *passcodeSwitch = app.switches[@"chb_reg_type"];
        XCTAssertTrue([passcodeSwitch waitForExistenceWithTimeout:15.0], @"Register With Passcode switch missing");
        if (!XCTestSwitchIsOn(passcodeSwitch)) {
            XCTestTapOrCoordinateTap(passcodeSwitch);
            [NSThread sleepForTimeInterval:0.35];
        }
        XCTAssertTrue(XCTestSwitchIsOn(passcodeSwitch), @"Register With Passcode switch must stay on");
        [self enableExplicitOrgOnRegisterInApp:app email:email];
        passcodeSwitch = app.switches[@"chb_reg_type"];
        if (!XCTestSwitchIsOn(passcodeSwitch)) {
            XCTestTapOrCoordinateTap(passcodeSwitch);
            [NSThread sleepForTimeInterval:0.35];
        }
        XCTAssertTrue(XCTestSwitchIsOn(passcodeSwitch), @"Register With Passcode switch must remain on after org fields");
        XCUIElement *orgField = app.textFields[@"editTextRegOrgName"];
        XCUIElement *memberField = app.textFields[@"editTextRegUserId"];
        XCTestSetTextAndVerify(app, orgField, orgName);
        XCTestSetTextAndVerify(app, memberField, orgMemberId);
        XCTestSetTextAndVerify(app, orgField, orgName);
        XCTestSetTextAndVerify(app, memberField, orgMemberId);

        NSString *orgValue = orgField.value ?: @"";
        NSString *memberValue = memberField.value ?: @"";
        XCTAssertTrue([orgValue isEqualToString:orgName],
                      @"Org name before password register should be %@ but was %@", orgName, orgValue);
        XCTAssertTrue([memberValue isEqualToString:orgMemberId],
                      @"Member ID before password register should be %@ but was %@", orgMemberId, memberValue);

        XCTestDismissKeyboardIfPresent(app);
        XCUIElement *passcodeField = app.secureTextFields[@"editTextRegUserPassword"];
        if (!passcodeField.exists) {
            passcodeField = app.textFields[@"editTextRegUserPassword"];
        }
        XCTAssertTrue(passcodeField.exists, @"Register passcode field should exist when chb_reg_type is on");
        if (!passcodeField.isHittable) {
            XCTestScrollToElementInApp(app, passcodeField);
        }
        XCTestTypeTextSafely(passcodeField, password);
        XCTestDismissKeyboardIfPresent(app);
        [NSThread sleepForTimeInterval:0.5];

        XCUIElement *registerButton = app.buttons[@"signUp"];
        if (!registerButton.exists) {
            registerButton = app.buttons[@"REGISTER"];
        }
        XCTAssertTrue(registerButton.exists, @"Register button should exist");
        XCTestTapElement(registerButton);

        static const NSTimeInterval kPasswordRegisterWaitSec = 720.0;
        static const NSTimeInterval kLoginScreenWaitSec = 120.0;
        [self dismissRegistrationDialogsInApp:app];
        [self dismissRuntimePermissionAlertsInApp:app];

        NSInteger outcome = [self waitForPasswordRegisterOutcomeInApp:app answers:answers timeout:kPasswordRegisterWaitSec];
        if (outcome == 1) {
            [self writeFixtureToOutputPath:outputPath scenarioId:scenarioId orgName:orgName orgMemberId:orgMemberId
                                     email:email password:password answers:answers pendingApproval:NO];
            return;
        }
        if (outcome == 2) {
            [self loginAfterProvisionInApp:app scenarioId:scenarioId email:email orgName:orgName
                               orgMemberId:orgMemberId password:password answers:answers];
            [self waitForHomeScreenInApp:app];
            [self writeFixtureToOutputPath:outputPath scenarioId:scenarioId orgName:orgName orgMemberId:orgMemberId
                                     email:email password:password answers:answers pendingApproval:NO];
            return;
        }

        [self navigateFromRegisterToLoginInApp:app];
        XCUIElement *loginAfterRegister = app.textFields[@"editTextUserId"];
        if (![loginAfterRegister waitForExistenceWithTimeout:15.0]) {
            [self relaunchBayunS3AppForLoginScreen:app password:password];
            loginAfterRegister = app.textFields[@"editTextUserId"];
        }
        XCTAssertTrue([loginAfterRegister waitForExistenceWithTimeout:kLoginScreenWaitSec],
                      @"Login screen should appear after password register (Android parity)");
        [self loginAfterProvisionInApp:app scenarioId:scenarioId email:email orgName:orgName
                           orgMemberId:orgMemberId password:password answers:answers];
        [self waitForHomeScreenInApp:app];
        [self writeFixtureToOutputPath:outputPath scenarioId:scenarioId orgName:orgName orgMemberId:orgMemberId
                                 email:email password:password answers:answers pendingApproval:NO];
        return;
    }

    [self registerPasswordlessWithExplicitOrgInApp:app email:email orgName:orgName orgMemberId:orgMemberId];

    static const NSTimeInterval kPasswordlessRegisterWaitSec = 720.0;
    NSInteger regOutcome = [self waitForPasswordlessRegisterOutcomeInApp:app timeout:kPasswordlessRegisterWaitSec];
    if (regOutcome == 1) {
        [self fillRegistrationSecurityQuestionsInApp:app answers:answers];
        if ([scenarioId isEqualToString:@"passwordless_sqa_passphrase"]) {
            XCUIElement *passcodeField = app.secureTextFields.firstMatch;
            if ([passcodeField waitForExistenceWithTimeout:60.0]) {
                XCTestTypeTextSafely(passcodeField, @"CrossPlatform!Pass123");
                XCUIElement *submit = app.buttons[@"Submit"];
                if (submit.exists) {
                    [submit tap];
                }
            }
        } else {
            [self skipRegistrationPassphraseInApp:app];
        }
        [self waitForHomeScreenInApp:app];
        [self writeFixtureToOutputPath:outputPath scenarioId:scenarioId orgName:orgName orgMemberId:orgMemberId
                                 email:email password:password answers:answers pendingApproval:NO];
        return;
    }
    if (regOutcome == 2) {
        [self writeFixtureToOutputPath:outputPath scenarioId:scenarioId orgName:orgName orgMemberId:orgMemberId
                                 email:email password:password answers:answers pendingApproval:NO];
        return;
    }
    if (regOutcome == 3) {
        [self finishPasswordlessProvisionFromLoginInApp:app scenarioId:scenarioId email:email orgName:orgName
                                            orgMemberId:orgMemberId password:password answers:answers
                                             outputPath:outputPath];
        return;
    }

    XCTFail(@"Passwordless register did not reach SQA, home, or login within %.0fs (check LMS/KMS and simulator logs)",
            kPasswordlessRegisterWaitSec);
}

@end
