# RecallPath

**Read it. Recall it. Keep it.**

RecallPath is an iPhone-first Progressive Web App for remembering what you read. It uses retrieval practice, spaced review (FSRS), self-explanation, and daily readiness habits. It does not claim to raise IQ or treat a medical condition.

**Live app:** [https://yodamaster4.github.io/Recall-Pathways/](https://yodamaster4.github.io/Recall-Pathways/)

## GitHub Pages

This repository deploys to GitHub Pages from GitHub Actions.

1. Open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually). The site is published at `https://yodamaster4.github.io/Recall-Pathways/`.

The Vite `base` is `/Recall-Pathways/`, so assets, the web app manifest, and the service worker all resolve under that project path.

## iPhone Home Screen (offline)

1. Open [https://yodamaster4.github.io/Recall-Pathways/](https://yodamaster4.github.io/Recall-Pathways/) in **Safari**.
2. Wait for the first full load so the service worker can cache the app shell and scripts.
3. Tap **Share → Add to Home Screen**.
4. Launch RecallPath from the Home Screen icon. After that first online visit, the app shell, all four tabs, reading passages, FSRS reviews, the breathing pacer, and local IndexedDB progress work offline, including Airplane Mode.

On iPhone, Home Screen install also gives more durable on-device storage than a Safari tab.

## Run locally

```bash
npm install
npm run dev
```

Dev and preview both serve the app at `http://localhost:5173/Recall-Pathways/` (preview uses port `4173`).

Production build:

```bash
npm run build
npm run preview
```

Then open `http://localhost:4173/Recall-Pathways/`.

## What is on the device

All progress lives in IndexedDB on the phone. Use **Ready → Export JSON** and **Import JSON** so a backup exists outside the browser.

## Honest framing

- Drill scores describe that drill.
- Sleep and movement charts are personal patterns, not proof of cause.
- Breathing, reframes, and journaling are self-help supports. In the US, call or text 988 in a crisis.
