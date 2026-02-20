import 'package:flutter/material.dart';
import '../../main.dart';
import '../../theme/app_theme.dart';
import '../citizen/report_incident_dialog.dart';
import 'package:url_launcher/url_launcher.dart';
import 'dart:math';

class NgoDashboard extends StatelessWidget {
  const NgoDashboard({super.key});

  Future<void> _openMapUrl(double lat, double lng) async {
    final url = Uri.parse('https://www.google.com/maps/search/?api=1&query=$lat,$lng');
    if (await canLaunchUrl(url)) {
      await launchUrl(url);
    }
  }

  // Pre-calculate distance for sorting
  double _calculateDistance(double lat1, double lon1, double lat2, double lon2) {
    var p = 0.017453292519943295;
    var a = 0.5 - cos((lat2 - lat1) * p)/2 + 
          cos(lat1 * p) * cos(lat2 * p) * 
          (1 - cos((lon2 - lon1) * p))/2;
    return 12742 * asin(sqrt(a)); // 2 * R; R = 6371 km
  }

  @override
  Widget build(BuildContext context) {
    // Sort reports by closest distance to NGO's selected location
    List<Map<String, dynamic>> sortedReports = List.from(MockDatabase.reports);
    sortedReports.sort((a, b) {
      double distA = _calculateDistance(AppState.currentLat, AppState.currentLng, a['lat'], a['lng']);
      double distB = _calculateDistance(AppState.currentLat, AppState.currentLng, b['lat'], b['lng']);
      return distA.compareTo(distB);
    });

    return Scaffold(
      backgroundColor: const Color(0xFFF1F5F9), // slightly darker background for card contrast
      appBar: AppBar(
        title: const Text('Nearby Incidents'),
        leading: const Icon(Icons.handshake, color: AppTheme.primaryColor),
      ),
      body: sortedReports.isEmpty
          ? const Center(
              child: Text(
                'No nearby incidents reported.',
                style: TextStyle(color: AppTheme.textMuted, fontSize: 16),
              ),
            )
          : ListView.builder(
              padding: const EdgeInsets.all(16),
              itemCount: sortedReports.length,
              itemBuilder: (context, index) {
                final report = sortedReports[index];
                double distance = _calculateDistance(
                  AppState.currentLat, AppState.currentLng, 
                  report['lat'], report['lng']
                );
                
                return Card(
                  elevation: 0,
                  margin: const EdgeInsets.only(bottom: 16),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(16),
                    side: const BorderSide(color: AppTheme.borderColor),
                  ),
                  child: Padding(
                    padding: const EdgeInsets.all(16.0),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(
                              'Report #${report['id']} • ${report['name']}',
                              style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
                            ),
                            Container(
                              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                              decoration: BoxDecoration(
                                color: AppTheme.dangerLight,
                                borderRadius: BorderRadius.circular(8),
                              ),
                              child: Text(
                                '${distance.toStringAsFixed(1)} km away',
                                style: const TextStyle(
                                  color: AppTheme.dangerColor, 
                                  fontWeight: FontWeight.bold,
                                  fontSize: 12,
                                ),
                              ),
                            )
                          ],
                        ),
                        const SizedBox(height: 12),
                        Text(
                          report['description'],
                          style: const TextStyle(color: AppTheme.textDark, height: 1.4),
                        ),
                        const SizedBox(height: 16),
                        Row(
                          children: [
                            const Icon(Icons.location_on, size: 16, color: AppTheme.textMuted),
                            const SizedBox(width: 4),
                            Expanded(
                              child: Text(
                                report['address'],
                                style: const TextStyle(color: AppTheme.textMuted, fontSize: 13),
                              ),
                            ),
                            TextButton.icon(
                              onPressed: () => _openMapUrl(report['lat'], report['lng']),
                              icon: const Icon(Icons.directions, size: 18),
                              label: const Text('Navigate'),
                            )
                          ],
                        )
                      ],
                    ),
                  ),
                );
              },
            ),
    );
  }
}
