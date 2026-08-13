/**
 * Vercel Serverless Function: GET /api/health
 *
 * Health check endpoint to verify the backend is running and 
 * Spotify API credentials are properly configured.
 */
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  const credentialsConfigured = Boolean(clientId && clientSecret);

  let spotifyStatus = 'not_configured';
  if (credentialsConfigured) {
    try {
      const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
      const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': `Basic ${credentials}`
        },
        body: 'grant_type=client_credentials'
      });
      spotifyStatus = tokenRes.ok ? 'connected' : 'auth_failed';
    } catch {
      spotifyStatus = 'unreachable';
    }
  }

  return res.status(200).json({
    status: 'ok',
    service: 'TripTunes Backend API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    spotify: {
      credentialsConfigured,
      connectionStatus: spotifyStatus
    },
    endpoints: [
      'GET /api/health',
      'GET /api/spotify/token',
      'GET /api/spotify/playlist?id=PLAYLIST_ID',
      'GET /api/spotify/search?q=QUERY&limit=8',
      'GET /api/spotify/categories?categoryId=car-drive&limit=6'
    ]
  });
}
