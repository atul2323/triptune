import { Playlist } from '../types';

/**
 * TripTunes Curated Playlists
 * 
 * SPOTIFY URL INSTRUCTIONS FOR DEVELOPERS:
 * Replace the `spotifyUrl` property values below with your custom Spotify Playlist URLs.
 * Example Spotify Playlist URL format:
 * - https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M
 */
export const PLAYLISTS: Playlist[] = [
  // 🚌 BUS RIDE PLAYLISTS
  {
    id: 'bus-90s-bollywood',
    title: '90s Bollywood Classics',
    description: 'Timeless songs for a nostalgic window-seat journey across green landscapes.',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop',
    songsCount: 35,
    categoryId: 'bus-ride',
    mood: '90s Classics',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DXaBOhBxFc3Bw',
    curator: 'TripTunes Editorial',
    likesCount: 14200,
    isFeatured: true,
    sampleSongs: [
      { id: 'b1', title: 'Pehla Nasha', artist: 'Udit Narayan, Sadhana Sargam', album: 'Jo Jeeta Wohi Sikandar', duration: '4:47', coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/1' },
      { id: 'b2', title: 'Tujhe Dekha Toh', artist: 'Kumar Sanu, Lata Mangeshkar', album: 'DDLJ', duration: '5:02', coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/2' },
      { id: 'b3', title: 'Kuch Kuch Hota Hai', artist: 'Udit Narayan, Alka Yagnik', album: 'Kuch Kuch Hota Hai', duration: '4:56', coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/3' }
    ]
  },
  {
    id: 'bus-window-seat-indie',
    title: 'Window Seat Acoustic',
    description: 'Soft indie folk and chill acoustic acoustic melodies as the highway rolls by.',
    image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=800&auto=format&fit=crop',
    songsCount: 42,
    categoryId: 'bus-ride',
    mood: 'Nostalgic',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX4E3UdUs7fUx',
    curator: 'Indie Wanderer',
    likesCount: 9800,
    sampleSongs: [
      { id: 'b4', title: 'Choo Lo', artist: 'The Local Train', album: 'Aalas Ka Pedh', duration: '3:54', coverUrl: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/4' },
      { id: 'b5', title: 'Kasoor', artist: 'Prateek Kuhad', album: 'Kasoor', duration: '3:17', coverUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/5' }
    ]
  },
  {
    id: 'bus-old-melodies',
    title: 'Golden Era Melodies',
    description: 'Kishore Kumar, RD Burman and Mohammed Rafi classics for peaceful long rides.',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop',
    songsCount: 50,
    categoryId: 'bus-ride',
    mood: 'Old Bollywood',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DWVqJ7wTj80q8',
    curator: 'Retro Beats',
    likesCount: 18500,
    sampleSongs: [
      { id: 'b6', title: 'Yeh Shaam Mastani', artist: 'Kishore Kumar', album: 'Kati Patang', duration: '4:35', coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/6' }
    ]
  },
  {
    id: 'bus-relaxing-tunes',
    title: 'Long Distance Unwind',
    description: 'Calm ambient instrumentals and soft vocals for resting on state bus trips.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
    songsCount: 28,
    categoryId: 'bus-ride',
    mood: 'Relaxing',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX3Ogo9pFvBkY',
    curator: 'TripTunes Relaxation',
    likesCount: 6400,
    sampleSongs: [
      { id: 'b7', title: 'Ocean Eyes', artist: 'Billie Eilish', album: 'Don\'t Smile at Me', duration: '3:20', coverUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/7' }
    ]
  },

  // 🚗 CAR DRIVE PLAYLISTS
  {
    id: 'car-highway-bangers',
    title: 'Expressway Highway Hits',
    description: 'High-energy tracks and bass-boosted hits made for wide-open lanes.',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop',
    songsCount: 40,
    categoryId: 'car-drive',
    mood: 'High Energy',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX4eRPd9frC1m',
    curator: 'TripTunes Editorial',
    likesCount: 22100,
    isFeatured: true,
    sampleSongs: [
      { id: 'c1', title: 'Ilahi', artist: 'Arijit Singh', album: 'Yeh Jawaani Hai Deewani', duration: '3:48', coverUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/8' },
      { id: 'c2', title: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours', duration: '3:20', coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/9' }
    ]
  },
  {
    id: 'car-punjabi-roadtrip',
    title: 'Punjabi Drive Anthems',
    description: 'Bhangra beats, AP Dhillon, Diljit & Sidhu Moosewala for maximum volume.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop',
    songsCount: 32,
    categoryId: 'car-drive',
    mood: 'Punjabi',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX4Wv2ToL1A94',
    curator: 'Desi Drivers',
    likesCount: 31000,
    sampleSongs: [
      { id: 'c3', title: 'Excuses', artist: 'AP Dhillon, Gurinder Gill', album: 'Excuses', duration: '2:56', coverUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/10' },
      { id: 'c4', title: 'GOAT', artist: 'Diljit Dosanjh', album: 'G.O.A.T.', duration: '3:43', coverUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/11' }
    ]
  },
  {
    id: 'car-bollywood-party',
    title: 'Bollywood Road Trip Hits',
    description: 'Catchy Hindi chartbusters that get everyone singing in unison.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop',
    songsCount: 45,
    categoryId: 'car-drive',
    mood: 'Bollywood Hits',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX0XUfTFmBDM0',
    curator: 'Bollywood Pulse',
    likesCount: 19400,
    sampleSongs: [
      { id: 'c5', title: 'Dil Chahta Hai', artist: 'Shankar Mahadevan', album: 'Dil Chahta Hai', duration: '5:11', coverUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/12' }
    ]
  },

  // 🏔️ TRAVEL PLAYLISTS
  {
    id: 'travel-wanderlust-indie',
    title: 'Wanderlust Acoustic & Indie',
    description: 'Heartwarming acoustic arrangements for mountain road trips & nature escapes.',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800&auto=format&fit=crop',
    songsCount: 38,
    categoryId: 'travel',
    mood: 'Scenic',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX1cR6n24jQ1r',
    curator: 'TripTunes Editorial',
    likesCount: 16700,
    isFeatured: true,
    sampleSongs: [
      { id: 't1', title: 'Safarnama', artist: 'Lucky Ali', album: 'Tamasha', duration: '4:11', coverUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/13' },
      { id: 't2', title: 'Patakha Guddi', artist: 'Nooran Sisters', album: 'Highway', duration: '4:45', coverUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/14' }
    ]
  },
  {
    id: 'travel-scenic-mountains',
    title: 'Himalayan Breeze & Chill',
    description: 'Atmospheric acoustic guitars and breezy synth melodies for valley views.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop',
    songsCount: 30,
    categoryId: 'travel',
    mood: 'Chill',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX2Nc3B604R44',
    curator: 'Alpine Soundscapes',
    likesCount: 11200,
    sampleSongs: [
      { id: 't3', title: 'Yun Hi Chala Chal', artist: 'Udit Narayan, Hariharan', album: 'Swades', duration: '7:28', coverUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/15' }
    ]
  },
  {
    id: 'travel-adventure-vibes',
    title: 'Epic Adventure Soundtracks',
    description: 'Uplifting indie pop, folk rock and motivational sounds for trekking & camping.',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop',
    songsCount: 45,
    categoryId: 'travel',
    mood: 'Adventure',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX9uKNf5j0U27',
    curator: 'Explorer Core',
    likesCount: 14900,
    sampleSongs: [
      { id: 't4', title: 'Roobaroo', artist: 'A.R. Rahman', album: 'Rang De Basanti', duration: '4:42', coverUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/16' }
    ]
  },

  // 👨‍👩‍👧‍👦 FAMILY TRIP PLAYLISTS
  {
    id: 'family-all-generations',
    title: 'Family Road Trip Mix',
    description: 'Clean, cheerful tracks loved by kids, parents, and grandparents alike.',
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop',
    songsCount: 48,
    categoryId: 'family-trip',
    mood: 'Family Friendly',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DXdPec7aLTmlC',
    curator: 'TripTunes Editorial',
    likesCount: 15300,
    isFeatured: true,
    sampleSongs: [
      { id: 'f1', title: 'Khaabon Ke Parindey', artist: 'Mohit Chauhan', album: 'ZNMD', duration: '4:13', coverUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/17' },
      { id: 'f2', title: 'Give Me Some Sunshine', artist: 'Suraj Jagan, Sharman Joshi', album: '3 Idiots', duration: '4:07', coverUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/18' }
    ]
  },
  {
    id: 'family-retro-evergreens',
    title: 'Evergreen 70s & 80s Gold',
    description: 'Classic tracks for family singalongs and nostalgic storytelling.',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=800&auto=format&fit=crop',
    songsCount: 52,
    categoryId: 'family-trip',
    mood: 'Bollywood Classics',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DWXs6E8N6x17B',
    curator: 'Generations United',
    likesCount: 20100,
    sampleSongs: [
      { id: 'f3', title: 'Musafir Hoon Yaaro', artist: 'Kishore Kumar', album: 'Parichay', duration: '3:10', coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/19' }
    ]
  },

  // 🌙 NIGHT DRIVE PLAYLISTS
  {
    id: 'night-midnight-synth',
    title: 'Midnight Highway Synth & Chill',
    description: 'Atmospheric synthwave, deep bass lines and hypnotic nocturnal melodies.',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    songsCount: 36,
    categoryId: 'night-drive',
    mood: 'Lo-Fi & Synth',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DXdLEN7aqioXM',
    curator: 'TripTunes Editorial',
    likesCount: 28400,
    isFeatured: true,
    sampleSongs: [
      { id: 'n1', title: 'Nightcall', artist: 'Kavinsky', album: 'Drive OST', duration: '4:19', coverUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/20' },
      { id: 'n2', title: 'Aaoge Jab Tum', artist: 'Rashid Khan', album: 'Jab We Met', duration: '5:55', coverUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/21' }
    ]
  },
  {
    id: 'night-soothing-arjit',
    title: 'Late Night Soul Melodies',
    description: 'Soulful acoustic ballads, unplugged sessions & soothing midnight vocals.',
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=800&auto=format&fit=crop',
    songsCount: 40,
    categoryId: 'night-drive',
    mood: 'Chill Vibe',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M',
    curator: 'Midnight Owls',
    likesCount: 19800,
    sampleSongs: [
      { id: 'n3', title: 'Tum Se Hi', artist: 'Mohit Chauhan', album: 'Jab We Met', duration: '5:23', coverUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/22' }
    ]
  },

  // 🥳 FRIENDS TRIP PLAYLISTS
  {
    id: 'friends-party-bangers',
    title: 'Squad Road Trip Bangers',
    description: 'Unapologetic bangers, EDM drops, and party pop for wild road trip memories.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop',
    songsCount: 44,
    categoryId: 'friends-trip',
    mood: 'Dance Beats',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX0b1hY1yq5ev',
    curator: 'TripTunes Editorial',
    likesCount: 26500,
    isFeatured: true,
    sampleSongs: [
      { id: 'fr1', title: 'Sooraj Dooba Hain', artist: 'Arijit Singh, Aditi Singh Sharma', album: 'Roy', duration: '4:24', coverUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/23' },
      { id: 'fr2', title: 'Subha Hon Na De', artist: 'Mika Singh, Shefali Alvares', album: 'Desi Boyz', duration: '4:47', coverUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/24' }
    ]
  },
  {
    id: 'friends-sing-along-pop',
    title: 'Ultimate Car Singalongs',
    description: 'Pop anthems with catchy choruses where every passenger knows all the words.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop',
    songsCount: 38,
    categoryId: 'friends-trip',
    mood: 'Sing Along',
    spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DXaXB8fQg7x62',
    curator: 'Road Trip Squad',
    likesCount: 17300,
    sampleSongs: [
      { id: 'fr3', title: 'Senorita', artist: 'Farhan Akhtar, Hrithik Roshan, Abhay Deol', album: 'ZNMD', duration: '3:51', coverUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=200&auto=format&fit=crop', spotifyUrl: 'https://open.spotify.com/track/25' }
    ]
  }
];
