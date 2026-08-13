import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Heart, ExternalLink, Disc, Music, Download } from 'lucide-react';
import { usePlaylist } from '../context/PlaylistContext';
import { MusicAppIcon } from './SpotifyIcon';

export const MusicPlayer: React.FC = () => {
  const { 
    currentSong, 
    currentPlaylist, 
    isPlaying, 
    togglePlayPause, 
    nextSong, 
    prevSong, 
    isFavorite, 
    toggleFavorite,
    setEmbedModalPlaylist
  } = usePlaylist();

  const [progress, setProgress] = useState(30);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(80);

  // Simulated progress bar animation when audio playing
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => (prev >= 100 ? 0 : prev + 0.5));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  if (!currentSong && !currentPlaylist) return null;

  const fav = currentPlaylist ? isFavorite(currentPlaylist.id) : false;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 glass-player shadow-2xl transition-all duration-300">
      
      {/* Top Seek Bar */}
      <div className="w-full bg-slate-800/60 h-1.5 cursor-pointer relative group">
        <div 
          className="bg-gradient-to-r from-brand-500 to-orange-400 h-full relative transition-all duration-300"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          
          {/* Song / Playlist Info */}
          <div className="flex items-center gap-3 min-w-0 w-1/3 sm:w-1/4">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-md flex-shrink-0 group">
              <img
                src={currentSong?.coverUrl || currentPlaylist?.image || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=200&auto=format&fit=crop'}
                alt={currentSong?.title || 'TripTunes Player'}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Music className="w-5 h-5 text-white" />
              </div>
            </div>

            <div className="min-w-0 pr-2">
              <p className="text-sm font-bold text-white truncate">
                {currentSong?.title || currentPlaylist?.title || 'Select a playlist'}
              </p>
              <p className="text-xs text-slate-400 truncate flex items-center gap-1">
                <span>{currentSong?.artist || currentPlaylist?.mood || 'TripTunes Audio'}</span>
                {isPlaying && (
                  <span className="inline-flex gap-0.5 items-end h-3 ml-1">
                    <span className="w-0.5 bg-brand-400 animate-[bounce_1s_infinite_100ms] h-full" />
                    <span className="w-0.5 bg-brand-400 animate-[bounce_1s_infinite_300ms] h-2/3" />
                    <span className="w-0.5 bg-brand-400 animate-[bounce_1s_infinite_200ms] h-full" />
                  </span>
                )}
              </p>
            </div>

            {currentPlaylist && (
              <button
                onClick={() => toggleFavorite(currentPlaylist.id)}
                className={`p-2 rounded-full hidden lg:block transition-colors ${
                  fav ? 'text-rose-500' : 'text-slate-400 hover:text-white'
                }`}
                aria-label="Favorite current playlist"
              >
                <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
              </button>
            )}
          </div>

          {/* Central Controls */}
          <div className="flex flex-col items-center gap-1 flex-1 max-w-xs">
            <div className="flex items-center gap-4">
              <button
                onClick={prevSong}
                className="text-slate-400 hover:text-white transition-colors p-1"
                aria-label="Previous Song"
              >
                <SkipBack className="w-5 h-5" />
              </button>

              <button
                onClick={togglePlayPause}
                className="w-10 h-10 rounded-full gradient-brand text-white flex items-center justify-center shadow-lg shadow-brand-500/25 hover:scale-105 transition-all duration-200"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current translate-x-0.5" />
                )}
              </button>

              <button
                onClick={nextSong}
                className="text-slate-400 hover:text-white transition-colors p-1"
                aria-label="Next Song"
              >
                <SkipForward className="w-5 h-5" />
              </button>
            </div>
            
            <div className="text-[10px] text-slate-400 font-mono hidden sm:block">
              {currentPlaylist?.title ? `Playlist: ${currentPlaylist.title}` : 'Demo Preview Control'}
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center justify-end gap-3 w-1/3 sm:w-1/4">
            
            {/* Embed Widget Trigger */}
            {currentPlaylist && (
              <button
                onClick={() => setEmbedModalPlaylist(currentPlaylist)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs hidden sm:flex items-center gap-1.5 transition-colors"
                title="Open Player Widget"
              >
                <Disc className="w-4 h-4 text-brand-400" />
                <span className="hidden md:inline">Widget</span>
              </button>
            )}

            {/* Direct App Link */}
            {currentPlaylist && (
              <a
                href={currentPlaylist.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs flex items-center gap-1.5 transition-colors"
                title="Open in Music App"
              >
                <MusicAppIcon className="w-4 h-4" />
                <span className="hidden lg:inline font-medium">Open App</span>
              </a>
            )}

            {/* Mute/Volume Slider */}
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  setVolume(Number(e.target.value));
                  setIsMuted(false);
                }}
                className="w-16 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-500"
              />
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
