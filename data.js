// data.js — Hydrological & environmental data for India flood zones

export const FLOOD_ZONES = [
  // Assam / Brahmaputra Basin
  { id: 1, district: "Dhubri", state: "Assam", lat: 26.02, lng: 89.97, river: "Brahmaputra", basinId: "brahmaputra", waterLevelPct: 92, rainfallMm: 185, soilSaturation: 88, historicalFrequency: 9, distanceFromRiverKm: 0.8 },
  { id: 2, district: "Barpeta", state: "Assam", lat: 26.32, lng: 91.00, river: "Brahmaputra", basinId: "brahmaputra", waterLevelPct: 87, rainfallMm: 160, soilSaturation: 82, historicalFrequency: 8, distanceFromRiverKm: 1.2 },
  { id: 3, district: "Morigaon", state: "Assam", lat: 26.25, lng: 92.35, river: "Brahmaputra", basinId: "brahmaputra", waterLevelPct: 95, rainfallMm: 210, soilSaturation: 91, historicalFrequency: 10, distanceFromRiverKm: 0.5 },
  { id: 4, district: "Goalpara", state: "Assam", lat: 26.17, lng: 90.62, river: "Brahmaputra", basinId: "brahmaputra", waterLevelPct: 83, rainfallMm: 140, soilSaturation: 79, historicalFrequency: 7, distanceFromRiverKm: 2.0 },
  { id: 5, district: "Kamrup", state: "Assam", lat: 26.10, lng: 91.58, river: "Brahmaputra", basinId: "brahmaputra", waterLevelPct: 89, rainfallMm: 175, soilSaturation: 85, historicalFrequency: 8, distanceFromRiverKm: 1.5 },

  // Bihar / Ganga Basin
  { id: 6, district: "Darbhanga", state: "Bihar", lat: 26.15, lng: 85.90, river: "Bagmati", basinId: "ganga", waterLevelPct: 91, rainfallMm: 155, soilSaturation: 87, historicalFrequency: 9, distanceFromRiverKm: 1.0 },
  { id: 7, district: "Saran", state: "Bihar", lat: 25.92, lng: 84.75, river: "Ganges", basinId: "ganga", waterLevelPct: 78, rainfallMm: 120, soilSaturation: 74, historicalFrequency: 7, distanceFromRiverKm: 2.5 },
  { id: 8, district: "Muzaffarpur", state: "Bihar", lat: 26.12, lng: 85.39, river: "Burhi Gandak", basinId: "ganga", waterLevelPct: 85, rainfallMm: 145, soilSaturation: 81, historicalFrequency: 8, distanceFromRiverKm: 1.8 },
  { id: 9, district: "Samastipur", state: "Bihar", lat: 25.86, lng: 85.78, river: "Bagmati", basinId: "ganga", waterLevelPct: 80, rainfallMm: 130, soilSaturation: 76, historicalFrequency: 7, distanceFromRiverKm: 2.0 },
  { id: 10, district: "Bhagalpur", state: "Bihar", lat: 25.25, lng: 86.98, river: "Ganges", basinId: "ganga", waterLevelPct: 72, rainfallMm: 105, soilSaturation: 68, historicalFrequency: 6, distanceFromRiverKm: 3.0 },

  // Uttar Pradesh / Ganga Basin
  { id: 11, district: "Varanasi", state: "Uttar Pradesh", lat: 25.32, lng: 83.00, river: "Ganga", basinId: "ganga", waterLevelPct: 76, rainfallMm: 115, soilSaturation: 72, historicalFrequency: 6, distanceFromRiverKm: 0.5 },
  { id: 12, district: "Prayagraj", state: "Uttar Pradesh", lat: 25.44, lng: 81.84, river: "Yamuna-Ganga", basinId: "ganga", waterLevelPct: 68, rainfallMm: 95, soilSaturation: 65, historicalFrequency: 5, distanceFromRiverKm: 1.0 },
  { id: 13, district: "Ballia", state: "Uttar Pradesh", lat: 25.75, lng: 84.15, river: "Ganga", basinId: "ganga", waterLevelPct: 84, rainfallMm: 140, soilSaturation: 80, historicalFrequency: 8, distanceFromRiverKm: 0.7 },

  // West Bengal
  { id: 14, district: "Murshidabad", state: "West Bengal", lat: 24.18, lng: 88.27, river: "Padma", basinId: "ganga", waterLevelPct: 88, rainfallMm: 165, soilSaturation: 84, historicalFrequency: 8, distanceFromRiverKm: 1.1 },
  { id: 15, district: "Hooghly", state: "West Bengal", lat: 22.90, lng: 88.40, river: "Hooghly", basinId: "ganga", waterLevelPct: 74, rainfallMm: 120, soilSaturation: 70, historicalFrequency: 6, distanceFromRiverKm: 1.5 },
  { id: 16, district: "Malda", state: "West Bengal", lat: 25.00, lng: 88.14, river: "Mahananda", basinId: "ganga", waterLevelPct: 82, rainfallMm: 138, soilSaturation: 78, historicalFrequency: 7, distanceFromRiverKm: 2.0 },

  // Odisha
  { id: 17, district: "Cuttack", state: "Odisha", lat: 20.46, lng: 85.88, river: "Mahanadi", basinId: "mahanadi", waterLevelPct: 86, rainfallMm: 150, soilSaturation: 82, historicalFrequency: 8, distanceFromRiverKm: 0.9 },
  { id: 18, district: "Puri", state: "Odisha", lat: 19.81, lng: 85.82, river: "Kushbhadra", basinId: "mahanadi", waterLevelPct: 65, rainfallMm: 90, soilSaturation: 61, historicalFrequency: 5, distanceFromRiverKm: 4.0 },
  { id: 19, district: "Kendrapara", state: "Odisha", lat: 20.50, lng: 86.42, river: "Brahmani", basinId: "mahanadi", waterLevelPct: 93, rainfallMm: 195, soilSaturation: 89, historicalFrequency: 9, distanceFromRiverKm: 0.6 },

  // Andhra Pradesh / Godavari-Krishna
  { id: 20, district: "East Godavari", state: "Andhra Pradesh", lat: 16.98, lng: 82.24, river: "Godavari", basinId: "godavari", waterLevelPct: 88, rainfallMm: 170, soilSaturation: 84, historicalFrequency: 8, distanceFromRiverKm: 0.8 },
  { id: 21, district: "West Godavari", state: "Andhra Pradesh", lat: 17.00, lng: 81.10, river: "Godavari", basinId: "godavari", waterLevelPct: 82, rainfallMm: 145, soilSaturation: 78, historicalFrequency: 7, distanceFromRiverKm: 1.5 },
  { id: 22, district: "Krishna", state: "Andhra Pradesh", lat: 16.18, lng: 80.96, river: "Krishna", basinId: "krishna", waterLevelPct: 79, rainfallMm: 130, soilSaturation: 75, historicalFrequency: 7, distanceFromRiverKm: 1.2 },

  // Kerala
  { id: 23, district: "Alappuzha", state: "Kerala", lat: 9.49, lng: 76.33, river: "Pampa", basinId: "kerala_west", waterLevelPct: 90, rainfallMm: 220, soilSaturation: 87, historicalFrequency: 8, distanceFromRiverKm: 0.3 },
  { id: 24, district: "Ernakulam", state: "Kerala", lat: 10.00, lng: 76.32, river: "Periyar", basinId: "kerala_west", waterLevelPct: 78, rainfallMm: 175, soilSaturation: 74, historicalFrequency: 7, distanceFromRiverKm: 2.0 },
  { id: 25, district: "Pathanamthitta", state: "Kerala", lat: 9.26, lng: 76.78, river: "Pampa", basinId: "kerala_west", waterLevelPct: 94, rainfallMm: 240, soilSaturation: 92, historicalFrequency: 9, distanceFromRiverKm: 0.5 },

  // Rajasthan (cyclone-driven)
  { id: 26, district: "Barmer", state: "Rajasthan", lat: 25.75, lng: 71.40, river: "Luni", basinId: "luni", waterLevelPct: 55, rainfallMm: 75, soilSaturation: 50, historicalFrequency: 3, distanceFromRiverKm: 8.0 },

  // Manipur / Northeast
  { id: 27, district: "Imphal West", state: "Manipur", lat: 24.82, lng: 93.94, river: "Imphal", basinId: "barak", waterLevelPct: 71, rainfallMm: 130, soilSaturation: 68, historicalFrequency: 6, distanceFromRiverKm: 2.5 },
  { id: 28, district: "Cachar", state: "Assam", lat: 24.82, lng: 92.77, river: "Barak", basinId: "barak", waterLevelPct: 84, rainfallMm: 155, soilSaturation: 80, historicalFrequency: 7, distanceFromRiverKm: 1.3 },

  // Maharashtra
  { id: 29, district: "Kolhapur", state: "Maharashtra", lat: 16.70, lng: 74.24, river: "Panchganga", basinId: "krishna", waterLevelPct: 88, rainfallMm: 180, soilSaturation: 85, historicalFrequency: 8, distanceFromRiverKm: 0.9 },
  { id: 30, district: "Sangli", state: "Maharashtra", lat: 16.86, lng: 74.56, river: "Krishna", basinId: "krishna", waterLevelPct: 85, rainfallMm: 155, soilSaturation: 81, historicalFrequency: 7, distanceFromRiverKm: 1.2 },

  // Gujarat
  { id: 31, district: "Vadodara", state: "Gujarat", lat: 22.30, lng: 73.20, river: "Vishwamitri", basinId: "tapti", waterLevelPct: 79, rainfallMm: 125, soilSaturation: 75, historicalFrequency: 6, distanceFromRiverKm: 1.5 },
  { id: 32, district: "Surat", state: "Gujarat", lat: 21.17, lng: 72.83, river: "Tapti", basinId: "tapti", waterLevelPct: 83, rainfallMm: 140, soilSaturation: 79, historicalFrequency: 7, distanceFromRiverKm: 0.8 },
];

