/**
 * Vercel Serverless Function: GET /api/spotify/playlist?id=PLAYLIST_ID
 *
 * Fetches full playlist metadata from Spotify Web API.
 * Uses server-side token — Client Secret never exposed to browser.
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

  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: 'Missing playlist id query parameter. Usage: /api/spotify/playlist?id=PLAYLIST_ID' });
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return res.status(503).json({ error: 'Spotify credentials not configured on server.' });
  }

  try {
    // Step 1: Get access token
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

    // Step 2: Fetch playlist
    const playlistRes = await fetch(
      `https://api.spotify.com/v1/playlists/${encodeURIComponent(id)}`,
      { headers: { Authorization: `Bearer ${access_token}` } }
    );

    if (!playlistRes.ok) {
      return res.status(playlistRes.status).json({
        error: `Spotify API error: ${playlistRes.statusText}`,
        spotifyStatus: playlistRes.status
      });
    }

    const data = await playlistRes.json();

    // Normalize response shape
    const playlist = {
      id: data.id,
      title: data.name,
      description: data.description || '',
      image: data.images?.[0]?.url || '',
      songsCount: data.tracks?.total || 0,
      spotifyUrl: data.external_urls?.spotify || `https://open.spotify.com/playlist/${data.id}`,
      spotifyUri: data.uri,
      curator: data.owner?.display_name || 'Spotify',
      likesCount: data.followers?.total || 0,
      sampleSongs: (data.tracks?.items || []).slice(0, 10).map((item, idx) => ({
        id: item.track?.id || `t${idx}`,
        title: item.track?.name || 'Unknown',
        artist: (item.track?.artists || []).map(a => a.name).join(', '),
        album: item.track?.album?.name || '',
        duration: formatDuration(item.track?.duration_ms || 0),
        coverUrl: item.track?.album?.images?.[0]?.url || '',
        spotifyUrl: item.track?.external_urls?.spotify || ''
      }))
    };

    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');
    res.setHeader('Access-Control-Allow-Origin', '*');
    return res.status(200).json(playlist);
  } catch (err) {
    console.error('Playlist fetch error:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

function formatDuration(ms) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}
