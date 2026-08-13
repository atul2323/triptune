import React from 'react';
import { JOURNEY_CATEGORIES } from '../data/categories';
import { PLAYLISTS } from '../data/playlists';
import { CategoryCard } from '../components/CategoryCard';
import { Compass, Sparkles } from 'lucide-react';

interface CategoriesPageProps {
  onSelectCategory: (categoryId: string) => void;
}

export const CategoriesPage: React.FC<CategoriesPageProps> = ({ onSelectCategory }) => {
  return (
    <div className="space-y-12 pb-16">
      
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 text-xs font-semibold">
            <Compass className="w-4 h-4" />
            <span>Journey Directory</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Choose Your Destination Vibe
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Whether you're taking a solo bus journey, riding with family, cruising at midnight, or road tripping with friends — select a category below to explore curated soundtracks.
          </p>
        </div>
      </div>

      {/* Grid of Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {JOURNEY_CATEGORIES.map(category => {
            const count = PLAYLISTS.filter(p => p.categoryId === category.id).length;
            return (
              <CategoryCard
                key={category.id}
                category={category}
                playlistCount={count}
                onClick={() => onSelectCategory(category.id)}
              />
            );
          })}
        </div>
      </div>

    </div>
  );
};
