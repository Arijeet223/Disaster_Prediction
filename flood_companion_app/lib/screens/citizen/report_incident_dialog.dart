import 'package:flutter/material.dart';
import '../../main.dart'; // To access AppState
import '../../theme/app_theme.dart';

// Very basic global mock database for the hackathon
class MockDatabase {
  static final List<Map<String, dynamic>> reports = [];
}

class ReportIncidentDialog extends StatefulWidget {
  const ReportIncidentDialog({super.key});

  @override
  State<ReportIncidentDialog> createState() => _ReportIncidentDialogState();
}

class _ReportIncidentDialogState extends State<ReportIncidentDialog> {
  late TextEditingController _nameController;
  final TextEditingController _descController = TextEditingController();

  @override
  void initState() {
    super.initState();
    // Auto-fill from selected Onboarding flow state
    _nameController = TextEditingController(text: AppState.userName);
  }

  void _submitReport() {
    if (_descController.text.trim().isEmpty) return;

    // Save to static list
    MockDatabase.reports.add({
      'id': MockDatabase.reports.length + 1,
      'name': _nameController.text.trim(),
      'description': _descController.text.trim(),
      'lat': AppState.currentLat,
      'lng': AppState.currentLng,
      'address': AppState.currentAddress,
    });

    Navigator.pop(context); // Close dialog
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('Report submitted successfully to Authorities.'),
        backgroundColor: Colors.green,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Dialog(
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
      child: Padding(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const Row(
              children: [
                Icon(Icons.assignment_late, color: AppTheme.primaryColor),
                SizedBox(width: 8),
                Text(
                  'Report Incident',
                  style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
                ),
              ],
            ),
            const SizedBox(height: 8),
            const Text(
              'Alert NDRF and nearby NGOs about your situation.',
              style: TextStyle(color: AppTheme.textMuted, fontSize: 13),
            ),
            const SizedBox(height: 24),
            
            const Text('Your Name', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 12)),
            const SizedBox(height: 4),
            TextField(
              controller: _nameController,
              decoration: const InputDecoration(hintText: 'Name'),
            ),
            
            const SizedBox(height: 16),
            
            const Text('Location', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 12)),
            const SizedBox(height: 4),
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: const Color(0xFFF8FAFC),
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: AppTheme.borderColor),
              ),
              child: Row(
                children: [
                  const Icon(Icons.my_location, size: 16, color: AppTheme.primaryColor),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(
                      AppState.currentAddress,
                      style: const TextStyle(color: AppTheme.textDark),
                    ),
                  ),
                ],
              ),
            ),

            const SizedBox(height: 16),

            const Text('Situation Description', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 12)),
            const SizedBox(height: 4),
            TextField(
              controller: _descController,
              maxLines: 3,
              decoration: const InputDecoration(
                hintText: 'E.g. Water is entering the ground floor, stranded on roof...',
              ),
            ),

            const SizedBox(height: 24),

            Row(
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                TextButton(
                  onPressed: () => Navigator.pop(context),
                  child: const Text('Cancel', style: TextStyle(color: AppTheme.textMuted)),
                ),
                const SizedBox(width: 8),
                ElevatedButton(
                  onPressed: _submitReport,
                  child: const Text('Submit Report'),
                ),
              ],
            )
          ],
        ),
      ),
    );
  }
}
