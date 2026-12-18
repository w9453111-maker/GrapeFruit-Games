// Shared Grapefruit Games cloud-save helper.
// Include after Firebase's compat app/auth/firestore SDKs and firebase-config.js.
(() => {
  const ready = () => Boolean(window.grapefruitFirebaseConfigured && window.grapefruitAuth && window.grapefruitDb);
  const userDoc = () => {
    const user = ready() && window.grapefruitAuth.currentUser;
    return user ? window.grapefruitDb.collection("users").doc(user.uid) : null;
  };

  window.GrapefruitCloud = {
    isConfigured: ready,
    get user() { return ready() ? window.grapefruitAuth.currentUser : null; },
    async saveGameProgress(gameId, progress) {
      const ref = userDoc();
      if (!ref) return { saved: false, reason: "Sign in to save progress." };
      await ref.set({
        gameProgress: { [gameId]: progress },
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      return { saved: true };
    },
    async getGameProgress(gameId) {
      const ref = userDoc();
      if (!ref) return null;
      const snap = await ref.get();
      return snap.exists ? (snap.data().gameProgress || {})[gameId] ?? null : null;
    },
    async saveSettings(settings) {
      const ref = userDoc();
      if (!ref) return { saved: false, reason: "Sign in to save settings." };
      await ref.set({ settings, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
      return { saved: true };
    },
    async getSettings() {
      const ref = userDoc();
      if (!ref) return {};
      const snap = await ref.get();
      return snap.exists ? (snap.data().settings || {}) : {};
    }
  };

  // Other HTML games can call:
  // GrapefruitCloud.saveGameProgress("2048", { bestScore: 1200, board: [...] })
  // GrapefruitCloud.getGameProgress("2048")
})();
