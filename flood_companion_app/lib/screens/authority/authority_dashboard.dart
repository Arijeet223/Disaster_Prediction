import 'package:flutter/material.dart';
import '../../theme/app_theme.dart';
import '../citizen/report_incident_dialog.dart'; // Access MockDatabase
import 'package:url_launcher/url_launcher.dart';

class AuthorityDashboard extends StatefulWidget {
  const AuthorityDashboard({super.key});

  @override
  State<AuthorityDashboard> createState() => _AuthorityDashboardState();
}

class _AuthorityDashboardState extends State<AuthorityDashboard> {
  Future<void> _openMapUrl(double lat, double lng) async {
    final url = Uri.parse('https://www.google.com/maps/search/?api=1&query=$lat,$lng');
    if (await canLaunchUrl(url)) {
      await launchUrl(url);
    }
  }

  @override
  Widget build(BuildContext context) {
    final reports = MockDatabase.reports; // Global mock state

    return Scaffold(
      appBar: AppBar(
        title: const Text('Authorities Dashboard'),
        leading: const Icon(Icons.shield, color: AppTheme.primaryColor),
      ),
      body: reports.isEmpty
          ? const Center(
              child: Text(
                'No incidents reported yet.',
                style: TextStyle(color: AppTheme.textMuted, fontSize: 16),
              ),
            )
          : SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: SingleChildScrollView(
                child: Padding(
                  padding: const EdgeInsets.all(16.0),
                  child: DataTable(
                    headingRowColor: MaterialStateProperty.all(const Color(0xFFF1F5F9)),
                    dataRowMaxHeight: 80,
                    columns: const [
                      DataColumn(label: Text('ID', style: TextStyle(fontWeight: FontWeight.bold))),
                      DataColumn(label: Text('Reporter', style: TextStyle(fontWeight: FontWeight.bold))),
                      DataColumn(label: Text('Description', style: TextStyle(fontWeight: FontWeight.bold))),
                      DataColumn(label: Text('Location', style: TextStyle(fontWeight: FontWeight.bold))),
                      DataColumn(label: Text('Action', style: TextStyle(fontWeight: FontWeight.bold))),
                    ],
                    rows: reports.map((report) {
                      return DataRow(
                        cells: [
                          DataCell(Text('#${report['id']}')),
                          DataCell(Text(report['name'])),
                          DataCell(
                            Container(
                              width: 200,
                              child: Text(
                                report['description'],
                                maxLines: 2,
                                overflow: TextOverflow.ellipsis,
                              ),
                            ),
                          ),
                          DataCell(Text(report['address'])),
                          DataCell(
                            ElevatedButton.icon(
                              onPressed: () => _openMapUrl(report['lat'], report['lng']),
                              icon: const Icon(Icons.map, size: 16),
                              label: const Text('View'),
                              style: ElevatedButton.styleFrom(
                                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                                textStyle: const TextStyle(fontSize: 12),
                              ),
                            ),
                          ),
                        ],
                      );
                    }).toList(),
                  ),
                ),
              ),
            ),
    );
  }
}
