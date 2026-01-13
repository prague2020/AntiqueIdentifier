# Metti Art Mobile App

A Capacitor wrapper for the Metti Art antique identifier web application.

## Overview

This mobile app wraps the live Metti Art website (mettiart.live) in a native iOS/Android app, providing:
- App Store presence
- Native camera access for photo capture
- Better mobile experience

## Requirements

### For iOS Development
- macOS computer
- Xcode 15+ (free from Mac App Store)
- Apple Developer Account ($99/year for App Store publishing)

### For Android Development
- Android Studio (free, works on Mac/Windows/Linux)
- Google Play Developer Account ($25 one-time for Play Store publishing)

## Setup Instructions

### 1. Download the mobile folder to your local machine

You can download the entire `/mobile` folder from Replit.

### 2. Install dependencies

```bash
cd mobile
npm install
```

### 3. Add iOS and Android platforms

```bash
npx cap add ios
npx cap add android
```

### 4. Sync the project

```bash
npx cap sync
```

## Testing

### iOS Simulator
```bash
npx cap open ios
```
This opens Xcode. Select a simulator and click the Play button.

### Android Emulator
```bash
npx cap open android
```
This opens Android Studio. Select an emulator and click Run.

### On Physical Devices
- **iOS**: Connect iPhone via USB, select it in Xcode, and run
- **Android**: Enable Developer Mode on phone, connect via USB, select in Android Studio

## Building for App Store

### iOS App Store
1. Open in Xcode: `npx cap open ios`
2. Set your Apple Developer Team in Signing & Capabilities
3. Archive: Product > Archive
4. Distribute to App Store Connect

### Google Play Store
1. Open in Android Studio: `npx cap open android`
2. Build > Generate Signed Bundle/APK
3. Upload to Google Play Console

## Configuration

Edit `capacitor.config.ts` to change:
- `appId`: Bundle identifier (e.g., com.mettigroup.mettiart)
- `appName`: Display name in app stores
- `server.url`: The live site URL (currently mettiart.live)

## Updating the App

When you update the web app at mettiart.live, the mobile app automatically shows the new version - no app update required!

## Camera Access

The app includes the Capacitor Camera plugin for native photo capture. The web app's existing camera functionality will work enhanced in the native wrapper.

## GitHub Actions (Cloud Build)

You can build iOS and Android apps automatically using GitHub Actions - no Mac required!

### Setup Steps

1. **Push to GitHub**: Push this `/mobile` folder to a GitHub repository
2. **Automatic Builds**: On every push to `main`, GitHub will:
   - Build an iOS simulator app (free)
   - Build an Android debug APK (free)
3. **Download Builds**: Go to Actions tab > select workflow > download artifacts

### For Signed Builds (App Store/Play Store)

You need to add secrets to your GitHub repo (Settings > Secrets > Actions):

**iOS Secrets:**
- `BUILD_CERTIFICATE_BASE64` - Your Apple distribution certificate (.p12 encoded as base64)
- `P12_PASSWORD` - Password for the certificate
- `PROVISIONING_PROFILE_BASE64` - Provisioning profile encoded as base64
- `KEYCHAIN_PASSWORD` - Any password (for temporary keychain)

**Android Secrets:**
- `ANDROID_KEYSTORE_BASE64` - Your keystore file encoded as base64
- `KEYSTORE_PASSWORD` - Keystore password
- `KEY_ALIAS` - Key alias name
- `KEY_PASSWORD` - Key password

### Running Signed Builds

1. Go to Actions tab in your GitHub repo
2. Select "Build iOS App" or "Build Android App"
3. Click "Run workflow" button
4. Download the signed IPA/APK/AAB from artifacts

## Codemagic CI/CD (Recommended)

Codemagic provides cloud-based iOS and Android builds without needing a Mac.

### Setup Steps for Codemagic

1. **Create Codemagic Account**: Go to https://codemagic.io and sign up (free tier available)

2. **Connect Repository**: 
   - Link your GitHub/GitLab/Bitbucket repository containing the `/mobile` folder
   - Or use the Codemagic CLI to upload directly

3. **Import codemagic.yaml**: The `codemagic.yaml` file is already configured with three workflows:
   - **iOS Simulator Build (Free)**: Builds a debug app for iOS Simulator testing
   - **iOS Build**: Builds a signed IPA for App Store/TestFlight
   - **Android Build**: Builds a signed AAB for Google Play

4. **Configure Code Signing** (for production builds):

   **For iOS App Store builds:**
   - Go to Codemagic > Settings > Code signing identities
   - Add your Apple Distribution certificate (.p12)
   - Add your provisioning profile
   - Set up App Store Connect API integration

   **For Android Play Store builds:**
   - Add your keystore file
   - Configure Google Play API credentials

5. **Run Build**:
   - Go to your app in Codemagic
   - Select the workflow (iOS Simulator, iOS, or Android)
   - Click "Start new build"

### Codemagic Workflow Details

| Workflow | Purpose | Signing Required | Output |
|----------|---------|------------------|--------|
| iOS Simulator Build | Testing | No | .app file |
| iOS Build | App Store | Yes | .ipa file |
| Android Build | Play Store | Yes | .aab file |

### App Entry Point

The app opens directly to the **Antique Identifier** page (`/identify`) after login. Users who aren't logged in will see the login/signup screen first, then be redirected to the identifier.

## Troubleshooting

### App shows blank screen
- Check that mettiart.live is accessible
- Verify the URL in capacitor.config.ts

### Camera not working
- Ensure camera permissions are granted
- Check Info.plist (iOS) or AndroidManifest.xml has camera permissions

### Build errors
- Run `npx cap sync` after any config changes
- Ensure Xcode/Android Studio are up to date

### Codemagic build fails
- Check that all required secrets are configured
- Verify code signing certificates are valid
- Review build logs for specific errors
