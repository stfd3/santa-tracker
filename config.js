// Website settings. Leave these as-is unless you want to change the map.
window.SANTA_CONFIG = {
  center: [30.313, -89.943], zoom: 13,
  tileUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  tileAttribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  updateIntervalMs: 15000, staleAfterMs: 60000
};

// SETUP: paste the Firebase web app configuration object in place of {} below.
// For example: window.SANTA_CONFIG.firebase = { apiKey: "...", projectId: "...", ... };
// Public Firebase web configuration only. NEVER paste passwords or service account keys.
window.SANTA_CONFIG.firebase = {};
