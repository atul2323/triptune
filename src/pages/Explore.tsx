import React, { useRef } from 'react';
import { PLAYLISTS } from '../data/playlists';
import { PlaylistCard } from '../components/PlaylistCard';
import { Playlist } from '../types';
import { Sparkles, ChevronLeft, ChevronRight, Compass, Flame } from 'lucide-react';

interface ExploreProps {
  onSelectCategory: (categoryId: string) => void;
}

export const Explore: React.FC<ExploreProps> = ({ onSelectCategory }) => {
  // Categorized sections
  const roadTripPlaylists = PLAYLISTS.filter(p => p.categoryId === 'car-drive' || p.mood === 'Road Trip');
  const classics90sPlaylists = PLAYLISTS.filter(p => p.mood === '90s Classics' || p.mood === 'Old Bollywood' || p.title.includes('90s'));
  const longDrivesPlaylists = PLAYLISTS.filter(p => p.categoryId === 'bus-ride' || p.mood === 'Long Journey' || p.mood === 'High Energy');
  const familyPlaylists = PLAYLISTS.filter(p => p.categoryId === 'family-trip');
  const lateNightPlaylists = PLAYLISTS.filter(p => p.categoryId === 'night-drive');
  const friendsPlaylists = PLAYLISTS.filter(p => p.categoryId === 'friends-trip');

  const exploreSections = [
    { title: 'Popular Road Trip Playlists', tagline: 'Top choices for the highway', data: roadTripPlaylists, categoryId: 'car-drive' },
    { title: 'Best 90s Classics', tagline: 'Nostalgic melodies for long window seats', data: classics90sPlaylists, categoryId: 'bus-ride' },
    { title: 'Perfect for Long Drives', tagline: 'Songs that make miles disappear', data: longDrivesPlaylists, categoryId: 'car-drive' },
    { title: 'Family Journey Favorites', tagline: 'Crowd-pleasers for all ages', data: familyPlaylists, categoryId: 'family-trip' },
    { title: 'Late Night Drive', tagline: 'Synthwave, Lo-Fi & soothing midnight tracks', data: lateNightPlaylists, categoryId: 'night-drive' },
    { title: 'Weekend With Friends', tagline: 'Unforgettable party bangers & singalongs', data: friendsPlaylists, categoryId: 'friends-trip' },
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="glass-card rounded-3xl p-8 sm:p-10 relative overflow-hidden border border-slate-700/60 shadow-xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-3 relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 text-xs font-semibold border border-brand-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full Discovery Hub</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Explore All Journey Collections
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Browse themed soundtracks grouped by travel mood, era, and energy level. Click any playlist to open directly in Spotify or preview in-app.
            </p>
          </div>
        </div>
      </div>

      {/* Sections Loop */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {exploreSections.map((section, idx) => (
          <SectionCarousel 
            key={idx} 
            section={section} 
            onViewCategory={() => onSelectCategory(section.categoryId)}
          />
        ))}
      </div>

    </div>
  );
};

interface SectionCarouselProps {
  section: {
    title: string;
    tagline: string;
    data: Playlist[];
    categoryId: string;
  };
  onViewCategory: () => void;
}

const SectionCarousel: React.FC<SectionCarouselProps> = ({ section, onViewCategory }) => {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-end justify-between border-b border-slate-800/80 pb-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-400 mb-0.5">
            {section.tagline}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {section.title}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            className="p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={() => scroll('right')}
            className="p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div
        ref={carouselRef}
        className="flex items-stretch gap-6 overflow-x-auto hide-scrollbar py-3 px-1 scroll-smooth"
      >
        {section.data.map(playlist => (
          <div key={playlist.id} className="w-[280px] sm:w-[320px] flex-shrink-0">
            <PlaylistCard playlist={playlist} />
          </div>
        ))}
      </div>
    </div>
  );
};
