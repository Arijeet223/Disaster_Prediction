// report.js — Role-Based Incident Reporting Logic

// In-memory reports database
// Each report: { id: 1, name: 'Priya', role: 'Citizen', location: 'Mumbai', description: 'Water entering ground floor', time: '10:30 AM' }
let reportsDB = [];
let nextReportId = 1;

export function initReportScreen() {
    const role = window.AppState.role || 'Citizen';

    // Hide all panels
    document.getElementById('report-panel-citizen').style.display = 'none';
    document.getElementById('report-panel-ngo').style.display = 'none';
    document.getElementById('report-panel-authority').style.display = 'none';

    // Show panel based on role
    if (role === 'Citizen') {
        initCitizenView();
    } else if (role === 'NGO') {
        initNGOView();
    } else if (role === 'Authorities') {
        initAuthorityView();
    } else {
        initCitizenView(); // fallback
    }
}

// ── Citizen View (Submit & See Own) ─────────────────────────────────────────
function initCitizenView() {
    document.getElementById('report-panel-citizen').style.display = 'block';

    // Pre-fill
    document.getElementById('rep-cit-name').value = window.AppState.name || '';
    document.getElementById('rep-cit-loc').value = window.AppState.address || '';

    const btnSubmit = document.getElementById('btn-submit-report');
    // Remove old listeners to prevent double submission
    const newBtn = btnSubmit.cloneNode(true);
    btnSubmit.parentNode.replaceChild(newBtn, btnSubmit);

    newBtn.addEventListener('click', () => {
        const name = document.getElementById('rep-cit-name').value.trim();
        const loc = document.getElementById('rep-cit-loc').value.trim();
        const desc = document.getElementById('rep-cit-desc').value.trim();

        if (!name || !loc || !desc) {
            alert("Please fill all fields.");
            return;
        }

        const newReport = {
            id: nextReportId++,
            name: name,
            role: 'Citizen',
            location: loc,
            description: desc,
            time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
        };

        reportsDB.unshift(newReport); // Add to top
        document.getElementById('rep-cit-desc').value = ''; // clear

        // Show success
        const btnText = newBtn.textContent;
        newBtn.textContent = '✅ Submitted!';
        newBtn.style.background = '#06d6a0';
        setTimeout(() => {
            newBtn.textContent = btnText;
            newBtn.style.background = '';
        }, 2000);

        renderCitizenReports();
    });

    renderCitizenReports();
}

function renderCitizenReports() {
    const list = document.getElementById('cit-my-reports-list');
    const myReports = reportsDB.filter(r => r.name === window.AppState.name && r.role === 'Citizen');

    if (myReports.length === 0) {
        list.innerHTML = '<div class="empty-state">No reports submitted yet.</div>';
        return;
    }
    list.innerHTML = myReports.map(renderReportCard).join('');
}

// ── NGO View (Enter Location & See Nearby) ──────────────────────────────────
function initNGOView() {
    document.getElementById('report-panel-ngo').style.display = 'block';

    document.getElementById('rep-ngo-loc').value = window.AppState.address || '';

    const btnSearch = document.getElementById('btn-ngo-search');
    const newBtn = btnSearch.cloneNode(true);
    btnSearch.parentNode.replaceChild(newBtn, btnSearch);

    newBtn.addEventListener('click', () => {
        const loc = document.getElementById('rep-ngo-loc').value.trim();
        if (!loc) return alert("Please enter your location.");

        const list = document.getElementById('ngo-nearby-list');
        list.innerHTML = '<div class="loading-state">Searching nearby area...</div>';

        setTimeout(() => {
            // For hackathon prototype, show all reports as "nearby" if there are any
            if (reportsDB.length === 0) {
                list.innerHTML = '<div class="empty-state">No active reports nearby.</div>';
            } else {
                list.innerHTML = reportsDB.map(renderReportCard).join('');
            }
        }, 600);
    });

    // Auto load initially
    newBtn.click();
}

// ── Authority View (See All) ────────────────────────────────────────────────
function initAuthorityView() {
    document.getElementById('report-panel-authority').style.display = 'block';

    const list = document.getElementById('auth-all-reports-list');

    if (reportsDB.length === 0) {
        list.innerHTML = '<div class="empty-state">System is clear. No active reports.</div>';
        return;
    }
    list.innerHTML = reportsDB.map(renderReportCard).join('');
}


// ── Helper ──────────────────────────────────────────────────────────────────
function renderReportCard(r) {
    return `
        <div class="case-card">
            <div class="case-header">
                <span class="case-id">#${r.id}</span>
                <span class="case-time">${r.time}</span>
            </div>
            <div class="case-title">${r.name} <span>(Citizen)</span></div>
            <div class="case-loc">📍 ${r.location}</div>
            <div class="case-desc">"${r.description}"</div>
        </div>
    `;
}
