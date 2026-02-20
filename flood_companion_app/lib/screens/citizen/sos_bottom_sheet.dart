import 'package:flutter/material.dart';
import '../../theme/app_theme.dart';
import 'package:url_launcher/url_launcher.dart';
import 'report_incident_dialog.dart';

class SosBottomSheet extends StatelessWidget {
  const SosBottomSheet({super.key});

  Future<void> _makePhoneCall(String phoneNumber) async {
    final Uri launchUri = Uri(
      scheme: 'tel',
      path: phoneNumber,
    );
    if (await canLaunchUrl(launchUri)) {
      await launchUrl(launchUri);
    } else {
      debugPrint('Could not launch $phoneNumber');
    }
  }

  void _openReportDialog(BuildContext context) {
    Navigator.pop(context); // Close the bottom sheet
    showDialog(
      context: context,
      builder: (context) => const ReportIncidentDialog(),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      padding: const EdgeInsets.fromLTRB(24, 12, 24, 32),
      child: SafeArea(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Grabber handle
            Center(
              child: Container(
                width: 40,
                height: 4,
                decoration: BoxDecoration(
                  color: Colors.grey[300],
                  borderRadius: BorderRadius.circular(2),
                ),
              ),
            ),
            const SizedBox(height: 24),
            
            const Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Text('🚨', style: TextStyle(fontSize: 24)),
                SizedBox(width: 8),
                Text(
                  'EMERGENCY SOS',
                  style: TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.w800,
                    color: AppTheme.dangerColor,
                  ),
                ),
                SizedBox(width: 8),
                Text('🚨', style: TextStyle(fontSize: 24)),
              ],
            ),
            const SizedBox(height: 8),
            const Text(
              'Tap a number below to dial immediately.',
              textAlign: TextAlign.center,
              style: TextStyle(color: AppTheme.textMuted),
            ),
            const SizedBox(height: 32),

            _SosDialButton(
              title: '🚒 NDRF (Flood Rescue)',
              number: '1078',
              onTap: () => _makePhoneCall('1078'),
            ),
            const SizedBox(height: 12),
            _SosDialButton(
              title: '🚑 Ambulance',
              number: '108',
              onTap: () => _makePhoneCall('108'),
            ),
            const SizedBox(height: 12),
            _SosDialButton(
              title: '🆘 National Emergency',
              number: '112',
              isRed: true,
              onTap: () => _makePhoneCall('112'),
            ),
            
            const Padding(
              padding: EdgeInsets.symmetric(vertical: 24.0),
              child: Divider(),
            ),

            ElevatedButton.icon(
              onPressed: () => _openReportDialog(context),
              icon: const Icon(Icons.assignment_late),
              label: const Text('📝 Report Incident'),
              style: ElevatedButton.styleFrom(
                backgroundColor: AppTheme.primaryColor,
              ),
            ),
            
            const SizedBox(height: 16),
            TextButton(
              onPressed: () => Navigator.pop(context),
              child: const Text('Cancel', style: TextStyle(color: AppTheme.textMuted)),
            ),
          ],
        ),
      ),
    );
  }
}

class _SosDialButton extends StatelessWidget {
  final String title;
  final String number;
  final bool isRed;
  final VoidCallback onTap;

  const _SosDialButton({
    required this.title,
    required this.number,
    this.isRed = false,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: isRed ? AppTheme.dangerLight : const Color(0xFFF1F5F9),
          border: Border.all(color: isRed ? Colors.red.shade200 : AppTheme.borderColor),
          borderRadius: BorderRadius.circular(12),
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              title,
              style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w700,
                color: isRed ? Colors.red.shade900 : AppTheme.textDark,
              ),
            ),
            Text(
              number,
              style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w800,
                color: isRed ? AppTheme.dangerColor : AppTheme.primaryColor,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
