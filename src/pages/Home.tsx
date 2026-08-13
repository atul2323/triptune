import React from 'react';
import { Hero } from '../components/Hero';
import { CategoryCard } from '../components/CategoryCard';
import { PlaylistCard } from '../components/PlaylistCard';
import { JOURNEY_CATEGORIES } from '../data/categories';
import { PLAYLISTS } from '../data/playlists';
import { JourneyCategory, Playlist } from '../types';
import { Compass, Sparkles, ArrowRight, Music, Radio, ShieldCheck, Download } from 'lucide-react';
import { MusicAppIcon } from '../components/SpotifyIcon';

interface HomeProps {
  onSelectCategory: (categoryId: string) => void;
  onExploreClick: () => void;
}

export const Home: React.FC<HomeProps> = ({ onSelectCategory, onExploreClick }) => {
  const featuredPlaylists = PLAYLISTS.filter(p => p.isFeatured || p.likesCount && p.likesCount > 18000).slice(0, 4);

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <Hero 
        onExploreClick={onExploreClick}
        onCategorySelect={onSelectCategory}
      />

      {/* "What's your journey?" Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 text-xs font-semibold">
            <Compass className="w-3.5 h-3.5" />
            <span>Select Your Vibe</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            What's your journey?
          </h2>
          
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Click on any journey type below to reveal curated playlists tailored specifically for that travel experience.
          </p>
        </div>

        {/* 6 Journey Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {JOURNEY_CATEGORIES.map((category) => {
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
      </section>

      {/* Featured Soundtracks Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Trending Soundtracks</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
              Popular Road Trip Playlists
            </h3>
          </div>
          
          <button
            onClick={onExploreClick}
            className="text-sm font-semibold text-brand-400 hover:text-brand-300 flex items-center gap-1.5 transition-colors group"
          >
            <span>View All Playlists</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPlaylists.map(playlist => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      </section>

      {/* Music Application & APK Integration Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-emerald-500/20 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                <MusicAppIcon className="w-4 h-4" />
                <span>Seamless Music APK Connect</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
                Connect Directly with Your Installed Music APK
              </h3>

              <p className="text-slate-300 text-base leading-relaxed max-w-2xl">
                TripTunes acts as a high-speed discovery hub. Every playlist can be listened to in-app via embedded widgets or opened directly inside your installed music application.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span className="text-xs text-slate-300 font-medium">Instant App Deep Link</span>
                </div>
                <div className="flex items-center gap-3">
                  <Radio className="w-5 h-5 text-brand-400 flex-shrink-0" />
                  <span className="text-xs text-slate-300 font-medium">In-App Player Widget</span>
                </div>
                <div className="flex items-center gap-3">
                  <Download className="w-5 h-5 text-sky-400 flex-shrink-0" />
                  <span className="text-xs text-slate-300 font-medium">Download APK File</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <a
                href="/downloads/music-app.apk"
                download="music-app.apk"
                className="px-8 py-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-base shadow-xl shadow-emerald-500/25 flex items-center gap-3 hover:scale-105 transition-all duration-300"
              >
                <Download className="w-6 h-6" />
                <span>Download Music APK</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
