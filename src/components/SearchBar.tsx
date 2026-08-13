import React, { useState, useRef, useEffect } from 'react';
import { Search, X, Music, Disc, Compass, Sparkles } from 'lucide-react';
import { usePlaylist } from '../context/PlaylistContext';
import { PLAYLISTS } from '../data/playlists';
import { JOURNEY_CATEGORIES } from '../data/categories';
import { Playlist } from '../types';

interface SearchBarProps {
  onSelectPlaylist?: (playlist: Playlist) => void;
  onNavigateSearch?: (query: string) => void;
  isMobile?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSelectPlaylist, onNavigateSearch, isMobile = false }) => {
  const { searchQuery, setSearchQuery } = usePlaylist();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Filter items based on searchQuery
  const trimmed = searchQuery.trim().toLowerCase();

  const matchingPlaylists = trimmed
    ? PLAYLISTS.filter(p => 
        p.title.toLowerCase().includes(trimmed) || 
        p.description.toLowerCase().includes(trimmed) ||
        p.mood.toLowerCase().includes(trimmed)
      ).slice(0, 4)
    : [];

  const matchingCategories = trimmed
    ? JOURNEY_CATEGORIES.filter(c => 
        c.name.toLowerCase().includes(trimmed) ||
        c.description.toLowerCase().includes(trimmed) ||
        c.moods.some(m => m.toLowerCase().includes(trimmed))
      )
    : [];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setIsOpen(true);
  };

  const handleClear = () => {
    setSearchQuery('');
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsOpen(false);
      if (onNavigateSearch) {
        onNavigateSearch(searchQuery);
      }
    }
  };

  return (
    <div className={`relative ${isMobile ? 'w-full' : 'w-64 md:w-80'}`} ref={dropdownRef}>
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          placeholder="Search journeys, vibes, artists..."
          className="w-full pl-10 pr-9 py-2 rounded-full bg-dark-800/80 border border-slate-700/60 text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all duration-200"
          aria-label="Search playlists and journeys"
        />
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        {searchQuery && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      {/* Auto-complete Dropdown */}
      {isOpen && trimmed && (
        <div className="absolute left-0 right-0 top-full mt-2 glass-card rounded-2xl p-3 shadow-2xl z-50 border border-slate-700/50 max-h-96 overflow-y-auto">
          {matchingCategories.length > 0 && (
            <div className="mb-3">
              <span className="text-xs uppercase font-semibold text-slate-400 tracking-wider px-2 block mb-1.5 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-brand-400" /> Journeys
              </span>
              <div className="space-y-1">
                {matchingCategories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setIsOpen(false);
                      if (onNavigateSearch) onNavigateSearch(`category:${cat.id}`);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-800/80 flex items-center justify-between transition-colors group"
                  >
                    <span className="text-sm font-medium text-slate-200 group-hover:text-brand-400 flex items-center gap-2">
                      <span>{cat.icon}</span> {cat.name}
                    </span>
                    <span className="text-xs text-slate-400">{cat.moods.length} vibes</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchingPlaylists.length > 0 ? (
            <div>
              <span className="text-xs uppercase font-semibold text-slate-400 tracking-wider px-2 block mb-1.5 flex items-center gap-1">
                <Disc className="w-3.5 h-3.5 text-emerald-400" /> Playlists
              </span>
              <div className="space-y-1">
                {matchingPlaylists.map(playlist => (
                  <button
                    key={playlist.id}
                    onClick={() => {
                      setIsOpen(false);
                      if (onSelectPlaylist) onSelectPlaylist(playlist);
                      else if (onNavigateSearch) onNavigateSearch(playlist.title);
                    }}
                    className="w-full text-left p-2 rounded-xl hover:bg-slate-800/80 flex items-center gap-3 transition-colors group"
                  >
                    <img src={playlist.image} alt={playlist.title} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                    <div className="overflow-hidden pr-2">
                      <p className="text-sm font-medium text-slate-200 group-hover:text-white truncate">{playlist.title}</p>
                      <p className="text-xs text-slate-400 truncate">{playlist.songsCount} songs • {playlist.mood}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : matchingCategories.length === 0 && (
            <div className="p-4 text-center text-slate-400 text-sm">
              <Sparkles className="w-6 h-6 mx-auto mb-2 text-slate-500" />
              No playlists found for "{searchQuery}". Try "90s", "Road Trip", or "Car".
            </div>
          )}
        </div>
      )}
    </div>
  );
};
