export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  coverUrl: string;
  spotifyUrl: string;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  image: string;
  songsCount: number;
  categoryId: string;
  mood: string;
  spotifyUrl: string;
  spotifyUri?: string;
  curator?: string;
  likesCount?: number;
  sampleSongs?: Song[];
  isFeatured?: boolean;
}

export interface JourneyCategory {
  id: string;
  name: string;
  icon: string; // Emoji
  lucideIconName: string;
  tagline: string;
  description: string;
  heroImage: string;
  accentGradient: string;
  moods: string[];
}
