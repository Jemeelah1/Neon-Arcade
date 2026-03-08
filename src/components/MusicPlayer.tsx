import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';

const PLAYLIST = [
  {
    id: 1,
    title: "Neon Dreams",
    artist: "Synthwave AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/synth/400/400"
  },
  {
    id: 2,
    title: "Cyber City",
    artist: "Digital Pulse",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/cyber/400/400"
  },
  {
    id: 3,
    title: "Midnight Drive",
    artist: "Retro Wave",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/retro/400/400"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = PLAYLIST[currentTrackIndex];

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

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    setProgress(0);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    skipForward();
  };

  return (
    <div className="glass-panel p-6 w-full max-w-[400px] neon-border relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-20">
        <Music className="w-12 h-12 text-neon-blue" />
      </div>
      
      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex items-center gap-4 mb-6">
        <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-white/10 flex-shrink-0">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title}
            className={`w-full h-full object-cover transition-transform duration-1000 ${isPlaying ? 'scale-110 rotate-3' : 'scale-100'}`}
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <div className="flex gap-1 items-end h-6">
                <div className="w-1 bg-neon-blue animate-[bounce_1s_infinite_0ms]"></div>
                <div className="w-1 bg-neon-blue animate-[bounce_1s_infinite_200ms]"></div>
                <div className="w-1 bg-neon-blue animate-[bounce_1s_infinite_400ms]"></div>
              </div>
            </div>
          )}
        </div>
        <div className="flex-grow min-w-0">
          <h3 className="text-lg font-display neon-text-blue truncate">{currentTrack.title}</h3>
          <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest truncate">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Progress Bar */}
        <div className="relative h-1 bg-zinc-800 rounded-full overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-neon-blue shadow-[0_0_8px_#00ffff] transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <button 
            onClick={skipBackward}
            className="p-2 text-zinc-400 hover:text-neon-blue transition-colors neon-icon-blue"
          >
            <SkipBack className="w-8 h-8" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-16 h-16 flex items-center justify-center rounded-full bg-neon-blue/10 border-2 border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-black transition-all shadow-[0_0_20px_rgba(0,255,255,0.4)] hover:shadow-[0_0_30px_rgba(0,255,255,0.6)]"
          >
            {isPlaying ? <Pause className="w-8 h-8 fill-current neon-icon-blue" /> : <Play className="w-8 h-8 fill-current ml-1 neon-icon-blue" />}
          </button>

          <button 
            onClick={skipForward}
            className="p-2 text-zinc-400 hover:text-neon-blue transition-colors neon-icon-blue"
          >
            <SkipForward className="w-8 h-8" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 text-zinc-600">
          <Volume2 className="w-4 h-4" />
          <div className="w-24 h-1 bg-zinc-800 rounded-full overflow-hidden">
            <div className="w-2/3 h-full bg-zinc-500"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
