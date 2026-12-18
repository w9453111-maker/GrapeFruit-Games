# Grapefruit Games Firebase setup

The website integration is prepared for Firebase Authentication (email/password) and Cloud Firestore.

## 1. Create a Firebase web app

1. Open https://console.firebase.google.com/ and select the existing project `my-games-site-3db7b`.
2. Open Project settings (gear icon) -> General.
3. Under Your apps, add a Web app if one does not already exist.
4. Copy the Firebase configuration object.
5. Replace every `PASTE_...` value in `firebase-config.js` with the matching value. Do not put a service-account/private key in this file.

## 2. Enable email/password sign-in

In Firebase Console, open Authentication -> Get started -> Sign-in method -> Email/Password, enable it, and save.

## 3. Create Firestore

Open Firestore Database -> Create database. Then open Rules and publish the contents of `firestore.rules`.

These rules ensure each signed-in user can only read and write their own `users/{uid}` document.

## 4. Deploy

From the website's hosting directory, deploy the updated site using your existing Firebase Hosting workflow. The repository does not currently contain `firebase.json`, so run deployment from the directory where your existing Hosting configuration lives.

## Data layout

Each account stores one document at `users/{uid}`:
- `favorites`: array of game HTML paths
- `recentlyPlayed`: most recent game launches
- `settings`: user preferences
- `gameProgress`: game-specific save data

Existing browser favorites are merged into the account on the first successful sign-in. Existing local favorites are not deleted.

## Game progress integration

The shared `cloud-save.js` helper exposes `GrapefruitCloud.saveGameProgress(gameId, progress)` and `GrapefruitCloud.getGameProgress(gameId)`. Each game needs to call these methods at appropriate save/load points; games have different internal save formats, so automatic progress capture is not reliable. The helper is ready for those game-specific integrations.
