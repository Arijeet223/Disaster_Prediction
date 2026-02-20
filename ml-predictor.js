// ml-predictor.js — Multi-factor weighted flood severity scoring engine

const WEIGHTS = {
    waterLevelPct: 0.30,
    rainfallMm: 0.25,
    soilSaturation: 0.20,
    historicalFrequency: 0.15,
    distanceFromRiverKm: 0.10,
};

const RAINFALL_MAX = 250;
const DISTANCE_MAX = 15;
const HISTORY_MAX = 10;

const SEVERITY_BANDS = [
    { min: 81, max: 100, label: "CRITICAL", class: "critical", icon: "🔴", color: "#ff073a" },
    { min: 61, max: 80, label: "HIGH", class: "high", icon: "🟠", color: "#ff6b35" },
    { min: 41, max: 60, label: "MODERATE", class: "moderate", icon: "🟡", color: "#ffd166" },
    { min: 21, max: 40, label: "LOW", class: "low", icon: "🟢", color: "#06d6a0" },
    { min: 0, max: 20, label: "MINIMAL", class: "minimal", icon: "🔵", color: "#4ecdc4" },
];

function normalise(value, max) {
    return Math.min(1, Math.max(0, value / max));
}

function distanceScore(km) {
    // Closer to river = higher risk (inverted normalisation)
    return 1 - normalise(km, DISTANCE_MAX);
}

export function scoreSingleZone(zone) {
    const raw =
        WEIGHTS.waterLevelPct * normalise(zone.waterLevelPct, 100) +
        WEIGHTS.rainfallMm * normalise(zone.rainfallMm, RAINFALL_MAX) +
        WEIGHTS.soilSaturation * normalise(zone.soilSaturation, 100) +
        WEIGHTS.historicalFrequency * normalise(zone.historicalFrequency, HISTORY_MAX) +
        WEIGHTS.distanceFromRiverKm * distanceScore(zone.distanceFromRiverKm);

    const score = Math.round(raw * 100);
    const band = SEVERITY_BANDS.find(b => score >= b.min && score <= b.max) || SEVERITY_BANDS[4];

    // Confidence: higher when multiple factors are consistently high/low
    const values = [
        normalise(zone.waterLevelPct, 100),
        normalise(zone.rainfallMm, RAINFALL_MAX),
        normalise(zone.soilSaturation, 100),
    ];
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance = values.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / values.length;
    const confidence = Math.round((1 - Math.sqrt(variance)) * 100);

    return { ...zone, riskScore: score, severity: band.label, severityClass: band.class, severityColor: band.color, severityIcon: band.icon, confidence };
}

export function predictAll(zones) {
    return zones.map(scoreSingleZone).sort((a, b) => b.riskScore - a.riskScore);
}

export function predictUserLocation(lat, lng, zones) {
    let nearest = null;
    let minDist = Infinity;
    for (const z of zones) {
        const d = Math.hypot(z.lat - lat, z.lng - lng);
        if (d < minDist) { minDist = d; nearest = z; }
    }
    return nearest ? scoreSingleZone(nearest) : null;
}

export function getSeverityBand(score) {
    return SEVERITY_BANDS.find(b => score >= b.min && score <= b.max) || SEVERITY_BANDS[4];
}

export function getNationalRiskIndex(scoredZones) {
    const critical = scoredZones.filter(z => z.riskScore >= 61).length;
    return Math.round((critical / scoredZones.length) * 100);
}

export function getTrendArrow(prev, curr) {
    if (curr > prev + 3) return { arrow: "↑", cls: "trend-up", label: "Rising" };
    if (curr < prev - 3) return { arrow: "↓", cls: "trend-down", label: "Falling" };
    return { arrow: "→", cls: "trend-stable", label: "Stable" };
}

export { SEVERITY_BANDS };
