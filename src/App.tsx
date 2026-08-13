import React, { useState } from 'react';
import { PlaylistProvider } from './context/PlaylistContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MusicPlayer } from './components/MusicPlayer';
import { SpotifyEmbedModal } from './components/SpotifyEmbedModal';

import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { CategoriesPage } from './pages/CategoriesPage';
import { CategoryDetail } from './pages/CategoryDetail';
import { FavoritesPage } from './pages/FavoritesPage';
import { Playlist } from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('bus-ride');

  const handleSelectCategory = (catId: string) => {
    setSelectedCategoryId(catId);
    setActiveTab('category-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateTab = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPlaylistFromSearch = (playlist: Playlist) => {
    setSelectedCategoryId(playlist.categoryId);
    setActiveTab('category-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <PlaylistProvider>
      <div className="min-h-screen flex flex-col justify-between bg-dark-900 text-slate-100 selection:bg-brand-500 selection:text-white">
        
        {/* Navigation Bar */}
        <Navbar 
          activeTab={activeTab === 'category-detail' ? 'categories' : activeTab}
          setActiveTab={handleNavigateTab}
          onSelectPlaylist={handleSelectPlaylistFromSearch}
        />

        {/* Dynamic Page Router */}
        <main className="flex-1">
          {activeTab === 'home' && (
            <Home 
              onSelectCategory={handleSelectCategory}
              onExploreClick={() => handleNavigateTab('explore')}
            />
          )}

          {activeTab === 'explore' && (
            <Explore 
              onSelectCategory={handleSelectCategory}
            />
          )}

          {activeTab === 'categories' && (
            <CategoriesPage 
              onSelectCategory={handleSelectCategory}
            />
          )}

          {activeTab === 'category-detail' && (
            <CategoryDetail 
              categoryId={selectedCategoryId}
              onBack={() => handleNavigateTab('categories')}
              onSelectCategory={handleSelectCategory}
            />
          )}

          {activeTab === 'favorites' && (
            <FavoritesPage 
              onExploreClick={() => handleNavigateTab('explore')}
            />
          )}
        </main>

        {/* Footer */}
        <Footer onNavigate={handleNavigateTab} />

        {/* Sticky Music Player Bar */}
        <MusicPlayer />

        {/* Spotify Embedded Widget Modal */}
        <SpotifyEmbedModal />

      </div>
    </PlaylistProvider>
  );
}

export default App;
