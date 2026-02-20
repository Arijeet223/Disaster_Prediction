import 'package:flutter/material.dart';
import '../../main.dart'; // To access AppState
import '../../theme/app_theme.dart';
import 'package:flutter_animate/flutter_animate.dart';

class RoleScreen extends StatelessWidget {
  const RoleScreen({super.key});

  void _selectRole(BuildContext context, String role, String route) {
    AppState.userRole = role;
    Navigator.pushNamedAndRemoveUntil(context, route, (r) => false);
  }

  @override
  Widget build(BuildContext context) {
    final name = AppState.userName;

    return Scaffold(
      appBar: AppBar(
        title: const Text('Select Your Role'),
        backgroundColor: Colors.transparent,
      ),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(
                '👋 Hello, $name',
                textAlign: TextAlign.center,
                style: const TextStyle(fontSize: 18, color: AppTheme.textMuted),
              ).animate().fadeIn().slideY(begin: 0.2),
              
              const SizedBox(height: 8),
              
              const Text(
                'How are you using this app?',
                textAlign: TextAlign.center,
                style: TextStyle(fontSize: 26, fontWeight: FontWeight.w800),
              ).animate().fadeIn(delay: 200.ms).slideY(begin: 0.2),
              
              const SizedBox(height: 32),
              
              _RoleCard(
                icon: '🏠',
                title: 'Citizen',
                description: 'I need safety guidance, shelter, and rescue help.',
                onTap: () => _selectRole(context, 'Citizen', '/citizen_dashboard'),
              ).animate().fadeIn(delay: 400.ms).slideX(begin: 0.2),
              
              const SizedBox(height: 16),
              
              _RoleCard(
                icon: '🛡️',
                title: 'Authorities',
                description: 'NDRF, Police, or Government Official.',
                onTap: () => _selectRole(context, 'Authorities', '/authority_dashboard'),
              ).animate().fadeIn(delay: 600.ms).slideX(begin: 0.2),
              
              const SizedBox(height: 16),
              
              _RoleCard(
                icon: '🤝',
                title: 'NGO / Volunteer',
                description: 'I am providing relief and dispatching rescues.',
                onTap: () => _selectRole(context, 'NGO', '/ngo_dashboard'),
              ).animate().fadeIn(delay: 800.ms).slideX(begin: 0.2),
            ],
          ),
        ),
      ),
    );
  }
}

class _RoleCard extends StatelessWidget {
  final String icon;
  final String title;
  final String description;
  final VoidCallback onTap;

  const _RoleCard({
    required this.icon,
    required this.title,
    required this.description,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: AppTheme.borderColor),
          boxShadow: const [
            BoxShadow(color: Colors.black12, blurRadius: 10, offset: Offset(0, 4)),
          ],
        ),
        child: Row(
          children: [
            Text(icon, style: const TextStyle(fontSize: 40)),
            const SizedBox(width: 20),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    title,
                    style: const TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.w800,
                      color: AppTheme.textDark,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    description,
                    style: const TextStyle(
                      fontSize: 13,
                      color: AppTheme.textMuted,
                      height: 1.4,
                    ),
                  ),
                ],
              ),
            ),
            const Icon(Icons.arrow_forward_ios, color: AppTheme.primaryColor),
          ],
        ),
      ),
    );
  }
}
