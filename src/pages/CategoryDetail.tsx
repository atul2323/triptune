import React, { useState } from 'react';
import { JourneyCategory, Playlist } from '../types';
import { JOURNEY_CATEGORIES } from '../data/categories';
import { PLAYLISTS } from '../data/playlists';
import { PlaylistCard } from '../components/PlaylistCard';
import { ArrowLeft, Filter, Sparkles, Music, Search } from 'lucide-react';

interface CategoryDetailProps {
  categoryId: string;
  onBack: () => void;
  onSelectCategory: (id: string) => void;
}

export const CategoryDetail: React.FC<CategoryDetailProps> = ({ categoryId, onBack, onSelectCategory }) => {
  const category = JOURNEY_CATEGORIES.find(c => c.id === categoryId) || JOURNEY_CATEGORIES[0];
  const [selectedMood, setSelectedMood] = useState<string>('All');
  const [filterQuery, setFilterQuery] = useState<string>('');

  const categoryPlaylists = PLAYLISTS.filter(p => p.categoryId === category.id);

  const filteredPlaylists = categoryPlaylists.filter(p => {
    const matchesMood = selectedMood === 'All' || p.mood === selectedMood || p.description.includes(selectedMood);
    const matchesQuery = !filterQuery || p.title.toLowerCase().includes(filterQuery.toLowerCase()) || p.description.toLowerCase().includes(filterQuery.toLowerCase());
    return matchesMood && matchesQuery;
  });

  return (
    <div className="space-y-10 pb-16">
      
      {/* Back Button & Category Switching Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Journeys</span>
          </button>

          {/* Quick Category Swapper Pills */}
          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar py-1">
            {JOURNEY_CATEGORIES.map(c => (
              <button
                key={c.id}
                onClick={() => {
                  onSelectCategory(c.id);
                  setSelectedMood('All');
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  c.id === category.id
                    ? 'bg-brand-500 text-white shadow-md'
                    : 'bg-dark-800/60 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <span>{c.icon} {c.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category Hero Header */}
      <div className="relative overflow-hidden py-12 rounded-3xl max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-slate-700/60 shadow-2xl">
          <img
            src={category.heroImage}
            alt={category.name}
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-dark-900/90 to-dark-900/70" />

          <div className="relative z-10 space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-dark-900/80 backdrop-blur-md text-xs font-bold text-brand-400 border border-slate-700/60">
              <span className="text-xl">{category.icon}</span>
              <span className="uppercase tracking-wider">{category.tagline}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
              {category.name.toUpperCase()}
            </h1>

            <p className="text-slate-200 text-base sm:text-xl font-normal leading-relaxed">
              "{category.description}"
            </p>

            <div className="text-xs text-slate-400 flex items-center gap-2 pt-2">
              <Music className="w-4 h-4 text-brand-400" />
              <span>{categoryPlaylists.length} Curated Soundtracks Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mood Filters & Category Search */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 glass-card p-4 rounded-2xl border border-slate-800">
          
          {/* Mood Pills */}
          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar w-full md:w-auto pb-2 md:pb-0">
            <span className="text-xs uppercase font-bold tracking-wider text-slate-400 mr-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-brand-400" /> Mood:
            </span>

            <button
              onClick={() => setSelectedMood('All')}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedMood === 'All'
                  ? 'bg-brand-500 text-white shadow-md'
                  : 'bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700/60'
              }`}
            >
              All Vibes
            </button>

            {category.moods.map((mood) => (
              <button
                key={mood}
                onClick={() => setSelectedMood(mood)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedMood === mood
                    ? 'bg-brand-500 text-white shadow-md'
                    : 'bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700/60'
                }`}
              >
                {mood}
              </button>
            ))}
          </div>

          {/* Quick Search inside Category */}
          <div className="relative w-full md:w-64">
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder={`Filter ${category.name}...`}
              className="w-full pl-9 pr-4 py-1.5 rounded-full bg-dark-900 border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-brand-500"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

        </div>

        {/* Playlists Grid */}
        {filteredPlaylists.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPlaylists.map(playlist => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-3xl p-12 text-center text-slate-400 space-y-4">
            <Sparkles className="w-10 h-10 mx-auto text-slate-500 animate-pulse" />
            <h3 className="text-lg font-bold text-white">No playlists match this filter</h3>
            <p className="text-sm text-slate-400">
              Try selecting "All Vibes" or clearing your search term to see more playlists.
            </p>
            <button
              onClick={() => { setSelectedMood('All'); setFilterQuery(''); }}
              className="px-6 py-2.5 rounded-full bg-brand-500 text-white font-semibold text-xs shadow-md"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

    </div>
  );
};
