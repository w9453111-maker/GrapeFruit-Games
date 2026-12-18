// Grapefruit Games Firebase configuration.
// Replace the placeholder values with the config from Firebase Console:
// Project settings -> General -> Your apps -> Web app -> SDK setup and configuration.
window.GRAPEFRUIT_FIREBASE_CONFIG = {
  apiKey: "PASTE_API_KEY_HERE",
  authDomain: "my-games-site-3db7b.firebaseapp.com",
  projectId: "my-games-site-3db7b",
  storageBucket: "PASTE_STORAGE_BUCKET_FROM_FIREBASE_CONSOLE",
  messagingSenderId: "PASTE_MESSAGING_SENDER_ID_HERE",
  appId: "PASTE_APP_ID_HERE"
};

window.grapefruitFirebaseConfigured = !Object.values(window.GRAPEFRUIT_FIREBASE_CONFIG)
  .some(value => String(value).includes("PASTE_"));

if (window.grapefruitFirebaseConfigured && window.firebase) {
  if (!firebase.apps.length) firebase.initializeApp(window.GRAPEFRUIT_FIREBASE_CONFIG);
  window.grapefruitAuth = firebase.auth();
  window.grapefruitDb = firebase.firestore();
  window.grapefruitAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(console.error);
}
