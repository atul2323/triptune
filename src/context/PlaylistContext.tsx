import React, { createContext, useContext, useState, useEffect } from 'react';
import { Playlist, Song } from '../types';
import { PLAYLISTS } from '../data/playlists';

interface PlaylistContextType {
  favorites: string[];
  toggleFavorite: (playlistId: string) => void;
  isFavorite: (playlistId: string) => boolean;
  currentPlaylist: Playlist | null;
  currentSong: Song | null;
  isPlaying: boolean;
  playSong: (song: Song, playlist?: Playlist) => void;
  playPlaylist: (playlist: Playlist) => void;
  togglePlayPause: () => void;
  nextSong: () => void;
  prevSong: () => void;
  embedModalPlaylist: Playlist | null;
  setEmbedModalPlaylist: (playlist: Playlist | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const PlaylistContext = createContext<PlaylistContextType | undefined>(undefined);

const LOCAL_STORAGE_FAVS_KEY = 'triptunes_favorite_playlists';

export const PlaylistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_FAVS_KEY);
      return saved ? JSON.parse(saved) : ['bus-90s-bollywood', 'car-highway-bangers', 'travel-wanderlust-indie'];
    } catch {
      return ['bus-90s-bollywood', 'car-highway-bangers'];
    }
  });

  const [currentPlaylist, setCurrentPlaylist] = useState<Playlist | null>(PLAYLISTS[0]);
  const [currentSong, setCurrentSong] = useState<Song | null>(PLAYLISTS[0].sampleSongs?.[0] || null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [embedModalPlaylist, setEmbedModalPlaylist] = useState<Playlist | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_FAVS_KEY, JSON.stringify(favorites));
    } catch (e) {
      console.warn('Could not save favorites to localStorage:', e);
    }
  }, [favorites]);

  const toggleFavorite = (playlistId: string) => {
    setFavorites(prev => 
      prev.includes(playlistId) ? prev.filter(id => id !== playlistId) : [...prev, playlistId]
    );
  };

  const isFavorite = (playlistId: string) => favorites.includes(playlistId);

  const playPlaylist = (playlist: Playlist) => {
    setCurrentPlaylist(playlist);
    if (playlist.sampleSongs && playlist.sampleSongs.length > 0) {
      setCurrentSong(playlist.sampleSongs[0]);
    }
    setIsPlaying(true);
  };

  const playSong = (song: Song, playlist?: Playlist) => {
    if (playlist) {
      setCurrentPlaylist(playlist);
    }
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const togglePlayPause = () => {
    setIsPlaying(prev => !prev);
  };

  const nextSong = () => {
    if (!currentPlaylist || !currentPlaylist.sampleSongs || currentPlaylist.sampleSongs.length === 0) return;
    const songs = currentPlaylist.sampleSongs;
    const currentIndex = songs.findIndex(s => s.id === currentSong?.id);
    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentSong(songs[nextIndex]);
    setIsPlaying(true);
  };

  const prevSong = () => {
    if (!currentPlaylist || !currentPlaylist.sampleSongs || currentPlaylist.sampleSongs.length === 0) return;
    const songs = currentPlaylist.sampleSongs;
    const currentIndex = songs.findIndex(s => s.id === currentSong?.id);
    const prevIndex = (currentIndex - 1 + songs.length) % songs.length;
    setCurrentSong(songs[prevIndex]);
    setIsPlaying(true);
  };

  return (
    <PlaylistContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        currentPlaylist,
        currentSong,
        isPlaying,
        playSong,
        playPlaylist,
        togglePlayPause,
        nextSong,
        prevSong,
        embedModalPlaylist,
        setEmbedModalPlaylist,
        searchQuery,
        setSearchQuery
      }}
    >
      {children}
    </PlaylistContext.Provider>
  );
};

export const usePlaylist = () => {
  const context = useContext(PlaylistContext);
  if (!context) {
    throw new Error('usePlaylist must be used within a PlaylistProvider');
  }
  return context;
};
