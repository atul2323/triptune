import React from 'react';
import { usePlaylist } from '../context/PlaylistContext';
import { PLAYLISTS } from '../data/playlists';
import { PlaylistCard } from '../components/PlaylistCard';
import { Heart, Compass, Sparkles, Trash2, ArrowRight } from 'lucide-react';

interface FavoritesPageProps {
  onExploreClick: () => void;
}

export const FavoritesPage: React.FC<FavoritesPageProps> = ({ onExploreClick }) => {
  const { favorites, toggleFavorite } = usePlaylist();

  const favPlaylists = PLAYLISTS.filter(p => favorites.includes(p.id));

  return (
    <div className="space-y-12 pb-16">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold">
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Saved Soundtracks</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Your Favorite Playlists
            </h1>
            <p className="text-slate-400 text-sm sm:text-base">
              Saved in your browser for quick access during all your journeys ({favPlaylists.length} playlists)
            </p>
          </div>

          {favPlaylists.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm('Clear all saved favorites?')) {
                  favPlaylists.forEach(p => toggleFavorite(p.id));
                }
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border border-slate-700/60 text-xs font-semibold flex items-center gap-2 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {/* Grid or Empty State */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {favPlaylists.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favPlaylists.map(playlist => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-3xl p-12 text-center max-w-lg mx-auto space-y-5 border border-slate-800 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-400 mx-auto">
              <Heart className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">No saved playlists yet</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Click the heart icon on any playlist card to save your favorite soundtracks for upcoming road trips and journeys.
              </p>
            </div>

            <button
              onClick={onExploreClick}
              className="px-8 py-3.5 rounded-full gradient-brand text-white font-bold text-sm shadow-xl shadow-brand-500/20 inline-flex items-center gap-2 hover:scale-105 transition-all duration-300"
            >
              <Compass className="w-4 h-4" />
              <span>Discover Playlists</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

    </div>
  );
};
