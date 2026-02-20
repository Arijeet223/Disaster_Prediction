// ngo-coordination.js — NGO response board & resource tracker

import { flyToDistrict } from './map.js';
import { FLOOD_ZONES } from './data.js';

const assignments = {};  // districtName → ngoId
let ngoData = [];

const STATUS_META = {
    standby: { label: 'Standby', color: '#ffd166', icon: '⏸' },
    deployed: { label: 'Deployed', color: '#06d6a0', icon: '✅' },
    'en-route': { label: 'En Route', color: '#3a86ff', icon: '🚁' },
};

export function initNGOBoard(ngos, scoredZones) {
    ngoData = ngos.map(n => ({ ...n }));
    renderNGOCards(scoredZones);
    renderAssignmentTable(scoredZones);
    setupAssignButtons(scoredZones);
}

function renderNGOCards(scoredZones) {
    const container = document.getElementById('ngo-cards');
    if (!container) return;

    container.innerHTML = ngoData.map(ngo => {
        const meta = STATUS_META[ngo.status] || STATUS_META.standby;
        const assigned = Object.entries(assignments).filter(([, v]) => v === ngo.id).map(([k]) => k);
        const chartId = `chart-${ngo.id}`;

        return `
      <div class="ngo-card" id="ngocard-${ngo.id}">
        <div class="ngo-card-header">
          <div class="ngo-icon">🏥</div>
          <div class="ngo-info">
            <div class="ngo-name">${ngo.name}</div>
            <div class="ngo-region">📍 ${ngo.region}</div>
          </div>
          <div class="ngo-status-badge" style="background:${meta.color}20;color:${meta.color};border:1px solid ${meta.color}">
            ${meta.icon} ${meta.label}
          </div>
        </div>

        <div class="ngo-resources">
          <div class="resource-item">
            <span class="resource-icon">⛵</span>
            <div>
              <div class="resource-count">${ngo.boats}</div>
              <div class="resource-label">Boats</div>
            </div>
          </div>
          <div class="resource-item">
            <span class="resource-icon">📦</span>
            <div>
              <div class="resource-count">${ngo.reliefKits}</div>
              <div class="resource-label">Relief Kits</div>
            </div>
          </div>
          <div class="resource-item">
            <span class="resource-icon">👥</span>
            <div>
              <div class="resource-count">${ngo.personnel}</div>
              <div class="resource-label">Personnel</div>
            </div>
          </div>
          <div class="resource-item">
            <span class="resource-icon">🚁</span>
            <div>
              <div class="resource-count">${ngo.helicopters}</div>
              <div class="resource-label">Helicopters</div>
            </div>
          </div>
        </div>

        <div class="ngo-chart-wrap">
          <canvas id="${chartId}" height="120"></canvas>
        </div>

        <div class="ngo-contact">
          📞 <a href="tel:${ngo.contact}">${ngo.contact}</a>
        </div>

        ${assigned.length > 0 ? `
          <div class="ngo-assignments">
            🗺 Assigned: ${assigned.map(d => `<span class="assign-chip">${d}</span>`).join('')}
          </div>` : ''}

        <div class="ngo-assign-row">
          <select class="ngo-district-select" id="select-${ngo.id}">
            <option value="">Assign to district...</option>
            ${scoredZones.filter(z => z.riskScore >= 50).map(z =>
            `<option value="${z.district}" data-lat="${z.lat}" data-lng="${z.lng}">${z.district} (${z.severity})</option>`
        ).join('')}
          </select>
          <button class="btn-assign" onclick="window.__assignNGO__('${ngo.id}')">Assign</button>
        </div>
      </div>
    `;
    }).join('');

    // Draw Chart.js donuts after DOM insertion
    requestAnimationFrame(() => {
        ngoData.forEach(ngo => {
            const ctx = document.getElementById(`chart-${ngo.id}`)?.getContext('2d');
            if (!ctx || !window.Chart) return;
            new window.Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Boats', 'Relief Kits (÷10)', 'Personnel (÷10)'],
                    datasets: [{
                        data: [ngo.boats, Math.round(ngo.reliefKits / 10), Math.round(ngo.personnel / 10)],
                        backgroundColor: ['#3a86ff', '#ffd166', '#06d6a0'],
                        borderWidth: 0,
                    }],
                },
                options: {
                    plugins: {
                        legend: { labels: { color: '#adb5bd', font: { size: 10 } }, position: 'bottom' },
                    },
                    cutout: '65%',
                },
            });
        });
    });
}

