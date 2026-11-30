# Android

## SDK (for your own app)

`BayunCoreSDK/Bayun.aar` — copy into your app `libs/` and depend on it from Gradle
(`implementation(files("libs/Bayun.aar"))` plus `androidx.security:security-crypto`).

## Test app (SDK already wired)

`TestApps/BayunS3` ships with `app/libs/Bayun.aar` copied from `BayunCoreSDK/` (same binary).
Fill Bayun + AWS/Cognito `YOUR_*` placeholders, then open/run in Android Studio.

To refresh the AAR after replacing `BayunCoreSDK/Bayun.aar`:

```bash
cp Android/BayunCoreSDK/Bayun.aar Android/TestApps/BayunS3/app/libs/Bayun.aar
# or: Android/TestApps/BayunS3/copy_bayun_aar_from_coresdk.sh
```
