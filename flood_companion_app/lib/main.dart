import 'package:flutter/material.dart';

import 'theme/app_theme.dart';
import 'screens/onboarding/location_screen.dart';
import 'screens/onboarding/name_screen.dart';
import 'screens/onboarding/role_screen.dart';
import 'screens/citizen/citizen_dashboard.dart';
import 'screens/authority/authority_dashboard.dart';
import 'screens/ngo/ngo_dashboard.dart';

// Global mock state for hackathon prototype
class AppState {
  static String userName = 'User';
  static String userRole = 'Citizen';
  static double currentLat = 20.5937; // Center of India
  static double currentLng = 78.9629;
  static String currentAddress = 'Select Location';
}

void main() {
  runApp(const FloodCompanionApp());
}

class FloodCompanionApp extends StatelessWidget {
  const FloodCompanionApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Flood Companion AI',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      initialRoute: '/',
      routes: {
        '/': (context) => const LocationScreen(),
        '/name': (context) => const NameScreen(),
        '/role': (context) => const RoleScreen(),
        '/citizen_dashboard': (context) => const CitizenDashboard(),
        '/authority_dashboard': (context) => const AuthorityDashboard(),
        '/ngo_dashboard': (context) => const NgoDashboard(),
      },
    );
  }
}
