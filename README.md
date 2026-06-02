# helloworld

A small Firebase-backed notes app with role-based access control, audit logging, and an Express dev server that injects Firebase config at runtime.

> **Project name:** `helloworld` (no relation to the classic demo app — this is the actual project name)

## ✨ Features

- 🔐 **Firebase Authentication** — email/password sign-in
- 👥 **Role-based access control** — `user` and `admin` custom claims
- 📝 **Per-user notes** — owner-only read/write/delete (Firestore rules)
- 📋 **Immutable audit logs** — every privileged action is recorded
- 🚀 **Express dev server** — serves the static frontend and injects Firebase web config from environment variables at runtime (no keys in the client bundle)
- 🔥 **Firebase Hosting** ready — `firebase deploy` works out of the box

## 🧱 Tech stack

| Layer        | Technology                  |
| ------------ | --------------------------- |
| Frontend     | Vanilla HTML/CSS/JS + Vite  |
| Auth / DB    | Firebase Auth + Firestore   |
| Server       | Node.js + Express           |
| Hosting      | Firebase Hosting            |
| Admin SDK    | `firebase-admin` (scripts)  |

## 📁 Project structure

```
helloworld/
├── public/                  # Static frontend (deployed to Firebase Hosting)
│   ├── index.html           # Main app UI
│   ├── 404.html             # Not-found page
│   └── config.js            # Served at runtime by Express — never committed
├── index.html               # Dev entry served by Express at /
├── server.js                # Express dev server (config injection + static files)
├── build-config.js          # Vite pre-build hook (writes a .env-derived file)
├── vite.config.js           # Vite config
├── firebase.json            # Firebase Hosting + Firestore config
├── firestore.rules          # Security rules
├── firestore.indexes.json   # Firestore composite indexes
├── .firebaserc              # Firebase project alias
├── .env.example             # Template for required env vars
├── package.json
└── .gitignore
```

## 🚀 Getting started

### 1. Prerequisites

- Node.js 18+
- A Firebase project (free Spark tier is fine)
- Firebase CLI (optional, for deploys): `npm i -g firebase-tools`

### 2. Install

```bash
npm install
```

### 3. Configure environment

Copy the example file and fill in your Firebase web app config:

```bash
cp .env.example .env
```

Then edit `.env`:

```dotenv
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_MEASUREMENT_ID=...
```

> Get these from **Firebase Console → Project Settings → Your apps → Web app → Config**.

### 4. Run the dev server

```bash
npm run dev
```

Open <http://localhost:3000>.

### 5. Build for production

```bash
npm run build
```

The build runs `build-config.js` first, which reads `.env` and produces a runtime config that Express serves to the browser at `/config.js`. No secrets are bundled into the static files.

## 🔒 Security model

### Frontend

The browser never sees any service-account key. It only receives the public Firebase **web** config (API key, project ID, etc.) at runtime from `/config.js`. Real authorization is enforced by Firestore rules + Firebase Auth tokens.

### Firestore rules

See [firestore.rules](firestore.rules). Summary:

- `notes/{noteId}` — owner-only. `request.auth.uid` must match `userId`.
- `audit_logs/{logId}` — anyone signed in can **create** (append-only), but only `admin` role can **read**.
- Everything else — **deny by default**.

### Admin scripts (local-only)

Scripts in the project root (`onboard-user.js`, `set-roles.js`, etc.) use the **Firebase Admin SDK** with a service account key. They are intended to be run by an operator on their own machine, not deployed.

These scripts are gitignored and should be removed from any git history before pushing. If you've already pushed them, **rotate the service account key in the Firebase Console immediately**.

## 🛠 NPM scripts

| Command          | What it does                                  |
| ---------------- | --------------------------------------------- |
| `npm run dev`    | Build config + start Vite + Express dev server |
| `npm run build`  | Build config + production Vite build           |
| `npm run preview`| Preview the production build locally           |

## ☁️ Deployment

```bash
npm run build
firebase deploy
```

This deploys:

- The `public/` folder to **Firebase Hosting**
- `firestore.rules` to **Cloud Firestore**
- `firestore.indexes.json` to **Cloud Firestore**

## 📝 License

Private project — all rights reserved.
