// app.js — Flood Companion AI (Mobile SPA Controller)

// ── Global App State ────────────────────────────────────────────────────────
window.AppState = {
    lat: 20.5937, // Default: India center
    lng: 78.9629,
    address: 'Fetching location...',
    name: '',
    role: '',
};

// ── Google Maps API Constants ───────────────────────────────────────────────
const GOOGLE_MAPS_KEY = 'AIzaSyCMK2OL0jkWWOVXo5As1MGsrZle8kuqMng';
let isGoogleMapsLoaded = false;

// ── Bootstrap ───────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    // 1. Show Splash, trigger Maps load
    showScreen('screen-splash');
    loadGoogleMapsAPI();

    // 2. Transition from Splash to Location picker after 2 seconds
    setTimeout(() => {
        showScreen('screen-location');
        if (isGoogleMapsLoaded) {
            import('./map.js').then(m => m.initLocationPicker('google-map-picker'));
        }
    }, 2000);

    // ── Screen 2: Location Events ──────────────────────────────────────────
    const btnConfirmLoc = document.getElementById('btn-confirm-location');
    btnConfirmLoc.addEventListener('click', () => {
        showScreen('screen-name');
    });

    const btnGps = document.getElementById('btn-gps');
    btnGps.addEventListener('click', () => {
        if (window.__triggerGPS__) window.__triggerGPS__();
    });

    // ── Screen 3: Name Events ──────────────────────────────────────────────
    const inputName = document.getElementById('input-user-name');
    const btnConfirmName = document.getElementById('btn-confirm-name');

    inputName.addEventListener('input', (e) => {
        AppState.name = e.target.value.trim();
        btnConfirmName.disabled = AppState.name.length < 2;
    });

    btnConfirmName.addEventListener('click', () => {
        document.getElementById('welcome-name').textContent = AppState.name;
        showScreen('screen-role');
    });

    // ── Screen 4: Role Events ──────────────────────────────────────────────
    document.querySelectorAll('.role-card').forEach(card => {
        card.addEventListener('click', () => {
            // Visual selection (though we auto-advance)
            document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');

            AppState.role = card.dataset.role;

            // Auto advance after short delay for UX
            setTimeout(() => {
                showScreen('screen-chat');
                import('./chat.js').then(c => c.initMobileChat());
            }, 300);
        });
    });

    // ── Screen 5: Chatbot Events ───────────────────────────────────────────
    const btnSos = document.getElementById('btn-sos');
    const modalSos = document.getElementById('sos-modal');
    const btnCloseSos = document.getElementById('btn-close-sos');

    btnSos.addEventListener('click', () => modalSos.classList.add('active'));
    btnCloseSos.addEventListener('click', () => modalSos.classList.remove('active'));

    const btnNearbyHelp = document.getElementById('btn-nearby-help');
    btnNearbyHelp.addEventListener('click', () => {
        showScreen('screen-help');
        if (isGoogleMapsLoaded) {
            import('./map.js').then(m => m.initNearbyHelp('google-map-help', AppState.lat, AppState.lng));
        }
    });

    // ── Screen 6: Help Events ──────────────────────────────────────────────
    const btnBackChat = document.getElementById('btn-back-to-chat');
    btnBackChat.addEventListener('click', () => {
        showScreen('screen-chat');
    });
});

// ── Screen Manager ──────────────────────────────────────────────────────────
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(screenId);
    if (target) {
        target.classList.add('active');
    }
}

// ── Google Maps Dynamic Loader ──────────────────────────────────────────────
function loadGoogleMapsAPI() {
    if (document.getElementById('google-maps-script')) return;

    window.initMapCallback = () => {
        isGoogleMapsLoaded = true;
        // If we're already on the location screen when it loads, init it
        if (document.getElementById('screen-location').classList.contains('active')) {
            import('./map.js').then(m => m.initLocationPicker('google-map-picker'));
        }
    };

    const script = document.createElement('script');
    script.id = 'google-maps-script';
    // Load Maps, Places (for Autocomplete & Nearby Search), and Geometry libraries
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_KEY}&libraries=places,geometry&callback=initMapCallback`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
}
