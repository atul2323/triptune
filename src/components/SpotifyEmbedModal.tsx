import React from 'react';
import { X, ExternalLink, Sparkles, Headphones } from 'lucide-react';
import { usePlaylist } from '../context/PlaylistContext';
import { getSpotifyEmbedUrl } from '../services/spotify';
import { MusicAppIcon } from './SpotifyIcon';

export const SpotifyEmbedModal: React.FC = () => {
  const { embedModalPlaylist, setEmbedModalPlaylist } = usePlaylist();

  if (!embedModalPlaylist) return null;

  const embedUrl = getSpotifyEmbedUrl(embedModalPlaylist.spotifyUrl);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/80 backdrop-blur-xl animate-fadeIn">
      
      {/* Modal Card */}
      <div 
        className="glass-card rounded-3xl w-full max-w-xl overflow-hidden border border-slate-700/60 shadow-2xl relative flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-dark-800/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <MusicAppIcon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white leading-tight">
                {embedModalPlaylist.title}
              </h3>
              <p className="text-xs text-slate-400">
                Music Web Player Widget
              </p>
            </div>
          </div>

          <button
            onClick={() => setEmbedModalPlaylist(null)}
            className="p-2 rounded-full bg-dark-900/60 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close embed modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Iframe Body */}
        <div className="p-4 bg-black/40 flex flex-col items-center">
          <iframe
            title={`Music Embed ${embedModalPlaylist.title}`}
            src={embedUrl}
            width="100%"
            height="382"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-2xl shadow-xl"
          />
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-dark-800/40 flex items-center justify-between flex-wrap gap-2 text-xs text-slate-400">
          <span>{embedModalPlaylist.songsCount} tracks • {embedModalPlaylist.mood}</span>

          <a
            href={embedModalPlaylist.spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold flex items-center gap-2 shadow-md transition-colors"
          >
            <MusicAppIcon className="w-4 h-4" />
            <span>Open Full App</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
