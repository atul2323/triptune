/**
 * Vercel Serverless Function: GET /api/spotify/search?q=QUERY&limit=8
 *
 * Searches Spotify for playlists matching a query.
 * All Spotify authentication happens server-side.
 */
export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { q, limit = '8', type = 'playlist' } = req.query;

  if (!q) {
    return res.status(400).json({ error: 'Missing search query. Usage: /api/spotify/search?q=road+trip' });
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return res.status(503).json({ error: 'Spotify credentials not configured on server.' });
  }

  try {
    // Get access token
    const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
    const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': `Basic ${credentials}`
      },
      body: 'grant_type=client_credentials'
    });

    if (!tokenRes.ok) {
      return res.status(401).json({ error: 'Failed to authenticate with Spotify' });
    }

    const { access_token } = await tokenRes.json();

    // Search Spotify
    const searchUrl = new URL('https://api.spotify.com/v1/search');
    searchUrl.searchParams.set('q', q);
    searchUrl.searchParams.set('type', type);
    searchUrl.searchParams.set('limit', String(Math.min(parseInt(limit), 20)));

    const searchRes = await fetch(searchUrl.toString(), {
      headers: { Authorization: `Bearer ${access_token}` }
    });

    if (!searchRes.ok) {
      return res.status(searchRes.status).json({ error: `Spotify search error: ${searchRes.statusText}` });
    }

    const data = await searchRes.json();

    const playlists = (data.playlists?.items || []).map(item => ({
      id: item.id,
      title: item.name,
      description: item.description || '',
      image: item.images?.[0]?.url || '',
      songsCount: item.tracks?.total || 0,
      spotifyUrl: item.external_urls?.spotify || `https://open.spotify.com/playlist/${item.id}`,
      curator: item.owner?.display_name || 'Spotify',
      mood: 'Search Match',
      categoryId: 'travel'
    }));

    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');
    res.setHeader('Access-Control-Allow-Origin', '*');
    return res.status(200).json({ playlists, total: data.playlists?.total || 0 });
  } catch (err) {
    console.error('Search error:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
