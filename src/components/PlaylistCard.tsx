import React from 'react';
import { Playlist } from '../types';
import { Heart, Play, ExternalLink, Music, Disc } from 'lucide-react';
import { SpotifyIcon } from './SpotifyIcon';
import { usePlaylist } from '../context/PlaylistContext';

interface PlaylistCardProps {
  playlist: Playlist;
}

export const PlaylistCard: React.FC<PlaylistCardProps> = ({ playlist }) => {
  const { isFavorite, toggleFavorite, playPlaylist, currentPlaylist, isPlaying, togglePlayPause, setEmbedModalPlaylist } = usePlaylist();
  
  const fav = isFavorite(playlist.id);
  const isCurrentPlaying = currentPlaylist?.id === playlist.id && isPlaying;

  const handleHeartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(playlist.id);
  };

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentPlaylist?.id === playlist.id) {
      togglePlayPause();
    } else {
      playPlaylist(playlist);
    }
  };

  const handleOpenSpotify = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(playlist.spotifyUrl, '_blank', 'noopener,noreferrer');
  };

  const handleOpenEmbedModal = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEmbedModalPlaylist(playlist);
  };

  return (
    <div className="group glass-card glass-card-hover rounded-3xl p-4 flex flex-col justify-between h-full relative border border-slate-800 transition-all duration-300">
      
      {/* Top Image Container */}
      <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 shadow-lg">
        <img
          src={playlist.image}
          alt={playlist.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

        {/* Favorite Heart Button */}
        <button
          onClick={handleHeartClick}
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all duration-200 shadow-md ${
            fav
              ? 'bg-rose-500 text-white shadow-rose-500/30 scale-110'
              : 'bg-dark-900/60 text-slate-300 hover:text-white hover:bg-dark-900/90'
          }`}
          aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
        </button>

        {/* Mood Badge */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-dark-900/75 backdrop-blur-md text-[11px] font-semibold text-slate-200 border border-slate-700/60">
          {playlist.mood}
        </span>

        {/* Play Overlay Button */}
        <button
          onClick={handlePlayClick}
          className={`absolute bottom-3 right-3 p-3.5 rounded-full shadow-xl transition-all duration-300 ${
            isCurrentPlaying
              ? 'bg-brand-500 text-white scale-100'
              : 'bg-brand-500/90 hover:bg-brand-500 text-white opacity-90 group-hover:opacity-100 scale-95 group-hover:scale-105 shadow-brand-500/30'
          }`}
          aria-label={isCurrentPlaying ? 'Pause playlist' : 'Play playlist'}
        >
          <Play className={`w-5 h-5 fill-current ${isCurrentPlaying ? '' : 'translate-x-0.5'}`} />
        </button>

        {/* Track Count Pill */}
        <span className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-dark-900/80 backdrop-blur-md text-xs text-slate-300 font-medium">
          <Music className="w-3.5 h-3.5 text-brand-400" />
          {playlist.songsCount} songs
        </span>
      </div>

      {/* Playlist Content */}
      <div className="flex-1 flex flex-col justify-between space-y-3">
        <div>
          <h4 className="text-lg font-bold text-white tracking-tight group-hover:text-brand-300 transition-colors line-clamp-1 mb-1">
            {playlist.title}
          </h4>
          <p className="text-slate-300 text-xs leading-relaxed line-clamp-2">
            {playlist.description}
          </p>
        </div>

        {/* Curator & Action Buttons */}
        <div className="pt-3 border-t border-slate-800/80 space-y-2">
          {playlist.curator && (
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Curated by <strong className="text-slate-300 font-medium">{playlist.curator}</strong></span>
              {playlist.likesCount && (
                <span>❤️ {(playlist.likesCount / 1000).toFixed(1)}k</span>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            {/* Open in Spotify Button */}
            <button
              onClick={handleOpenSpotify}
              className="w-full py-2 px-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-200"
              title="Open directly in Spotify application or browser"
            >
              <SpotifyIcon className="w-4 h-4 text-emerald-400" />
              <span>Open in Spotify</span>
            </button>

            {/* Quick Embed Player Preview */}
            <button
              onClick={handleOpenEmbedModal}
              className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-200"
              title="Preview with Spotify player widget"
            >
              <Disc className="w-4 h-4 text-brand-400" />
              <span>Embed Widget</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
