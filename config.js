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
window.SANTA_CONFIG.firebase = {<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBZFT6h12Zgu4Y60PzSTEmPseUtzYcQQJM",
    authDomain: "stfd3-santa-tracker.firebaseapp.com",
    projectId: "stfd3-santa-tracker",
    storageBucket: "stfd3-santa-tracker.firebasestorage.app",
    messagingSenderId: "697843856392",
    appId: "1:697843856392:web:936cf24acb71cf05ce0dbd",
    measurementId: "G-H7475YK4DV"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>};
