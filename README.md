## Introduction

Bayun’s mission is to make data security and privacy as commonplace and easy to use as a smartphone itself, not just for personal data stored on mobiles, but for *all* enterprise and consumer data stored *everywhere*.

Bayun enables application developers to integrate state-of-the-art “end-to-end” security and control for all data into their apps, similar to that being incorporated by the big and powerful consumer developers, like Apple (for iPhone, iPad), Facebook (for WhatsApp, Messenger), Google (for Allo, Duo), etc. Bayun allows an application developer to *relinquish control* of customer data to the true data owner, no matter where the data is actually stored - be it on any public cloud service, or private servers, or end-devices running the applications. Through simple integration with Bayun's SDK, an application developer can not only secure all the customer data against theft or loss, but also allow the true data-owners (e.g. enterprise IT admins) to exercise *exclusive* control over their data. Without having to move the data somewhere else (e.g. in a secure vault), all data is locked on creation, with strong encryption, and kept locked throughout the entire lifecycle comprising of: (1) local device storage, (2) transmission to the server, (3) storage in the cloud, (4) transmission to other devices and/or other users, and (5) local storage on these other devices; being unlocked (decrypted) only at the point of use (by the same or different user, at the same or different device). All this while, data keys are managed through flexible lockboxes such that all data remains in exclusive control of the data-owner, with possibility of no access for application developer, *or* Bayun, *or* anyone else - like a rogue entity (similar to how Apple itself cannot technically access a customer’s data on an iPhone, even on a subpoena from FBI). An enterprise developer can allow the IT admin of each customer company to control all the data used by its employees, while a consumer app developer can give exclusive control of the user-data to the end-users directly. This not only safeguards all the data against potential breaches, external or internal; but also relinquishes the developer from the *liability* associated with being a custodian of customer data. And all this end-to-end security can be achieved without degrading the user-experience of the applications in any way what-so-ever, without even the users realizing that this locking/unlocking of data is happening in the background. The developer doesn't need to worry about complicated encryption technologies or key-management techniques, or lockbox management for enterprise policy enforcement, as all that is handled by the Bayun SDK.

The following sections give an overview of different components present in this repository.

**SDK version: 2.0.0** (`getLibraryVersion` / Python package version).

This package includes **Android**, **iOS**, **C++**, **JavaScript**, and **Python**. LMS, Cognito, and AWS values in the samples are placeholders (`YOUR_*` or `<...>`). Read the GitBook guide for your platform, create an app in the Bayun Developer Console, then fill those values into the test app before running.

`*/BayunCoreSDK/` is the SDK artifact to integrate into your app. Each TestApp is already wired to that same artifact.

## `BayunCoreSDK` Framework

BayunCoreSDK provides a simple to use framework for locking/unlocking of different data-types for employees of a company, including files, text, and binary data. Developers can integrate this SDK into any application to start protecting the application data. This core SDK forms the basis for all security and control functionality provided by Bayun. For sample usage of the SDK, see the example apps in the TestApps folders below. Variants for each environment:

#### Android

- `BayunCoreSDK/Bayun.aar`: copy into your app `libs/` and depend on it from Gradle (`implementation(files("libs/Bayun.aar"))` plus `androidx.security:security-crypto`).

#### C++

- `macOS/` and `Linux/`: each has `include/` (`BayunCore.h`) and `lib/` (`libbayunrest` and its dependencies). `macOS/` also includes `test_sdk.cc`. Samples link against the `lib/` next to them.

#### iOS

- `BayunCoreSDK/BayunSDK.xcframework`: embed this in your Xcode target. Headers include `BayunCore.h` and `BayunError.h`.

#### JavaScript

- `BayunCoreSDK/lib/bayun.js`: methods for locking and unlocking. The Hello World quick start and the BayunS3 test app each ship a copy of this file.

#### Python

- `BayunCoreSDK/wheels/`: prebuilt wheels (native libs bundled), package version 2.0.0. `BayunCoreSDK/install_and_verify.sh` installs and checks the wheel (Python 3.12, macOS or Linux).

## Bayun `S3Wrapper` SDK

