import React, { useState } from 'react';
import { Headphones, Heart, Compass, Grid, Menu, X, Sparkles } from 'lucide-react';
import { SearchBar } from './SearchBar';
import { usePlaylist } from '../context/PlaylistContext';
import { Playlist } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onSelectPlaylist?: (playlist: Playlist) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onSelectPlaylist }) => {
  const { favorites } = usePlaylist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'explore', label: 'Explore', icon: Sparkles },
    { id: 'categories', label: 'Categories', icon: Grid },
    { id: 'favorites', label: 'Favorites', icon: Heart, badge: favorites.length },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-600 to-orange-400 shadow-lg shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300">
              <Headphones className="w-6 h-6 text-white" />
              <div className="absolute -inset-1 rounded-2xl bg-brand-500/30 blur-md group-hover:bg-brand-500/50 transition-all -z-10" />
            </div>
            <div>
              <span className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-1">
                Trip<span className="text-brand-500">Tunes</span>
              </span>
              <span className="text-[10px] tracking-wider text-slate-400 uppercase font-semibold block -mt-1 hidden sm:block">
                Soundtracks for the Road
              </span>
            </div>
          </button>

          {/* Desktop Search */}
          <div className="hidden md:block">
            <SearchBar 
              onSelectPlaylist={onSelectPlaylist} 
              onNavigateSearch={(query) => {
                if (query.startsWith('category:')) {
                  setActiveTab('categories');
                } else {
                  setActiveTab('explore');
                }
              }} 
            />
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-dark-800/60 p-1.5 rounded-full border border-slate-800">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-500 to-orange-500 text-white shadow-md shadow-brand-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                  {link.badge !== undefined && link.badge > 0 && (
                    <span className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-brand-500 text-white'
                    }`}>
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-dark-800 text-slate-200 hover:text-white border border-slate-700/60 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-brand-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-800 animate-fadeIn">
            <div className="mb-4">
              <SearchBar 
                isMobile 
                onSelectPlaylist={(p) => {
                  if (onSelectPlaylist) onSelectPlaylist(p);
                  setMobileMenuOpen(false);
                }} 
              />
            </div>
            <div className="space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeTab === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive 
                        ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20' 
                        : 'text-slate-300 hover:bg-dark-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5" />
                      <span>{link.label}</span>
                    </div>
                    {link.badge !== undefined && link.badge > 0 && (
                      <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-brand-500 text-white">
                        {link.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
