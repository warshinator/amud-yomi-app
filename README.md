# ✡ Amud Yomi Companion

A mobile-first React app for tracking your daily Amud Yomi learning, with live Sefaria text and tzuras hadaf viewing.

## Features

- **Tab 1 — Today's Amud**: Shows your current amud (first unchecked), mesechta in Hebrew + English, progress bar, and a scrollable checklist of recent/upcoming amudim
- **Tab 2 — Daf Viewer**: Toggle between tzuras hadaf (e-daf.com) scrolled to your amud side, and a Mesivta-style view with Hebrew Gemara + Rashi + English from Sefaria
- **Tab 3 — Calendar**: Full monthly calendar scrollable across all of Shas, with darker pastel = unchecked, lighter pastel + green check overlay = completed
- **Smart "Today"**: Today's amud = first unchecked amud. Auto-advances at midnight. Check off any amud freely (ahead or behind)
- **Persisted**: All completion data saved in localStorage

## Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser (or on your phone via local network).

### Build for Production

```bash
npm run build
```

Output goes to `dist/` — deploy to any static host.

## Deploy to GitHub Pages

1. Create a GitHub repo and push this code
2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```
3. Add to `package.json` scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```
4. Add to `vite.config.js`:
```js
base: '/YOUR-REPO-NAME/'
```
5. Run:
```bash
npm run deploy
```

## Deploy to Vercel (Recommended — easier)

1. Push to GitHub
2. Go to vercel.com → Import project → select your repo
3. Framework: Vite. Build command: `npm run build`. Output: `dist`
4. Deploy — gets a free URL instantly, auto-deploys on every push

## Deploy to Netlify

1. Push to GitHub
2. New site → Import from GitHub → Build command: `npm run build`, publish dir: `dist`
3. Done

## Data Sources

- **Gemara text + Rashi + English**: [Sefaria.org API](https://www.sefaria.org/api/docs) (free, open)
- **Tzuras HaDaf images**: [e-daf.com](https://www.e-daf.com)
- **Schedule**: Official Amud Yomi cycle, starting Berachos 2a on May 23, 2026

## Schedule

Full Talmud Bavli (37 mesechtos), one amud per day. The official Amud Yomi cycle covers all of Shas — roughly 5+ years of daily learning.

## Notes

- Sefaria Rashi commentary availability varies by daf
- e-daf.com images require internet connection; a fallback link is shown if unavailable
- localStorage means completion data is per-device; for cross-device sync you'd need a backend
