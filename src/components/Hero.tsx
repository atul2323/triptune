import React from 'react';
import { Compass, Music, ArrowRight, Play, Radio, Sparkles } from 'lucide-react';
import { SpotifyIcon } from './SpotifyIcon';

interface HeroProps {
  onExploreClick: () => void;
  onCategorySelect?: (categoryId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onCategorySelect }) => {
  const quickPills = [
    { label: '🚌 Bus Window Seat', categoryId: 'bus-ride' },
    { label: '🚗 Highway Drive', categoryId: 'car-drive' },
    { label: '🌙 Midnight Synth', categoryId: 'night-drive' },
    { label: '🏔️ Mountain Escape', categoryId: 'travel' },
  ];

  return (
    <div className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-brand-600/30 to-purple-600/20 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-brand-500/30 text-xs font-semibold text-brand-400 backdrop-blur-md shadow-inner">
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-brand-400" />
              <span>Curated Spotify Playlists for Travel</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
              Trip<span className="text-brand-500">Tunes</span>
            </h1>

            <p className="text-xl sm:text-2xl font-bold text-slate-200 tracking-wide">
              "Every journey deserves its own soundtrack."
            </p>

            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Choose your journey. Pick your vibe. Let the music take you there. High-energy highway anthems, nostalgic window-seat 90s hits, or peaceful midnight melodies — powered by Spotify playlists.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="px-8 py-4 rounded-full gradient-brand text-white font-bold text-base shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 hover:scale-105 transition-all duration-300 flex items-center gap-3 group"
              >
                <span>Explore Playlists</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="https://open.spotify.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 rounded-full bg-dark-800/80 hover:bg-dark-700 border border-slate-700 text-slate-200 hover:text-white font-semibold text-base transition-all duration-200 flex items-center gap-2.5 backdrop-blur-md shadow-lg"
              >
                <SpotifyIcon className="w-5 h-5 text-emerald-400" />
                <span>Spotify Web Sync</span>
              </a>
            </div>

            {/* Quick Vibe Pill Selectors */}
            <div className="pt-6">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">
                Instant Journey Pickers:
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                {quickPills.map((pill, idx) => (
                  <button
                    key={idx}
                    onClick={() => onCategorySelect && onCategorySelect(pill.categoryId)}
                    className="px-3.5 py-1.5 rounded-full bg-slate-800/60 hover:bg-brand-500/20 border border-slate-700/60 hover:border-brand-500/40 text-xs font-medium text-slate-300 hover:text-brand-300 transition-all duration-200"
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Visual Showcase Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Glass Card Container */}
              <div className="glass-card rounded-3xl p-6 shadow-2xl relative z-10 border border-slate-700/50 backdrop-blur-xl">
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-5 group shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800&auto=format&fit=crop"
                    alt="TripTunes Road Trip Soundtracks"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/20 to-transparent" />
                  
                  {/* Floating Now Playing Badge */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3 rounded-xl glass-card backdrop-blur-md">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-brand-500/20 flex items-center justify-center text-brand-400">
                        <Radio className="w-5 h-5 animate-pulse" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">Car Drive Essentials</p>
                        <p className="text-[10px] text-slate-400">Expressway Highway Hits • 40 tracks</p>
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center text-white shadow-md">
                      <Play className="w-4 h-4 fill-current translate-x-0.5" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                  <span className="flex items-center gap-1">
                    <Music className="w-3.5 h-3.5 text-brand-400" /> 6 Journey Types
                  </span>
                  <span className="flex items-center gap-1">
                    <SpotifyIcon className="w-3.5 h-3.5 text-emerald-400" /> Spotify Web API Ready
                  </span>
                </div>
              </div>

              {/* Floating Badges */}
              <div className="absolute -top-6 -right-6 glass-card p-4 rounded-2xl shadow-xl z-20 border border-slate-700/60 hidden sm:block animate-float">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🚌</span>
                  <div>
                    <p className="text-xs font-bold text-white">Window Seat 90s</p>
                    <p className="text-[10px] text-slate-400">Perfect for long bus rides</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 glass-card p-4 rounded-2xl shadow-xl z-20 border border-slate-700/60 hidden sm:block animate-float [animation-delay:2s]">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🌙</span>
                  <div>
                    <p className="text-xs font-bold text-white">Midnight Drive</p>
                    <p className="text-[10px] text-slate-400">Synthwave & Lo-Fi vibes</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
