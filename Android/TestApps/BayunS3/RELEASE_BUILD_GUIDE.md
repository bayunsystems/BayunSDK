# Android S3 App - Release Build Guide

## Prerequisites

1. **Java KeyStore (JKS) file** - Required for signing the release build
2. **Keystore credentials** - Store password, key alias, and key password

## Step 1: Create or Use Existing Keystore

If you don't have a keystore yet, create one:

```bash
cd /Users/varun/Desktop/BayunSDK/Android/TestApps/BayunS3
mkdir -p app/keystore
keytool -genkey -v -keystore app/keystore/bayuns3-release.jks \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -alias bayuns3
```

**IMPORTANT:** 
- Save the keystore file and passwords securely
- You'll need this keystore for all future updates
- If you lose it, you cannot update your app on Google Play

## Step 2: Configure Signing Properties

1. Copy the example file:
   ```bash
   cp app/keystore.properties.example app/keystore.properties
   ```

2. Edit `app/keystore.properties` and fill in your actual values:
   ```properties
   storeFile=../keystore/bayuns3-release.jks
   storePassword=YOUR_ACTUAL_KEYSTORE_PASSWORD
   keyAlias=bayuns3
   keyPassword=YOUR_ACTUAL_KEY_PASSWORD
   ```

3. **Add to .gitignore** (already done):
   ```
   app/keystore.properties
   app/keystore/*.jks
   ```

## Step 3: Update Version (if needed)

Edit `app/build.gradle`:
- `versionCode`: Increment for each release (must be higher than previous)
- `versionName`: User-visible version (e.g., "1.0", "1.1", "2.0")

## Step 4: Build Release Bundle (AAB) - Recommended for Google Play

```bash
cd /Users/varun/Desktop/BayunSDK/Android/TestApps/BayunS3
./gradlew bundleRelease
```

Output: `app/build/outputs/bundle/release/app-release.aab`

## Step 5: Build Release APK (Alternative)

```bash
./gradlew assembleRelease
```

Output: `app/build/outputs/apk/release/app-release.apk`

**Note:** With ABI splits enabled, you'll get multiple APKs:
- `app-armeabi-v7a-release.apk`
- `app-x86-release.apk`
- `app-universal-release.apk` (includes all ABIs)

For Google Play, use the AAB format instead (recommended).

## Step 6: Upload to Google Play Console

1. Go to [Google Play Console](https://play.google.com/console)
2. Select your app (or create new app with package name: `com.bayun.bayuns3`)
3. Go to "Production" (or "Internal testing" / "Closed testing")
4. Click "Create new release"
5. Upload the AAB file (or APK)
6. Fill in release notes
7. Review and publish

## Verification

Before uploading, verify the build is signed:

```bash
# For AAB
bundletool build-apks --bundle=app/build/outputs/bundle/release/app-release.aab \
    --output=app-release.apks --mode=universal

# For APK
jarsigner -verify -verbose -certs app/build/outputs/apk/release/app-release.apk
```

## Troubleshooting

- **"Keystore file not found"**: Check path in `keystore.properties`
- **"Wrong password"**: Verify passwords in `keystore.properties`
- **"Signing config not found"**: Ensure `keystore.properties` exists and is valid
- **"targetSdkVersion too low"**: Google Play requires at least API 33 (updated to 34)

## Notes

- Google Play prefers AAB format (smaller downloads, optimized delivery)
- APK is still supported but AAB is recommended
- Keep your keystore file and passwords secure and backed up
- Current configuration: `targetSdkVersion 34` (meets Google Play requirements)
