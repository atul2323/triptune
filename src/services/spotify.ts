/**
 * TripTunes Spotify Service
 *
 * All Spotify API calls go through our own Vercel backend (/api/spotify/...)
 * so the Client Secret stays 100% server-side — never exposed in the browser.
 *
 * HOW IT WORKS:
 * - In Production (Vercel): calls /api/spotify/* which are serverless functions
 * - In Local Dev: falls back to mock data (since serverless functions don't
 *   run locally without `vercel dev`)
 *
 * TO USE WITH REAL DATA locally: run `npx vercel dev` instead of `npm run dev`
 */

import { Playlist, Song } from '../types';
import { PLAYLISTS } from '../data/playlists';

// Detects if we're in a Vercel/production environment
const IS_PRODUCTION = import.meta.env.PROD;
const API_BASE = IS_PRODUCTION ? '' : ''; // Same origin always works on Vercel

/**
 * Parses a Spotify URL to extract type & ID
 */
export function parseSpotifyUrl(url: string): {
  type: 'playlist' | 'track' | 'album' | 'artist' | null;
  id: string | null;
} {
  if (!url) return { type: null, id: null };
  try {
    if (url.startsWith('spotify:')) {
      const parts = url.split(':');
      return { type: parts[1] as any, id: parts[2] || null };
    }
    const parsed = new URL(url);
    const pathParts = parsed.pathname.split('/').filter(Boolean);
    if (pathParts.length >= 2) {
      return { type: pathParts[0] as any, id: pathParts[1] };
    }
  } catch {}
  return { type: null, id: null };
}

/**
 * Converts any Spotify playlist URL to an embed iframe URL
 */
export function getSpotifyEmbedUrl(url: string, theme: '0' | '1' = '0'): string {
  const { type, id } = parseSpotifyUrl(url);
  if (type && id) {
    return `https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=${theme}`;
  }
  return 'https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M?utm_source=generator&theme=0';
}

/**
 * Checks backend API health (works in production)
 */
export async function checkApiHealth(): Promise<{
  status: string;
  spotify: { credentialsConfigured: boolean; connectionStatus: string };
} | null> {
  try {
    const res = await fetch(`${API_BASE}/api/health`);
    if (res.ok) return res.json();
  } catch {}
  return null;
}

/**
 * Fetch a Spotify playlist's live metadata via the backend API.
 * Falls back to mock data if API is unavailable or not configured.
 */
export async function fetchLiveSpotifyPlaylist(
  playlistIdOrUrl: string
): Promise<Playlist | null> {
  const { id } = parseSpotifyUrl(playlistIdOrUrl);
  const playlistId = id || playlistIdOrUrl;

  // Try backend API first
  try {
    const res = await fetch(`${API_BASE}/api/spotify/playlist?id=${encodeURIComponent(playlistId)}`);
    if (res.ok) {
      const data = await res.json();
      return data as Playlist;
    }
  } catch {}

  // Fallback to local mock data
  return (
    PLAYLISTS.find(p => p.id === playlistId || p.spotifyUrl.includes(playlistId)) ||
    PLAYLISTS[0]
  );
}

/**
 * Search Spotify playlists via the backend API.
 * Returns empty array if API unavailable.
 */
export async function searchSpotifyPlaylists(query: string): Promise<Playlist[]> {
  if (!query.trim()) return [];

  try {
    const res = await fetch(
      `${API_BASE}/api/spotify/search?q=${encodeURIComponent(query)}&limit=8`
    );
    if (res.ok) {
      const data = await res.json();
      return (data.playlists || []) as Playlist[];
    }
  } catch {}

  // Fallback: search local mock data
  const q = query.toLowerCase();
  return PLAYLISTS.filter(
    p =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.mood.toLowerCase().includes(q)
  ).slice(0, 8);
}

/**
 * Fetch live playlists for a journey category via the backend API.
 * Falls back to local mock data.
 */
export async function fetchCategoryPlaylists(
  categoryId: string,
  limit = 6
): Promise<Playlist[]> {
  try {
    const res = await fetch(
      `${API_BASE}/api/spotify/categories?categoryId=${encodeURIComponent(categoryId)}&limit=${limit}`
    );
    if (res.ok) {
      const data = await res.json();
      if (data.playlists?.length > 0) {
        return data.playlists as Playlist[];
      }
    }
  } catch {}

  // Fallback to local mock data for category
  return PLAYLISTS.filter(p => p.categoryId === categoryId);
}
