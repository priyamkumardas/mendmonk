# MendMonk

One calm day at a time. MendMonk helps people who have just been through a breakup with a
30-day path of small daily steps, a mood check-in, and a calendar that shows how far they've come.

## What's in v1

- **Onboarding**: name (optional) and when it ended. People further along skip ahead to the right stage.
- **Today**: the day's 4 small steps from a 30-day program (Survive → Rebuild → Grow), a mood check-in and a private note.
- **Calendar**: month view with check-ins and moods, current streak, total days, and details for any past day.
- **Rough moment**: always-visible button with quick coping exercises and helpline links.
- **Storage**: works with no setup by saving to the browser. When Firebase is configured it signs people in
  anonymously and syncs to Firestore (`users/{uid}` and `users/{uid}/days/{date}`), locked down by `firestore.rules`.

## Stack

Vite + React + TypeScript, Firebase (Auth, Firestore, Hosting), Vitest.

## Run locally

```bash
npm install
npm run dev     # http://localhost:5173
npm test
npm run build
```

## Connect Firebase (project `mendmonk`)

1. In the Firebase console, open **Project settings → General → Your apps** and add a **Web app**. Copy its `apiKey` and `appId`.
2. Enable **Authentication → Sign-in method → Anonymous**, and create a **Firestore** database.
3. Copy `.env.example` to `.env.local` and fill in the values.
4. Deploy the security rules: `npx firebase-tools deploy --only firestore:rules`.

These web config values are not secrets; access is controlled by the Firestore rules.

## Deploying to Firebase Hosting

The GitHub Actions workflow tests and builds every PR. On pushes to `main` it deploys to Firebase Hosting
once these are set in the repo's **Settings → Secrets and variables → Actions**:

- Secret `FIREBASE_SERVICE_ACCOUNT`: JSON key for a service account with the *Firebase Hosting Admin* role.
  (Or run `npx firebase-tools init hosting:github`, which creates it for you.)
- Variables `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID`.

Without the secret, the deploy step is skipped and nothing fails.