export const NGO_RESOURCES = [
  { id: "ngo1", name: "NDRF Team Alpha", region: "Assam", districts: ["Dhubri","Barpeta","Morigaon"], boats: 12, reliefKits: 500, personnel: 85, helicopters: 2, contact: "+91-9876543210", status: "standby" },
  { id: "ngo2", name: "Bihar Flood Relief", region: "Bihar", districts: ["Darbhanga","Muzaffarpur","Samastipur"], boats: 8, reliefKits: 350, personnel: 60, helicopters: 1, contact: "+91-9876543211", status: "deployed" },
  { id: "ngo3", name: "Red Cross India - East", region: "West Bengal", districts: ["Murshidabad","Malda"], boats: 6, reliefKits: 280, personnel: 45, helicopters: 0, contact: "+91-9876543212", status: "en-route" },
  { id: "ngo4", name: "Odisha Disaster Squad", region: "Odisha", districts: ["Cuttack","Kendrapara"], boats: 10, reliefKits: 420, personnel: 70, helicopters: 1, contact: "+91-9876543213", status: "standby" },
  { id: "ngo5", name: "Kerala Relief Force", region: "Kerala", districts: ["Alappuzha","Pathanamthitta","Ernakulam"], boats: 15, reliefKits: 600, personnel: 90, helicopters: 2, contact: "+91-9876543214", status: "deployed" },
  { id: "ngo6", name: "AP Emergency Services", region: "Andhra Pradesh", districts: ["East Godavari","West Godavari"], boats: 9, reliefKits: 380, personnel: 65, helicopters: 1, contact: "+91-9876543215", status: "standby" },
  { id: "ngo7", name: "Maharashtra Rescue Unit", region: "Maharashtra", districts: ["Kolhapur","Sangli"], boats: 7, reliefKits: 300, personnel: 50, helicopters: 0, contact: "+91-9876543216", status: "en-route" },
  { id: "ngo8", name: "SDRF Gujarat", region: "Gujarat", districts: ["Vadodara","Surat"], boats: 8, reliefKits: 330, personnel: 55, helicopters: 1, contact: "+91-9876543217", status: "standby" },
];

