/**
 * Vercel Serverless Function: GET /api/spotify/categories?categoryId=car-drive
 *
 * Returns mock or live playlists for a given journey category.
 * Optionally fetches from Spotify API when credentials are configured.
 */

// Journey category → Spotify search terms mapping
const CATEGORY_SEARCH_MAP = {
  'bus-ride': 'nostalgic bollywood window seat long journey',
  'car-drive': 'car drive road trip bollywood punjabi',
  'travel': 'travel adventure indie scenic acoustic',
  'family-trip': 'family bollywood classics feel good',
  'night-drive': 'night drive lo-fi synthwave midnight chill',
  'friends-trip': 'party friends road trip dance hits'
};

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { categoryId = 'car-drive', limit = '6' } = req.query;

  const searchQuery = CATEGORY_SEARCH_MAP[categoryId] || 'road trip music';

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return res.status(503).json({
      error: 'Spotify credentials not configured',
      hint: 'Add SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in Vercel Environment Variables'
    });
  }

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

    if (!tokenRes.ok) {
      return res.status(401).json({ error: 'Failed to authenticate with Spotify' });
    }

    const { access_token } = await tokenRes.json();

    const searchUrl = new URL('https://api.spotify.com/v1/search');
    searchUrl.searchParams.set('q', searchQuery);
    searchUrl.searchParams.set('type', 'playlist');
    searchUrl.searchParams.set('limit', String(Math.min(parseInt(limit), 12)));

    const searchRes = await fetch(searchUrl.toString(), {
      headers: { Authorization: `Bearer ${access_token}` }
    });

    if (!searchRes.ok) {
      return res.status(searchRes.status).json({ error: 'Spotify API error' });
    }

    const data = await searchRes.json();

    const playlists = (data.playlists?.items || []).filter(Boolean).map(item => ({
      id: item.id,
      title: item.name,
      description: item.description || '',
      image: item.images?.[0]?.url || '',
      songsCount: item.tracks?.total || 0,
      spotifyUrl: item.external_urls?.spotify,
      curator: item.owner?.display_name || 'Spotify',
      categoryId,
      mood: 'Live from Spotify'
    }));

    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');
    res.setHeader('Access-Control-Allow-Origin', '*');
    return res.status(200).json({ categoryId, playlists });
  } catch (err) {
    console.error('Categories fetch error:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
