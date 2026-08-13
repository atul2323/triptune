# 🎧 TripTunes - Travel-Focused Music Discovery

> *"Every journey deserves its own soundtrack."*

TripTunes is a modern, responsive web application designed for travel-focused music discovery. Users choose their journey type (Bus Ride, Car Drive, Travel, Family Trip, Night Drive, Friends Trip) and discover curated Spotify playlists matching their travel vibe.

---

## 🔑 Where to Put Your Spotify API Credentials

You can place your Spotify API credentials directly in the `.env` file located in the root of the project:

### 📂 File Location:
`C:\Users\KIIT\.gemini\antigravity\scratch\triptunes\.env`

### 📝 Step-by-Step Instructions:

1. Go to the **[Spotify Developer Dashboard](https://developer.spotify.com/dashboard)** and log in.
2. Click **Create App** (e.g. App Name: `TripTunes`).
3. Copy your **Client ID** and **Client Secret**.
4. Open the `.env` file in the project folder and paste your keys:
   ```env
   VITE_SPOTIFY_CLIENT_ID=your_actual_spotify_client_id_here
   VITE_SPOTIFY_CLIENT_SECRET=your_actual_spotify_client_secret_here
   ```
5. Save the `.env` file and restart your Vite server (`npm run dev`).

---

## ⚙️ How the Spotify API Integration Works

- **With API Keys**: The service module at `src/services/spotify.ts` automatically requests a bearer access token from `https://accounts.spotify.com/api/token` using the Client Credentials Flow and fetches live playlists and search results from `api.spotify.com/v1`.
- **Without API Keys (Fallback)**: If `.env` keys are empty or not configured, TripTunes seamlessly operates using the rich local mock playlist dataset (`src/data/playlists.ts`).

---

## 🚀 How to Run the Project

```bash
# 1. Navigate to project directory
cd triptunes

# 2. Install dependencies (if not already installed)
npm install

# 3. Start local development server
npm run dev
```

Open your browser at `http://localhost:3000`.

---

## 🎵 Customizing Playlist URLs

To update playlist links or add your own Spotify playlists, edit `src/data/playlists.ts`:

```typescript
{
  id: 'my-playlist',
  title: 'Highway Anthems',
  description: 'Great songs for long drives.',
  image: 'https://images.unsplash.com/...',
  songsCount: 25,
  categoryId: 'car-drive',
  mood: 'High Energy',
  spotifyUrl: 'https://open.spotify.com/playlist/YOUR_PLAYLIST_ID', // 👈 Put your Spotify playlist URL here
}
```
