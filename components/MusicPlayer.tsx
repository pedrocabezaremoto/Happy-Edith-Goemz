
import React, { useState, useEffect } from 'react';

interface MusicPlayerProps {
  autoPlay?: boolean;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ autoPlay = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (autoPlay) {
      setIsPlaying(true);
    }
  }, [autoPlay]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      <div className="flex items-center gap-3">
        {isPlaying && (
          <div className="bg-slate-900/90 backdrop-blur px-4 py-2 rounded-lg border border-slate-800 animate-fade-in flex flex-col items-end">
            <span className="text-[10px] text-amber-500 font-bold uppercase tracking-tighter">Reproduciendo</span>
            <span className="text-xs text-white truncate w-32">Cumpleaños Cristiano</span>
          </div>
        )}

        <button
          onClick={togglePlay}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${isPlaying ? 'bg-amber-500 scale-110' : 'bg-slate-800 hover:bg-slate-700'
            }`}
        >
          {isPlaying ? (
            <svg className="w-6 h-6 text-slate-950" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
            </svg>
          ) : (
            <svg className="w-6 h-6 text-amber-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      </div>

      {isPlaying && (
        <div className="hidden">
          <iframe
            width="1"
            height="1"
            src="https://www.youtube.com/embed/HbQIki8ppeI?autoplay=1&loop=1"
            title="Cumpleaños Cristiano"
            allow="autoplay"
          ></iframe>
        </div>
      )}
    </div>
  );
};
