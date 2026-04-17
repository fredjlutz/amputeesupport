# Native Project Setup

The `android/` and `ios/` native project folders must be generated before building.
This only needs to be done once.

---

## Prerequisites

| Tool | Version | Install |
|---|---|---|
| Node.js | 18+ | `brew install node` |
| Watchman | latest | `brew install watchman` |
| Android Studio | latest | https://developer.android.com/studio |
| Xcode | 15+ | App Store |
| CocoaPods | latest | `sudo gem install cocoapods` |
| JDK | 17 | `brew install --cask zulu@17` |

---

## Step 1 — Generate native project folders

Run this in a **temporary directory** (not inside this repo):

```bash
cd /tmp
npx react-native@0.75.4 init navu --skip-install --skip-git-init
```

Then copy the generated native folders into this repo:

```bash
cp -R /tmp/navu/android /path/to/this/repo/
cp -R /tmp/navu/ios     /path/to/this/repo/
```

---

## Step 2 — Replace auto-generated manifests

The generated AndroidManifest.xml and Info.plist are stubs.
Replace them with the project versions that include all required permissions:

```bash
# These files are already in the repo — nothing to do.
# android/app/src/main/AndroidManifest.xml  ✓
# android/app/src/main/res/values/strings.xml  ✓
# ios/navu/Info.plist  ✓
```

---

## Step 3 — Install dependencies

```bash
# JS dependencies
npm install

# iOS native dependencies
cd ios && pod install && cd ..
```

---

## Step 4 — Run the app

```bash
# Android (emulator or physical device via USB)
npx react-native run-android

# iOS (simulator or physical device)
npx react-native run-ios

# Metro bundler (in a separate terminal)
npx react-native start
```

---

## Android release build (Google Play internal track)

```bash
# 1. Generate a keystore (once only — store it securely, never commit it)
keytool -genkeypair -v \
  -storetype PKCS12 \
  -keystore navu-release.keystore \
  -alias navu \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000

# 2. Add signing config to android/app/build.gradle
#    See: https://reactnative.dev/docs/signed-apk-android

# 3. Build the release AAB
cd android
./gradlew bundleRelease

# Output: android/app/build/outputs/bundle/release/app-release.aab
# Upload this to Google Play Console → Internal testing
```

---

## iOS release build (TestFlight)

1. Open `ios/navu.xcworkspace` in Xcode
2. Set the Team and Bundle Identifier under Signing & Capabilities
3. Product → Archive
4. Distribute App → App Store Connect → Upload
5. Add internal testers in App Store Connect → TestFlight

Requires an Apple Developer account ($99/year).

---

## Required permissions (already in manifests)

| Permission | Why |
|---|---|
| `CAMERA` | Mirror therapy — front camera as mirror surface |
| `NSCameraUsageDescription` | Same — iOS requires a human-readable reason |
| `FOREGROUND_SERVICE_MEDIA_PLAYBACK` | Audio narration plays in background |
| `POST_NOTIFICATIONS` | Exercise and skin check reminders (Android 13+) |
| `CALL_PHONE` | One-tap dialling to SADAG crisis line |
| `RECEIVE_BOOT_COMPLETED` | Reschedule notifications after device restart |
| `UIBackgroundModes: audio` | Audio narration continues when screen locks |

---

## Target device specs

Test on the lowest-spec device the app will realistically run on:

- **Android:** 2GB RAM, Android 10 (API 29), 5–6 inch screen
- **iOS:** iPhone 8 or SE (2nd gen), iOS 15

Do not sign off on a feature tested only on developer hardware.
