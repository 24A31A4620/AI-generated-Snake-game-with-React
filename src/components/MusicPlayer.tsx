import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music2, Volume2, Zap, Activity, CloudRain, Cpu, Database, Terminal } from 'lucide-react';
import { motion } from 'motion/react';

export interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  icon: any;
  color: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: 1,
    title: "VOID_RUNNER",
    artist: "CYBER_SOUL",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    icon: Terminal,
    color: "#00ffff"
  },
  {
    id: 2,
    title: "NEURAL_LINK",
    artist: "SYNTH_DRIVE",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    icon: Cpu,
    color: "#ff00ff"
  },
  {
    id: 3,
    title: "DATA_GHOST",
    artist: "GHOST_IN_SHELL",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    icon: Database,
    color: "#ffff00"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="flex flex-col h-full bg-black/40 p-4">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />

      <div className="flex flex-col items-center">
        <div className="relative w-full aspect-square mb-6 group flex items-center justify-center jarring-border bg-black overflow-hidden">
          {/* Glitchy Background for Icon */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute inset-0 bg-glitch-cyan animate-pulse" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 20%, 0 20%)' }} />
            <div className="absolute inset-0 bg-glitch-magenta animate-pulse delay-75" style={{ clipPath: 'polygon(0 40%, 100% 40%, 100% 60%, 0 60%)' }} />
          </div>
          
          <motion.div
            key={currentTrack.id}
            initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            className="relative z-10"
            style={{ color: currentTrack.color }}
          >
            <currentTrack.icon size={80} strokeWidth={1.5} />
          </motion.div>

          <div className="absolute bottom-2 right-2 flex gap-1">
            <div className="w-1 h-4 bg-glitch-cyan animate-bounce" style={{ animationDelay: '0.1s' }} />
            <div className="w-1 h-6 bg-glitch-magenta animate-bounce" style={{ animationDelay: '0.2s' }} />
            <div className="w-1 h-3 bg-glitch-yellow animate-bounce" style={{ animationDelay: '0.3s' }} />
          </div>
        </div>

        <div className="w-full mb-6">
          <h3 className="text-lg font-pixel glitch-text mb-1" data-text={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <p className="text-[10px] font-mono text-glitch-magenta uppercase tracking-widest opacity-80">
            SRC: {currentTrack.artist}
          </p>
        </div>

        <div className="w-full mb-8">
          <div className="flex justify-between text-[8px] font-mono text-glitch-cyan mb-1">
            <span>{Math.floor(progress)}%</span>
            <span>STREAMING...</span>
          </div>
          <div className="h-4 w-full bg-black border-2 border-glitch-cyan p-0.5 overflow-hidden">
            <motion.div
              className="h-full bg-glitch-cyan"
              style={{ width: `${progress}%` }}
              animate={{ opacity: [1, 0.8, 1] }}
              transition={{ repeat: Infinity, duration: 0.1 }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between w-full mb-8">
          <button
            onClick={handlePrev}
            className="p-2 text-glitch-cyan hover:text-glitch-magenta transition-colors"
          >
            <SkipBack size={24} />
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="jarring-button flex items-center justify-center"
            style={{ width: '50px', height: '50px', padding: 0 }}
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>

          <button
            onClick={handleNext}
            className="p-2 text-glitch-cyan hover:text-glitch-magenta transition-colors"
          >
            <SkipForward size={24} />
          </button>
        </div>

        <div className="w-full">
          <div className="flex items-center justify-between mb-4 border-b border-glitch-magenta/30 pb-1">
            <span className="text-[8px] font-bold text-glitch-magenta uppercase tracking-widest">DATA_STREAMS</span>
            <Volume2 size={12} className="text-glitch-magenta" />
          </div>
          <div className="space-y-1 max-h-40 overflow-y-auto pr-2">
            {DUMMY_TRACKS.map((track, idx) => (
              <button
                key={track.id}
                onClick={() => {
                  setCurrentTrackIndex(idx);
                  setIsPlaying(true);
                }}
                className={`w-full flex items-center gap-3 p-2 border-2 transition-all ${
                  currentTrackIndex === idx 
                    ? 'border-glitch-magenta bg-glitch-magenta/10' 
                    : 'border-transparent hover:border-glitch-cyan/30 hover:bg-white/5'
                }`}
              >
                <div className="w-6 h-6 bg-black border border-white/20 flex items-center justify-center">
                  <track.icon size={12} style={{ color: track.color }} />
                </div>
                <div className="flex-1 text-left overflow-hidden">
                  <div className={`text-[8px] font-pixel truncate ${currentTrackIndex === idx ? 'text-glitch-magenta glitch-text' : 'text-glitch-cyan'}`} data-text={track.title}>
                    {track.title}
                  </div>
                  <div className="text-[8px] font-mono text-white/40 uppercase truncate">ID_{idx.toString().padStart(2, '0')} // {track.artist}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