As the name suggests, it provides a wrapper on top of AWS S3's original SDK, to make life easy for developers storing any part of their application data on S3. It internally relies on BayunCoreSDK to do the actual locking or unlocking of objects, before uploading them to an S3 bucket, or after downloading them from a bucket respectively. The developer uses exactly similar API as provided by the original AWS S3 SDK, and the underlying calls take care of all encryption/decryption and key-management transparently, while keeping the user or enterprise IT in full control. The developer herself doesn't need to worry about any key-management, or even having any access to any customer data or encryption keys. For sample usage of the S3Wrapper SDK, see the BayunS3 TestApp below.

#### Android

The wrapper classes ship inside `TestApps/BayunS3` (there is no separate top-level `Android/S3Wrapper` folder):

- `SecureTransferUtility` extends `TransferUtility`

#### iOS

The wrapper classes ship inside `TestApps/BayunS3`:

- `SecureAWSS3` extends `AWSS3`
- `SecureAWSS3TransferUtility` extends `AWSS3TransferUtility`
- `SecureAWSS3TransferManager` extends `AWSS3TransferManager`

#### JavaScript

- `JavaScript/S3Wrapper/secureS3.js` wraps Amazon `S3`. The BayunS3 test app uses the copy under `TestApp/BayunS3/S3Wrapper/`.

## `TestApps` Sample Applications

Example applications that use the SDKs above.

#### `BayunS3`

Sample application in Android, iOS, and JavaScript that uses the S3 wrapper for secure storage on AWS S3. The app works the same way as one that calls the original AWS S3 SDK directly. The wrapper encrypts a file before upload and decrypts it after download, without the application handling encryption keys.

- Android `TestApps/BayunS3` already depends on `app/libs/Bayun.aar`, copied from `BayunCoreSDK/Bayun.aar`. Refresh it with `copy_bayun_aar_from_coresdk.sh`.
- iOS `TestApps/BayunS3` embeds `../../BayunCoreSDK/BayunSDK.xcframework`.
- JavaScript `TestApp/BayunS3` uses `lib/bayun.js`.
- JavaScript `TestApp/WebRTC-E2EE` uses `src/js/bayun.js` and `src/js/bayunAdmin/` (copied from `BayunCoreSDK`).

#### JavaScript Hello World

`JavaScript/Quick Start/Hello World` is a minimal session-API demo: `Bayun.initialize`, then `app.signIn`, `session.lockText` / `session.unlockText`, and `session.signOut`.

#### JavaScript WebRTC-E2EE

`JavaScript/TestApp/WebRTC-E2EE` is a WebRTC sample with Bayun SFrame E2EE and the Admin component. Set `YOUR_*` credentials in `build-config.js` (or env), then `npm install` and `npm start`, and open http://localhost:8081.

#### Python `hello_bayun`

`Python/TestApps/hello_bayun` installs the wheel from `../../BayunCoreSDK/wheels` via `./run.sh`. Copy `config_example.py` to `config_local.py` and fill the `YOUR_*` values before running `hello_bayun.py` on its own.

## Layout

```
Android/BayunCoreSDK/Bayun.aar
Android/TestApps/BayunS3          # app/libs/Bayun.aar

iOS/BayunCoreSDK/BayunSDK.xcframework
iOS/TestApps/BayunS3              # embeds ../../BayunCoreSDK/BayunSDK.xcframework

C++/macOS/                        # include, lib, test_sdk.cc
C++/Linux/                        # include, lib

JavaScript/BayunCoreSDK/lib/bayun.js
JavaScript/S3Wrapper/
JavaScript/Quick Start/Hello World
JavaScript/TestApp/BayunS3
JavaScript/TestApp/WebRTC-E2EE

Python/BayunCoreSDK/wheels
Python/TestApps/hello_bayun       # ./run.sh installs from BayunCoreSDK
```

## Auth entry points

- Android: `BayunSDK.register` / `BayunSDK.signIn`
- iOS: `registerWithSessionId:` / `signInWithOrgName:`
- C++: `BayunCore::registerMember` / `BayunCore::signIn`
- JavaScript: `Bayun.initialize`, then `app.register` / `app.signIn`
- Python: `sdk.register` / `sdk.sign_in`

## Bayun SDKs references to the Developer Guides

### `Android` - https://bayun.gitbook.io/bayuncoresdk-android/
### `C++` - https://bayun.gitbook.io/bayuncoresdk-cpp/
### `iOS` - https://bayun.gitbook.io/bayuncoresdk-ios/
### `JavaScript` - https://bayun.gitbook.io/bayuncoresdk-javascript-programming-guide/
### `Python` - https://bayun.gitbook.io/bayuncoresdk-python-programming-guide/
