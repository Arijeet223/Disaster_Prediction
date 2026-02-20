# 📱 FloodGuard AI - Flutter App Guide

You have chosen the Flutter WebView Wrapper path! Because Flutter is not yet installed on your system, I have prepared the exact code you need in this folder.

When you are ready, follow these exact steps:

### Step 1: Install prerequisites
1. Install **Flutter SDK** from [flutter.dev](https://docs.flutter.dev/get-started/install/windows)
2. Install **Android Studio** (for the Android emulator and SDK)
3. Ensure the `flutter` command works in your terminal/Command Prompt.

### Step 2: Create the Flutter App
Open a terminal in your main `hack` folder and run:
```bash
flutter create my_flood_app
cd my_flood_app
flutter pub add webview_flutter
```

### Step 3: Copy the prepared code
1. Copy the `main.dart` file from THIS folder (`flutter_app_source/lib/main.dart`)
2. Paste it into your newly created project at `my_flood_app/lib/main.dart` (Replace the default file).

### Step 4: Add Android Internet Permission
Since the app will connect to your local server, it needs internet access.
Open `my_flood_app/android/app/src/main/AndroidManifest.xml` and add this line inside the `<manifest>` tag:
`<uses-permission android:name="android.permission.INTERNET" />`

Note: To access a raw IP address via HTTP (not HTTPS), you also need to allow cleartext traffic. Add `android:usesCleartextTraffic="true"` to the `<application>` tag in that same `AndroidManifest.xml` file.

### Step 5: Start your Local Server
Ensure your local server is running in the main folder:
```bash
npx serve . -l 5500
```
*Note: If testing on a physical phone, find your Wi-Fi IPv4 address (e.g., `192.168.1.5`) and change the IP in `main.dart`!*

### Step 6: Run the App!
With an Android Emulator running or your Phone plugged in (USB Debugging ON), run:
```bash
flutter run
```
