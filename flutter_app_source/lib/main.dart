import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';
// Note: If you get an error here, ensure you ran:
// flutter pub add webview_flutter

void main() {
  runApp(const FloodGuardApp());
}

class FloodGuardApp extends StatelessWidget {
  const FloodGuardApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'FloodGuard AI',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF3a86ff),
          brightness: Brightness.dark,
        ),
        useMaterial3: true,
      ),
      home: const DashboardView(),
    );
  }
}

class DashboardView extends StatefulWidget {
  const DashboardView({super.key});

  @override
  State<DashboardView> createState() => _DashboardViewState();
}

class _DashboardViewState extends State<DashboardView> {
  late final WebViewController controller;

  // IMPORTANT: 
  // Change this to your computer's local Wi-Fi IPv4 Address!
  // Example: 'http://192.168.1.15:5500'
  // (You can find your IP by opening CMD and typing 'ipconfig')
  final String localServerUrl = 'http://10.0.2.2:5500'; // 10.0.2.2 works for Android Emulator only

  @override
  void initState() {
    super.initState();
    controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(const Color(0xFF0F172A))
      ..loadRequest(Uri.parse(localServerUrl));
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0F172A),
      body: SafeArea(
        child: WebViewWidget(controller: controller),
      ),
    );
  }
}
