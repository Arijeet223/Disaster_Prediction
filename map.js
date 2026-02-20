// map.js — Google Maps Integration for Location Picking & Nearby Help

// ── India Bounds Restriction ────────────────────────────────────────────────
const INDIA_BOUNDS = {
  north: 37.5,
  south: 6.0,
  east: 98.0,
  west: 68.0,
};

let pickerMap = null;
let helpMap = null;
let currentHelpMarkers = [];

// ── SCREEN 2: Location Picker ───────────────────────────────────────────────
export function initLocationPicker(containerId) {
  if (pickerMap) return; // Already initialized

  const mapElement = document.getElementById(containerId);
  if (!mapElement) return;

  // Default to Center of India
  const initialPos = { lat: 20.5937, lng: 78.9629 };

  pickerMap = new google.maps.Map(mapElement, {
    center: initialPos,
    zoom: 5,
    restriction: {
      latLngBounds: INDIA_BOUNDS,
      strictBounds: true,
    },
    disableDefaultUI: true, // Clean mobile look
    zoomControl: true,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: false,
  });

  const addressDisplay = document.getElementById('selected-address-display');
  const btnConfirm = document.getElementById('btn-confirm-location');
  const geocoder = new google.maps.Geocoder();

  // ── Map Drag Event (Center crosshair selection) ──
  pickerMap.addListener('dragend', () => {
    const center = pickerMap.getCenter();
    updateLocationState(center.lat(), center.lng(), geocoder, addressDisplay, btnConfirm);
  });

  // ── GPS Button ──
  window.__triggerGPS__ = () => {
    addressDisplay.textContent = "📍 Locating you...";
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const latLng = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          // Check if inside India
          if (isInsideIndia(latLng)) {
            pickerMap.setZoom(14);
            pickerMap.panTo(latLng);
            updateLocationState(latLng.lat, latLng.lng, geocoder, addressDisplay, btnConfirm);
          } else {
            addressDisplay.textContent = '❌ Outside supported region (India only).';
          }
        },
        () => {
          addressDisplay.textContent = '❌ GPS failed or denied.';
        }
      );
    }
  };

  // ── Search Autocomplete ──
  initAutocomplete(pickerMap, geocoder, addressDisplay, btnConfirm);
}

// ── Location Helpers ────────────────────────────────────────────────────────
function updateLocationState(lat, lng, geocoder, displayEl, confirmBtn) {
  window.AppState.lat = lat;
  window.AppState.lng = lng;

  confirmBtn.disabled = true;
  displayEl.textContent = 'Fetching address...';

  geocoder.geocode({ location: { lat, lng } }, (results, status) => {
    if (status === 'OK' && results[0]) {
      // Pick a short formatting (e.g. "Bandra West, Mumbai")
      let shortAddress = results[0].formatted_address.split(',').slice(0, 2).join(', ');
      window.AppState.address = shortAddress;
      displayEl.textContent = '📍 ' + shortAddress;
      confirmBtn.disabled = false;
    } else {
      displayEl.textContent = '📍 Unknown area';
      window.AppState.address = 'Selected Location';
      confirmBtn.disabled = false;
    }
  });
}

function isInsideIndia(pos) {
  return pos.lat >= INDIA_BOUNDS.south && pos.lat <= INDIA_BOUNDS.north &&
    pos.lng >= INDIA_BOUNDS.west && pos.lng <= INDIA_BOUNDS.east;
}

function initAutocomplete(map, geocoder, displayEl, confirmBtn) {
  const input = document.getElementById('places-search-input');
  const autocomplete = new google.maps.places.Autocomplete(input, {
    componentRestrictions: { country: 'in' }, // Restrict to India
    fields: ['geometry', 'name'],
  });

  autocomplete.addListener('place_changed', () => {
    const place = autocomplete.getPlace();
    if (!place.geometry || !place.geometry.location) return;

    map.setZoom(14);
    map.panTo(place.geometry.location);
    updateLocationState(place.geometry.location.lat(), place.geometry.location.lng(), geocoder, displayEl, confirmBtn);
    input.value = ''; // clear input to show map
    input.blur();
  });
}


// ── SCREEN 6: Nearby Help (Places API) ──────────────────────────────────────
export function initNearbyHelp(containerId, lat, lng) {
  const mapElement = document.getElementById(containerId);
  if (!mapElement) return;

  const userPos = { lat, lng };

  if (!helpMap) {
    helpMap = new google.maps.Map(mapElement, {
      center: userPos,
      zoom: 13,
      disableDefaultUI: true,
      zoomControl: true,
      gestureHandling: 'greedy', // Better for mobile scrolling over map
    });
  } else {
    helpMap.setCenter(userPos);
  }

  // Clear old markers
  currentHelpMarkers.forEach(m => m.setMap(null));
  currentHelpMarkers = [];

  // Add User Pin
  currentHelpMarkers.push(new google.maps.Marker({
    position: userPos,
    map: helpMap,
    title: "You are here",
    icon: {
      path: google.maps.SymbolPath.CIRCLE,
      scale: 8,
      fillColor: "#3a86ff",
      fillOpacity: 1,
      strokeWeight: 2,
      strokeColor: "#ffffff"
    }
  }));

  findNearbyEmergencyPlaces(userPos);
}

function findNearbyEmergencyPlaces(location) {
  const service = new google.maps.places.PlacesService(helpMap);
  const listContainer = document.getElementById('help-places-list');
  listContainer.innerHTML = '<div class="loading-places">Searching...</div>';

  // Search for hospitals AND police (Shelters aren't explicitly a standard Type, but hospitals/police cover emergencies)
  const request = {
    location: location,
    radius: '5000', // 5km
    type: ['hospital']
  };

  service.nearbySearch(request, (results, status) => {
    if (status === google.maps.places.PlacesServiceStatus.OK && results) {

      listContainer.innerHTML = '';
      // Only show top 10
      const topResults = results.slice(0, 10);

      topResults.forEach(place => {
        // Drop map marker
        currentHelpMarkers.push(new google.maps.Marker({
          position: place.geometry.location,
          map: helpMap,
          title: place.name,
          icon: 'https://maps.google.com/mapfiles/ms/icons/red-dot.png'
        }));

        // Add to list UI
        const div = document.createElement('div');
        div.className = 'place-item';
        div.innerHTML = `
                    <div class="place-info">
                        <h4>${place.name}</h4>
                        <p>🏥 Hospital/Emergency Center</p>
                    </div>
                    <button class="btn-nav" onclick="window.open('https://www.google.com/maps/dir/?api=1&destination=${place.geometry.location.lat()},${place.geometry.location.lng()}')">
                        Navigate
                    </button>
                `;
        listContainer.appendChild(div);
      });

    } else {
      listContainer.innerHTML = '<div class="loading-places">No emergency centers found nearby.</div>';
    }
  });
}
