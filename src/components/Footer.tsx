import React from 'react';
import { Headphones, Heart, ExternalLink, Sparkles, Compass } from 'lucide-react';
import { SpotifyIcon } from './SpotifyIcon';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-slate-800 bg-dark-900/90 text-slate-400 py-12 mb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-orange-400 flex items-center justify-center text-white shadow-lg">
                <Headphones className="w-5 h-5" />
              </div>
              <span className="text-2xl font-extrabold text-white">
                Trip<span className="text-brand-500">Tunes</span>
              </span>
            </div>
            
            <p className="text-lg font-semibold text-slate-200">
              "Every journey deserves its own soundtrack."
            </p>
            
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Discover curated Spotify playlists tailored for every road trip, bus ride, night drive, and family adventure. Choose your journey, pick your vibe, and hit play.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-200">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-brand-400 transition-colors">
                  Home Journey Picker
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('explore')} className="hover:text-brand-400 transition-colors">
                  Explore All Playlists
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('categories')} className="hover:text-brand-400 transition-colors">
                  Journey Categories
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('favorites')} className="hover:text-brand-400 transition-colors">
                  Saved Favorites
                </button>
              </li>
            </ul>
          </div>

          {/* Spotify Disclaimer */}
          <div className="md:col-span-4 space-y-3">
            <div className="p-4 rounded-2xl bg-dark-800/60 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                <SpotifyIcon className="w-4 h-4" />
                <span>Spotify Web API Ready</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                TripTunes acts as a discovery hub. Put your Spotify API credentials (`VITE_SPOTIFY_CLIENT_ID` & `VITE_SPOTIFY_CLIENT_SECRET`) in `.env` to fetch live data directly from Spotify.
              </p>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} TripTunes. Built for road trippers and music lovers.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-current inline" /> for unforgettable travels.
          </p>
        </div>
      </div>
    </footer>
  );
};