export const EVACUATION_ROUTES = {
  "Dhubri": ["NH27 → Bongaigaon Relief Camp", "Brahmaputra Ferry → Assam Relief Hub"],
  "Morigaon": ["NH37 → Guwahati Shelter", "Boat via Brahmaputra → Barpeta Camp"],
  "Darbhanga": ["NH57 → Patna Mega Camp", "NH28 → Muzaffarpur Relief Centre"],
  "Muzaffarpur": ["NH28 → Patna", "SH74 → Sitamarhi Shelter"],
  "Cuttack": ["NH16 → Bhubaneswar Relief Camp", "SH15 → Berhampur Shelter"],
  "Kendrapara": ["NH53 → Cuttack Camp", "Coastal Route → Puri Shelter"],
  "Alappuzha": ["NH66 → Kottayam Relief", "Boat Canal → Ernakulam Camp"],
  "Pathanamthitta": ["NH183 → Kottayam", "Forest Trail → Alappuzha Relief"],
  "East Godavari": ["NH16 → Rajahmundry Camp", "NH516 → Kakinada Shelter"],
  "Kolhapur": ["NH48 → Pune Relief Hub", "SH64 → Sangli Camp"],
  "Murshidabad": ["NH12 → Barasat Camp", "NH19 → Kolkata Relief Centre"],
};

export const RIVER_BASINS = {
  brahmaputra: { name: "Brahmaputra", color: "#ff6b35", length: 2900 },
  ganga: { name: "Ganga-Yamuna", color: "#ffd166", length: 2525 },
  mahanadi: { name: "Mahanadi", color: "#06d6a0", length: 858 },
  godavari: { name: "Godavari", color: "#118ab2", length: 1465 },
  krishna: { name: "Krishna", color: "#ef476f", length: 1400 },
  kerala_west: { name: "Kerala Western Rivers", color: "#8338ec", length: 620 },
  tapti: { name: "Tapti", color: "#3a86ff", length: 724 },
  barak: { name: "Barak", color: "#fb5607", length: 900 },
  luni: { name: "Luni", color: "#adb5bd", length: 511 },
};

export const INDIA_CENTER = [20.5937, 78.9629];

export function generateRealTimeDelta(zones) {
  return zones.map(z => {
    const delta = (Math.random() - 0.45) * 6;
    const rainDelta = (Math.random() - 0.4) * 12;
    return {
      ...z,
      waterLevelPct: Math.min(100, Math.max(0, z.waterLevelPct + delta)),
      rainfallMm: Math.max(0, z.rainfallMm + rainDelta),
      soilSaturation: Math.min(100, Math.max(0, z.soilSaturation + delta * 0.6)),
    };
  });
}

export const NATIONAL_STATS = {
  totalDistricts: 32,
  monsoonSeason: "June–September",
  avgAnnualFloodAffected: "7.5M people",
  year: 2026,
};
