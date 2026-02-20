// citizen-report.js — Citizen flood reporting module

import { addCitizenMarker } from './map.js';

const reports = [];
let reportCount = 0;

export function initCitizenReport(districts, onNewReport) {
    window.__submitCitizenReport__ = () => handleSubmit(districts, onNewReport);
    window.__openReportModal__ = openModal;
    window.__closeReportModal__ = closeModal;
    window.__captureLocation__ = () => captureLocation('');
    captureLocation('');   // pre-capture for inline form
    renderReportList();
}

function openModal() {
    document.getElementById('report-modal').classList.add('active');
    document.body.classList.add('modal-open');
    captureLocation('m-');
}

function closeModal() {
    document.getElementById('report-modal').classList.remove('active');
    document.body.classList.remove('modal-open');
    document.getElementById('report-modal-form')?.reset();
    const prev = document.getElementById('m-photo-preview');
    if (prev) prev.innerHTML = '';
    const st = document.getElementById('m-location-status');
    if (st) { st.textContent = '📍 Capturing location...'; st.style.color = ''; }
}

// prefix = '' for inline panel form, 'm-' for modal form
function captureLocation(prefix) {
    const statusId = prefix + 'location-status';
    const latId = prefix + 'report-lat';
    const lngId = prefix + 'report-lng';
    const status = document.getElementById(statusId);

    if (!navigator.geolocation) {
        if (status) status.textContent = '❌ Geolocation not supported';
        return;
    }
    navigator.geolocation.getCurrentPosition(
        pos => {
            const elLat = document.getElementById(latId);
            const elLng = document.getElementById(lngId);
            if (elLat) elLat.value = pos.coords.latitude.toFixed(5);
            if (elLng) elLng.value = pos.coords.longitude.toFixed(5);
            if (status) {
                status.textContent = `✅ Location: ${pos.coords.latitude.toFixed(3)}, ${pos.coords.longitude.toFixed(3)}`;
                status.style.color = '#06d6a0';
            }
        },
        () => {
            if (status) { status.textContent = '⚠ Using approximate location'; status.style.color = '#ffd166'; }
            const elLat = document.getElementById(latId);
            const elLng = document.getElementById(lngId);
            if (elLat) elLat.value = '20.5937';
            if (elLng) elLng.value = '78.9629';
        }
    );
}

// Read from modal form first (m- prefix), fallback to inline panel form
function getVal(mId, pId) {
    const mEl = document.getElementById(mId);
    const pEl = document.getElementById(pId);
    if (mEl && mEl.value) return mEl.value;
    if (pEl && pEl.value) return pEl.value;
    return '';
}

function handleSubmit(districts, onNewReport) {
    const name = getVal('m-r-name', 'r-name').trim();
    const district = getVal('m-r-district', 'r-district');
    const waterLevel = getVal('m-r-water-level', 'r-water-level');
    const description = getVal('m-r-description', 'r-description').trim();
    const lat = parseFloat(getVal('m-report-lat', 'report-lat') || '20.5937');
    const lng = parseFloat(getVal('m-report-lng', 'report-lng') || '78.9629');

    // Read severity from any star-rating widget (modal or inline)
    let severity = 3;
    document.querySelectorAll('.star-rating').forEach(r => {
        if (r.dataset.val) severity = parseInt(r.dataset.val);
    });

    if (!name || !district) { shakeForm(); return; }

    reportCount++;
    const report = {
        id: reportCount,
        name,
        district,
        severity,
        waterLevel: waterLevel || 'Unknown',
        description,
        lat,
        lng,
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toLocaleDateString('en-IN'),
    };

    reports.unshift(report);
    addCitizenMarker(report);
    renderReportList();
    updateReportCount();
    closeModal();
    showSubmitSuccess(report.district);
    if (onNewReport) onNewReport(report);
}

function shakeForm() {
    const forms = [document.getElementById('report-modal-form'), document.getElementById('report-form')];
    forms.forEach(f => {
        if (f) { f.classList.add('shake'); setTimeout(() => f.classList.remove('shake'), 500); }
    });
}

function showSubmitSuccess(district) {
    const toast = document.getElementById('toast-container');
    if (!toast) return;
    const t = document.createElement('div');
    t.className = 'toast toast-success';
    t.innerHTML = `<span>✅</span> Report submitted for <strong>${district}</strong> — Thank you!`;
    toast.appendChild(t);
    setTimeout(() => { t.classList.add('toast-fade'); setTimeout(() => t.remove(), 500); }, 3500);
}

function renderReportList() {
    const container = document.getElementById('citizen-report-list');
    if (!container) return;

    if (reports.length === 0) {
        container.innerHTML = `<div class="no-alerts"><span>📋</span><p>No citizen reports yet. Be the first to report!</p></div>`;
        return;
    }

    container.innerHTML = reports.map(r => `
    <div class="report-card">
      <div class="report-card-header">
        <div class="report-avatar">${r.name.charAt(0).toUpperCase()}</div>
        <div class="report-info">
          <div class="report-name">${r.name}</div>
          <div class="report-location">📍 ${r.district}</div>
        </div>
        <div class="report-stars">${'⭐'.repeat(r.severity)}${'☆'.repeat(5 - r.severity)}</div>
      </div>
      <div class="report-metrics-row">
        <div class="report-metric"><span>💧</span>${r.waterLevel} cm</div>
        <div class="report-metric"><span>🕐</span>${r.time}</div>
        <div class="report-metric"><span>📅</span>${r.date}</div>
      </div>
      ${r.description ? `<p class="report-description">"${r.description}"</p>` : ''}
    </div>
  `).join('');
}

function updateReportCount() {
    const badge = document.getElementById('report-count-badge');
    const statEl = document.getElementById('stat-citizen-reports');
    if (badge) badge.textContent = reports.length;
    if (statEl) statEl.textContent = reports.length;
}

export function setupPhotoPreview() {
    // Support photo preview in both forms
    ['r-photo', 'm-r-photo'].forEach(inputId => {
        const input = document.getElementById(inputId);
        if (!input) return;
        const previewId = inputId === 'r-photo' ? 'photo-preview' : 'm-photo-preview';
        input.addEventListener('change', () => {
            const file = input.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = e => {
                const prev = document.getElementById(previewId);
                if (prev) prev.innerHTML = `<img src="${e.target.result}" alt="Report photo" class="photo-thumb">`;
            };
            reader.readAsDataURL(file);
        });
    });
}

export function setupStarRating() {
    // Initialize all star rating widgets on the page
    document.querySelectorAll('.star-rating').forEach(ratingEl => {
        const buttons = ratingEl.querySelectorAll('.star-btn');
        buttons.forEach((star, idx) => {
            star.addEventListener('click', () => {
                buttons.forEach((s, i) => {
                    s.textContent = i <= idx ? '⭐' : '☆';
                    s.classList.toggle('active', i <= idx);
                });
                ratingEl.dataset.val = idx + 1;
            });
        });
    });
}

export function getReports() { return reports; }
export function getReportCount() { return reports.length; }
