# 🎵 TripTunes — Vercel Deployment Guide

## What Was Built

### Backend (Vercel Serverless Functions)
Located in `api/` — these run server-side on Vercel:

| Endpoint | Description |
|---|---|
| `GET /api/health` | Health check + credential verification |
| `GET /api/spotify/token` | Get server-side Spotify access token |
| `GET /api/spotify/playlist?id=ID` | Fetch playlist metadata |
| `GET /api/spotify/search?q=QUERY` | Search Spotify playlists |
| `GET /api/spotify/categories?categoryId=car-drive` | Fetch playlists for a journey type |

> **Security**: Your `SPOTIFY_CLIENT_SECRET` lives only on the server — it's **never sent to the browser**.

---

## Step 1 — Get Spotify API Keys

1. Go to [https://developer.spotify.com/dashboard](https://developer.spotify.com/dashboard)
2. Log in → click **"Create App"**
3. Fill in:
   - App name: `TripTunes`
   - Redirect URI: `https://your-app.vercel.app` (use your actual domain)
4. Copy your **Client ID** and **Client Secret**

---

## Step 2 — Push Code to GitHub

```bash
cd C:\Users\KIIT\.gemini\antigravity\scratch\triptunes

# Initialize git (if not done)
git init
git add .
git commit -m "TripTunes with Vercel backend"

# Create a GitHub repo at github.com then:
git remote add origin https://github.com/YOUR_USERNAME/triptunes.git
git push -u origin main
```

---

## Step 3 — Deploy to Vercel

### Option A: Vercel Dashboard (Easiest)
1. Go to [https://vercel.com](https://vercel.com) → **"Add New Project"**
2. Import your GitHub repo (`triptunes`)
3. Vercel auto-detects Vite — settings should be:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run vercel-build`
   - **Output Directory**: `dist`
4. Click **"Environment Variables"** and add:
   - `SPOTIFY_CLIENT_ID` = your_client_id
   - `SPOTIFY_CLIENT_SECRET` = your_client_secret
5. Click **"Deploy"** ✅

### Option B: Vercel CLI
```bash
npx vercel --yes
# Follow prompts. Then add env vars:
npx vercel env add SPOTIFY_CLIENT_ID
npx vercel env add SPOTIFY_CLIENT_SECRET
npx vercel --prod
```

---

## Step 4 — Verify Deployment

After deployment visit:
- `https://your-app.vercel.app` — Main app
- `https://your-app.vercel.app/api/health` — Should return:
  ```json
  {
    "status": "ok",
    "spotify": { "credentialsConfigured": true, "connectionStatus": "connected" }
  }
  ```

---

## Local Development with Backend

To run the serverless functions locally:
```bash
# Install Vercel CLI
npm i -g vercel

# Run locally (includes API routes)
npx vercel dev
```
Or for frontend-only dev (mock data fallback):
```bash
npm run dev
```

---

## Project Structure

```
triptunes/
├── api/                         ← Backend (Vercel Serverless Functions)
│   ├── health.js                ← GET /api/health
│   └── spotify/
│       ├── token.js             ← GET /api/spotify/token
│       ├── playlist.js          ← GET /api/spotify/playlist?id=...
│       ├── search.js            ← GET /api/spotify/search?q=...
│       └── categories.js        ← GET /api/spotify/categories?categoryId=...
├── src/                         ← React Frontend
│   ├── services/spotify.ts      ← Calls /api/* (never touches Spotify directly)
│   └── ...
├── vercel.json                  ← Vercel routing config
└── .env.example                 ← Template — copy to .env with real keys
```