function renderAssignmentTable(scoredZones) {
    const tbody = document.getElementById('assignment-tbody');
    if (!tbody) return;

    const highRisk = scoredZones.filter(z => z.riskScore >= 50).slice(0, 15);

    tbody.innerHTML = highRisk.map(z => {
        const assignedNgoId = assignments[z.district];
        const ngo = ngoData.find(n => n.id === assignedNgoId);
        const dist = estimateETA(z);

        return `
      <tr class="assign-row ${z.severityClass}">
        <td>
          <div class="table-district">
            <span style="color:${z.severityColor}">${z.severityIcon}</span>
            ${z.district}
          </div>
          <small class="table-state">${z.state}</small>
        </td>
        <td>
          <div class="risk-bar-wrap">
            <div class="risk-bar" style="width:${z.riskScore}%;background:${z.severityColor}"></div>
          </div>
          <span class="risk-number">${z.riskScore}</span>
        </td>
        <td>
          <span class="severity-chip ${z.severityClass}" style="background:${z.severityColor}20;color:${z.severityColor}">
            ${z.severity}
          </span>
        </td>
        <td>${ngo ? `<span class="ngo-chip">${ngo.name}</span>` : '<span class="unassigned">—</span>'}</td>
        <td>${ngo ? `~${dist} hrs` : '—'}</td>
        <td>
          <button class="btn-table-locate" onclick="window.__tableLocate__(${z.lat}, ${z.lng})">📍</button>
        </td>
      </tr>
    `;
    }).join('');
}

function setupAssignButtons(scoredZones) {
    window.__assignNGO__ = (ngoId) => {
        const select = document.getElementById(`select-${ngoId}`);
        if (!select || !select.value) return;
        const district = select.value;
        assignments[district] = ngoId;

        // Update NGO status
        const ngo = ngoData.find(n => n.id === ngoId);
        if (ngo) ngo.status = 'deployed';

        renderNGOCards(scoredZones);
        renderAssignmentTable(scoredZones);
        updateNGOStats();

        showAssignToast(ngo?.name, district);
    };

    window.__tableLocate__ = (lat, lng) => {
        document.querySelector('[data-panel="map"]')?.click();
        setTimeout(() => flyToDistrict(lat, lng, 10), 300);
    };
}

function estimateETA(zone) {
    const assignedNgo = ngoData.find(n => assignments[zone.district] === n.id);
    if (!assignedNgo) return '—';
    const baseKm = 80 + Math.random() * 200;
    const speedKmh = 60;
    return (baseKm / speedKmh).toFixed(1);
}

function showAssignToast(ngoName, district) {
    const toast = document.getElementById('toast-container');
    if (!toast) return;
    const t = document.createElement('div');
    t.className = 'toast toast-success';
    t.innerHTML = `<span>🚁</span> <strong>${ngoName}</strong> assigned to <strong>${district}</strong>`;
    toast.appendChild(t);
    setTimeout(() => { t.classList.add('toast-fade'); setTimeout(() => t.remove(), 500); }, 3000);
}

function updateNGOStats() {
    const deployed = ngoData.filter(n => n.status === 'deployed').length;
    const el = document.getElementById('stat-ngo-deployed');
    if (el) el.textContent = deployed;
}

export function getNGOStats() {
    return {
        total: ngoData.length,
        deployed: ngoData.filter(n => n.status === 'deployed').length,
        enRoute: ngoData.filter(n => n.status === 'en-route').length,
        standby: ngoData.filter(n => n.status === 'standby').length,
    };
}
