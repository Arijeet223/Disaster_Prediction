// alerts.js — Early warning notification system

import { flyToDistrict } from './map.js';

let activeAlerts = [];
let currentTickerIdx = 0;
let tickerInterval = null;

export function generateAlerts(scoredZones) {
    activeAlerts = scoredZones
        .filter(z => z.riskScore >= 50)
        .map(z => ({
            id: `alert-${z.id}`,
            district: z.district,
            state: z.state,
            score: z.riskScore,
            severity: z.severity,
            severityColor: z.severityColor,
            severityIcon: z.severityIcon,
            river: z.river,
            lat: z.lat,
            lng: z.lng,
            waterLevelPct: z.waterLevelPct,
            rainfallMm: z.rainfallMm,
            time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        }));
    return activeAlerts;
}

export function renderAlertList() {
    const container = document.getElementById('alert-list');
    if (!container) return;

    if (activeAlerts.length === 0) {
        container.innerHTML = `<div class="no-alerts"><span>✅</span><p>No active alerts at this time</p></div>`;
        return;
    }

    container.innerHTML = activeAlerts.map(a => `
    <div class="alert-card ${a.severity.toLowerCase()}" data-lat="${a.lat}" data-lng="${a.lng}" id="${a.id}">
      <div class="alert-card-header">
        <div class="alert-icon">${a.severityIcon}</div>
        <div class="alert-info">
          <div class="alert-title">${a.district} <span class="alert-state">${a.state}</span></div>
          <div class="alert-river">🌊 ${a.river}</div>
        </div>
        <div class="alert-badge" style="background:${a.severityColor}">${a.severity}</div>
      </div>
      <div class="alert-metrics">
        <div class="alert-metric">
          <span class="metric-label">Risk Score</span>
          <span class="metric-value">${a.score}<span class="metric-max">/100</span></span>
        </div>
        <div class="alert-metric">
          <span class="metric-label">Water Level</span>
          <span class="metric-value">${a.waterLevelPct.toFixed(0)}<span class="metric-max">%</span></span>
        </div>
        <div class="alert-metric">
          <span class="metric-label">Rainfall</span>
          <span class="metric-value">${a.rainfallMm.toFixed(0)}<span class="metric-max">mm</span></span>
        </div>
      </div>
      <div class="alert-actions">
        <button class="btn-alert-locate" onclick="window.__locateAlert__('${a.id}')">📍 Locate on Map</button>
        <button class="btn-alert-dispatch" onclick="window.__dispatchAlert__('${a.id}')">📡 Dispatch Team</button>
      </div>
      <div class="alert-time">⏱ Updated at ${a.time}</div>
    </div>
  `).join('');

    window.__locateAlert__ = (id) => {
        const a = activeAlerts.find(x => x.id === id);
        if (a) {
            document.querySelector('[data-panel="map"]')?.click();
            setTimeout(() => flyToDistrict(a.lat, a.lng, 10), 300);
        }
    };

    window.__dispatchAlert__ = (id) => {
        const a = activeAlerts.find(x => x.id === id);
        if (a) showDispatchToast(a.district);
    };
}

function showDispatchToast(district) {
    const toast = document.getElementById('toast-container');
    if (!toast) return;
    const t = document.createElement('div');
    t.className = 'toast toast-success';
    t.innerHTML = `<span>📡</span> Dispatch signal sent for <strong>${district}</strong>`;
    toast.appendChild(t);
    setTimeout(() => { t.classList.add('toast-fade'); setTimeout(() => t.remove(), 500); }, 3000);
}

export function startTicker(scoredZones) {
    const ticker = document.getElementById('alert-ticker-text');
    if (!ticker) return;

    const criticals = scoredZones.filter(z => z.riskScore >= 61);
    if (criticals.length === 0) {
        ticker.textContent = '✅ All regions within normal parameters — Stay prepared this monsoon season';
        return;
    }

    const messages = criticals.map(z =>
        `${z.severityIcon} ${z.severity} ALERT: ${z.district}, ${z.state} — Risk Score ${z.riskScore}/100 | Water Level ${z.waterLevelPct.toFixed(0)}% | Rainfall ${z.rainfallMm.toFixed(0)}mm/day`
    );

    if (tickerInterval) clearInterval(tickerInterval);
    ticker.textContent = messages[0];
    currentTickerIdx = 0;

    tickerInterval = setInterval(() => {
        currentTickerIdx = (currentTickerIdx + 1) % messages.length;
        ticker.classList.add('ticker-fade');
        setTimeout(() => {
            ticker.textContent = messages[currentTickerIdx];
            ticker.classList.remove('ticker-fade');
        }, 300);
    }, 4000);
}

export function requestLocationAlert(scoredZones) {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(pos => {
        const { latitude: lat, longitude: lng } = pos.coords;
        import('./ml-predictor.js').then(({ predictUserLocation }) => {
            const nearest = predictUserLocation(lat, lng, scoredZones);
            if (!nearest) return;
            showPersonalisedToast(nearest);
            if (nearest.riskScore >= 61) requestBrowserNotification(nearest);
        });
    }, () => { });
}

function showPersonalisedToast(zone) {
    const toast = document.getElementById('toast-container');
    if (!toast) return;
    const t = document.createElement('div');
    t.className = `toast toast-${zone.severityClass}`;
    t.innerHTML = `
    <div class="toast-inner">
      <span>${zone.severityIcon}</span>
      <div>
        <strong>Your Nearest Zone: ${zone.district}</strong>
        <small>Risk Score: ${zone.riskScore}/100 — ${zone.severity}</small>
      </div>
    </div>`;
    toast.appendChild(t);
    setTimeout(() => { t.classList.add('toast-fade'); setTimeout(() => t.remove(), 600); }, 6000);
}

function requestBrowserNotification(zone) {
    if (!('Notification' in window)) return;
    Notification.requestPermission().then(perm => {
        if (perm === 'granted') {
            new Notification(`🚨 Flood Alert — ${zone.district}`, {
                body: `Risk Score: ${zone.riskScore}/100 | ${zone.severity} level flood risk detected nearby. Take precautions.`,
                icon: 'https://cdn-icons-png.flaticon.com/512/3225/3225199.png',
            });
        }
    });
}

export function getActiveAlerts() { return activeAlerts; }
export function getAlertCount() { return activeAlerts.length; }
