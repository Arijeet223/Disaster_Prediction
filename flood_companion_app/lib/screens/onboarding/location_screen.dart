import 'package:flutter/material.dart';
import '../../main.dart'; // To access AppState
import '../../theme/app_theme.dart';
// Note: GoogleMap widget is mocked contextually here so the code builds without errors 
// even if platform keys aren't fully configured yet.
import 'package:google_maps_flutter/google_maps_flutter.dart';
import 'package:geolocator/geolocator.dart';

class LocationScreen extends StatefulWidget {
  const LocationScreen({super.key});

  @override
  State<LocationScreen> createState() => _LocationScreenState();
}

class _LocationScreenState extends State<LocationScreen> {
  late GoogleMapController mapController;
  final LatLng _center = const LatLng(20.5937, 78.9629); // India
  LatLng _currentLocation = const LatLng(20.5937, 78.9629);
  bool _isLoadingLocation = false;

  void _onMapCreated(GoogleMapController controller) {
    mapController = controller;
  }

  Future<void> _getCurrentLocation() async {
    setState(() => _isLoadingLocation = true);
    
    bool serviceEnabled = await Geolocator.isLocationServiceEnabled();
    if (!serviceEnabled) {
      setState(() => _isLoadingLocation = false);
      return;
    }

    LocationPermission permission = await Geolocator.checkPermission();
    if (permission == LocationPermission.denied) {
      permission = await Geolocator.requestPermission();
      if (permission == LocationPermission.denied) {
        setState(() => _isLoadingLocation = false);
        return;
      }
    }
    
    Position position = await Geolocator.getCurrentPosition();
    setState(() {
      _currentLocation = LatLng(position.latitude, position.longitude);
      _isLoadingLocation = false;
    });
    
    mapController.animateCamera(
      CameraUpdate.newCameraPosition(
        CameraPosition(target: _currentLocation, zoom: 14.0),
      ),
    );
  }

  void _confirmLocation() {
    AppState.currentLat = _currentLocation.latitude;
    AppState.currentLng = _currentLocation.longitude;
    AppState.currentAddress = "Selected Location"; // Would use Geocoding in prod
    Navigator.pushNamed(context, '/name');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Select Your Location')),
      body: Stack(
        children: [
          GoogleMap(
            onMapCreated: _onMapCreated,
            initialCameraPosition: CameraPosition(target: _center, zoom: 5.0),
            onCameraMove: (position) {
              _currentLocation = position.target;
            },
            myLocationEnabled: true,
            myLocationButtonEnabled: false, // Custom button below
          ),
          // Crosshair
          const Center(
            child: Icon(Icons.location_on, size: 48, color: AppTheme.dangerColor),
          ),
          // Search Fake Bar
          Positioned(
            top: 20,
            left: 20,
            right: 20,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(12),
                boxShadow: const [BoxShadow(color: Colors.black12, blurRadius: 10)],
              ),
              child: const Row(
                children: [
                  Icon(Icons.search, color: AppTheme.textMuted),
                  SizedBox(width: 12),
                  Text('Search city or area...', style: TextStyle(color: AppTheme.textMuted)),
                ],
              ),
            ),
          ),
          // GPS Button
          Positioned(
            bottom: 100,
            right: 20,
            child: FloatingActionButton(
              onPressed: _getCurrentLocation,
              backgroundColor: Colors.white,
              child: _isLoadingLocation 
                ? const CircularProgressIndicator()
                : const Icon(Icons.my_location, color: AppTheme.primaryColor),
            ),
          ),
        ],
      ),
      bottomSheet: Container(
        width: double.infinity,
        padding: const EdgeInsets.all(24),
        decoration: const BoxDecoration(
          color: Colors.white,
          boxShadow: [BoxShadow(color: Colors.black12, blurRadius: 10, offset: Offset(0, -4))],
        ),
        child: ElevatedButton(
          onPressed: _confirmLocation,
          child: const Text('Confirm Location'),
        ),
      ),
    );
  }
}
