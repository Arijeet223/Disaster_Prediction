import 'package:flutter/material.dart';
import '../../main.dart'; // To access AppState
import '../../theme/app_theme.dart';

class NameScreen extends StatefulWidget {
  const NameScreen({super.key});

  @override
  State<NameScreen> createState() => _NameScreenState();
}

class _NameScreenState extends State<NameScreen> {
  final TextEditingController _nameController = TextEditingController();
  bool _isButtonEnabled = false;

  void _onNameChanged(String text) {
    setState(() {
      _isButtonEnabled = text.trim().length >= 2;
    });
  }

  void _confirmName() {
    AppState.userName = _nameController.text.trim();
    Navigator.pushNamed(context, '/role');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Who are you?'),
        backgroundColor: Colors.transparent,
      ),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 32.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const Center(
                child: Text(
                  '👤',
                  style: TextStyle(fontSize: 64),
                ),
              ),
              const SizedBox(height: 24),
              const Text(
                'What is your name?',
                textAlign: TextAlign.center,
                style: TextStyle(fontSize: 28, fontWeight: FontWeight.w800),
              ),
              const SizedBox(height: 8),
              const Text(
                'So I can address you properly during an emergency.',
                textAlign: TextAlign.center,
                style: TextStyle(fontSize: 15, color: AppTheme.textMuted),
              ),
              const SizedBox(height: 48),
              TextField(
                controller: _nameController,
                onChanged: _onNameChanged,
                textAlign: TextAlign.center,
                style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w600),
                decoration: InputDecoration(
                  hintText: 'Enter your full name',
                  filled: true,
                  fillColor: Colors.white,
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(16),
                    borderSide: BorderSide.none,
                  ),
                ),
              ),
              const Spacer(),
              ElevatedButton(
                onPressed: _isButtonEnabled ? _confirmName : null,
                style: ElevatedButton.styleFrom(
                  backgroundColor: _isButtonEnabled 
                      ? AppTheme.primaryColor 
                      : AppTheme.borderColor,
                ),
                child: const Text('Continue'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
