/**
 * Vercel Serverless Function: GET /api/spotify/token
 *
 * Fetches a Spotify access token using Client Credentials Flow.
 * Client Secret stays 100% server-side — never exposed to the browser.
 *
 * Environment variables required (set in Vercel Dashboard):
 *   SPOTIFY_CLIENT_ID
 *   SPOTIFY_CLIENT_SECRET
 */
export default async function handler(req, res) {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return res.status(503).json({
      error: 'Spotify API credentials not configured',
      hint: 'Add SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to your Vercel Environment Variables'
    });
  }

  try {
    const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

    const response = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': `Basic ${credentials}`
      },
      body: 'grant_type=client_credentials'
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Spotify token error:', errorText);
      return res.status(response.status).json({ error: 'Failed to get Spotify access token' });
    }

    const data = await response.json();

    // Cache for 50 minutes (tokens last 60 min)
    res.setHeader('Cache-Control', 's-maxage=3000, stale-while-revalidate');
    res.setHeader('Access-Control-Allow-Origin', '*');

    return res.status(200).json({
      access_token: data.access_token,
      expires_in: data.expires_in
    });
  } catch (error) {
    console.error('Token fetch error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
