import React, { useState, useRef, useEffect } from 'react';
import { DUMMY_TRACKS } from '../constants';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { cn } from '../lib/utils';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const onTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="w-full max-w-md p-6 bg-black/60 backdrop-blur-2xl border border-neon-magenta/20 rounded-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-2 opacity-10">
        <Music className="w-24 h-24 text-neon-magenta" />
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={onTimeUpdate}
        onEnded={handleNext}
      />

      <div className="flex items-center gap-6 mb-8 relative z-10">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="w-24 h-24 rounded-lg object-cover relative border border-white/10"
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center gap-1">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-1 bg-neon-cyan animate-bounce"
                  style={{ animationDelay: `${i * 0.1}s`, height: `${Math.random() * 50 + 20}%` }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-white truncate tracking-tight uppercase">
            {currentTrack.title}
          </h3>
          <p className="text-neon-magenta font-mono text-xs tracking-widest uppercase opacity-80">
            {currentTrack.artist}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <div className="px-1.5 py-0.5 border border-neon-cyan/30 rounded text-[8px] text-neon-cyan font-bold uppercase">
              HQ_AUDIO
            </div>
            <div className="px-1.5 py-0.5 border border-neon-magenta/30 rounded text-[8px] text-neon-magenta font-bold uppercase">
              AI_GEN
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4 relative z-10">
        <div className="relative h-1 bg-white/10 rounded-full overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-neon-cyan to-neon-magenta transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handlePrev}
              className="p-2 text-white/60 hover:text-neon-cyan transition-colors"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              onClick={togglePlay}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white text-black hover:bg-neon-cyan transition-all duration-300 transform hover:scale-110 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </button>
            <button
              onClick={handleNext}
              className="p-2 text-white/60 hover:text-neon-cyan transition-colors"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-2 text-white/40">
            <Volume2 className="w-4 h-4" />
            <div className="w-16 h-1 bg-white/10 rounded-full">
              <div className="w-2/3 h-full bg-white/40 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/5">
        <div className="flex justify-between items-center text-[10px] font-mono text-white/20 uppercase tracking-widest">
          <span>Buffer: 100%</span>
          <span>Stream: Encrypted</span>
        </div>
      </div>
    </div>
  );
};
