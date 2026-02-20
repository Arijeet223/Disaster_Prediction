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
        AppState.role = 'Citizen'; // Default role
        document.getElementById('welcome-name').textContent = AppState.name;
        showScreen('screen-home');
    });

    // ── Screen 4: Home Menu Events ─────────────────────────────────────────
    const btnMenuAi = document.getElementById('btn-menu-ai');
    const btnMenuGuide = document.getElementById('btn-menu-guide');
    const btnMenuSos = document.getElementById('btn-menu-sos');

    if (btnMenuAi) {
        btnMenuAi.addEventListener('click', () => {
            showScreen('screen-chat');
            import('./chat.js').then(c => c.initMobileChat());
        });
    }

    if (btnMenuGuide) {
        btnMenuGuide.addEventListener('click', () => {
            showScreen('screen-guidance');
        });
    }

    if (btnMenuSos) {
        btnMenuSos.addEventListener('click', () => {
            const modalSos = document.getElementById('sos-modal');
            modalSos.classList.add('active');
        });
    }

    const btnMenuNgo = document.getElementById('btn-menu-ngo');
    if (btnMenuNgo) {
        btnMenuNgo.addEventListener('click', () => {
            AppState.role = 'NGO';
            showScreen('screen-report');
            import('./report.js').then(r => r.initReportScreen());
        });
    }

    const btnMenuAuth = document.getElementById('btn-menu-auth');
    if (btnMenuAuth) {
        btnMenuAuth.addEventListener('click', () => {
            AppState.role = 'Authorities';
            showScreen('screen-report');
            import('./report.js').then(r => r.initReportScreen());
        });
    }

    // ── Screen 4B: Guidance Events ─────────────────────────────────────────
    const btnBackGuideHome = document.getElementById('btn-back-guide-home');
    if (btnBackGuideHome) {
        btnBackGuideHome.addEventListener('click', () => {
            showScreen('screen-home');
        });
    }


    // ── Screen 5: Chatbot Events ───────────────────────────────────────────
    const btnBackChatName = document.getElementById('btn-back-chat-name');
    if (btnBackChatName) {
        btnBackChatName.addEventListener('click', () => {
            showScreen('screen-home'); // Back button now goes to Home Menu
        });
    }

    const btnSos = document.getElementById('btn-sos');
    const modalSos = document.getElementById('sos-modal');
    const btnCloseSos = document.getElementById('btn-close-sos');
    const btnBackSos = document.getElementById('btn-back-sos'); // New top-left back button

    btnSos.addEventListener('click', () => modalSos.classList.add('active'));
    btnCloseSos.addEventListener('click', () => modalSos.classList.remove('active'));
    if (btnBackSos) btnBackSos.addEventListener('click', () => modalSos.classList.remove('active'));

    const btnSosOpenReport = document.getElementById('btn-sos-open-report');
    if (btnSosOpenReport) {
        btnSosOpenReport.addEventListener('click', () => {
            modalSos.classList.remove('active');
            showScreen('screen-report');
            import('./report.js').then(r => r.initReportScreen());
        });
    }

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

    // ── Screen 7: Report Events ────────────────────────────────────────────
    const btnBackReportChat = document.getElementById('btn-back-report-chat');
    if (btnBackReportChat) {
        btnBackReportChat.addEventListener('click', () => {
            showScreen('screen-home');
        });
    }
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
