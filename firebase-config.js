// Grapefruit Games Firebase configuration.
// Values copied from Firebase Console -> Project settings -> Your apps -> Web app.
window.GRAPEFRUIT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAdvZh0dm4dz5FL01T5075GJc0DbW0lok8",
  authDomain: "my-games-site-3db7b.firebaseapp.com",
  projectId: "my-games-site-3db7b",
  storageBucket: "my-games-site-3db7b.firebasestorage.app",
  messagingSenderId: "664285800615",
  appId: "1:664285800615:web:3b8077277123f400f0d382",
  measurementId: "G-CS8J4CJ517"
};

window.grapefruitFirebaseConfigured = !Object.values(window.GRAPEFRUIT_FIREBASE_CONFIG)
  .some(value => String(value).includes("PASTE_"));

if (window.grapefruitFirebaseConfigured && window.firebase) {
  if (!firebase.apps.length) firebase.initializeApp(window.GRAPEFRUIT_FIREBASE_CONFIG);
  window.grapefruitAuth = firebase.auth();
  window.grapefruitDb = firebase.firestore();
  window.grapefruitAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(console.error);
}
