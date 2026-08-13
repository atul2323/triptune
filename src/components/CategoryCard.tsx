import React from 'react';
import { JourneyCategory } from '../types';
import { ArrowRight, ChevronRight, Music, Sparkles } from 'lucide-react';

interface CategoryCardProps {
  category: JourneyCategory;
  playlistCount: number;
  onClick: () => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, playlistCount, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer glass-card glass-card-hover rounded-3xl overflow-hidden relative flex flex-col h-full border border-slate-800"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); }}
      aria-label={`Select category ${category.name}`}
    >
      {/* Category Hero Image */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <img
          src={category.heroImage}
          alt={category.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent" />
        
        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <span className="text-3xl p-2 rounded-2xl glass-card backdrop-blur-md shadow-lg">
            {category.icon}
          </span>
          <span className="px-3 py-1 rounded-full bg-dark-900/80 backdrop-blur-md border border-slate-700/60 text-xs font-semibold text-slate-300">
            {playlistCount} Playlists
          </span>
        </div>

        {/* Category Tagline */}
        <div className="absolute bottom-3 left-4 right-4 z-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-400 mb-0.5">
            {category.tagline}
          </p>
          <h3 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            {category.name}
          </h3>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <p className="text-slate-300 text-sm leading-relaxed">
          {category.description}
        </p>

        {/* Mood Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {category.moods.slice(0, 3).map((mood, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-lg bg-slate-800/80 text-[11px] font-medium text-slate-400 border border-slate-700/50"
            >
              {mood}
            </span>
          ))}
          {category.moods.length > 3 && (
            <span className="px-2 py-1 rounded-lg bg-slate-800/50 text-[11px] font-medium text-slate-400">
              +{category.moods.length - 3} more
            </span>
          )}
        </div>

        {/* Action Link */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-sm font-semibold text-brand-400 group-hover:text-brand-300 transition-colors">
          <span>Explore {category.name} Playlists</span>
          <div className="w-8 h-8 rounded-full bg-brand-500/10 group-hover:bg-brand-500 flex items-center justify-center group-hover:text-white transition-all duration-300">
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
};
