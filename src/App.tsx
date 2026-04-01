import React, { useState, useCallback } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Terminal, Cpu, Database, Wifi } from 'lucide-react';

export default function App() {
  const [highScore, setHighScore] = useState(0);

  const handleScoreUpdate = useCallback((score: number) => {
    setHighScore(prev => score > prev ? score : prev);
  }, []);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex flex-col screen-tear">
      {/* Noise Background Overlay */}
      <div className="absolute inset-0 noise-bg-anim z-0 pointer-events-none opacity-[0.05] bg-[url('data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E')]" />

      {/* Header / System Status */}
      <header className="relative z-10 p-4 border-b-4 border-glitch-cyan bg-black flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-glitch-magenta flex items-center justify-center jarring-border">
            <Cpu className="text-black" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-pixel glitch-text" data-text="NEON_RHYTHM_v2.0_CORE">
              NEON_RHYTHM_v2.0_CORE
            </h1>
            <div className="flex gap-2 mt-1">
              <span className="text-[10px] text-glitch-magenta animate-pulse">SYSTEM_ONLINE</span>
              <span className="text-[10px] text-glitch-cyan opacity-50">|</span>
              <span className="text-[10px] text-glitch-cyan">CORE_LOAD: 42%</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right">
            <div className="text-[10px] text-glitch-magenta uppercase tracking-widest">MAX_EFFICIENCY</div>
            <div className="text-2xl font-mono text-glitch-cyan leading-none">
              {highScore.toString().padStart(6, '0')}
            </div>
          </div>
          <div className="hidden md:flex gap-2">
            <Wifi size={16} className="text-glitch-cyan" />
            <Database size={16} className="text-glitch-magenta" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Sidebar - System Logs */}
        <aside className="lg:col-span-2 hidden lg:flex flex-col gap-4">
          <div className="flex-1 jarring-border p-3 bg-black/80 font-mono text-xs overflow-hidden">
            <div className="text-glitch-magenta mb-2 border-b border-glitch-magenta/30 pb-1">LOG_STREAM</div>
            <div className="space-y-1 opacity-70">
              <p className="text-glitch-cyan">[0.001] INIT_SEQUENCE_START</p>
              <p>[0.042] LOADING_ASSETS...</p>
              <p className="text-glitch-magenta">[0.128] GLITCH_ENGINE_READY</p>
              <p>[0.256] BUFFERING_AUDIO_STREAM</p>
              <p className="text-glitch-cyan">[0.512] SNAKE_CORE_LOADED</p>
              <p className="text-yellow-400">[0.890] WARNING: DATA_CORRUPTION_DETECTED</p>
              <p>[0.945] PATCHING_VULNERABILITY...</p>
              <p className="text-glitch-cyan">[1.024] SYSTEM_STABLE</p>
              <p className="animate-pulse">_</p>
            </div>
          </div>
          <div className="jarring-border p-3 bg-black/80">
            <div className="text-[10px] text-glitch-cyan mb-2">HARDWARE_ID</div>
            <div className="bg-glitch-cyan/10 p-2 border border-glitch-cyan/30">
              <div className="w-full h-1 bg-glitch-cyan animate-pulse mb-1" />
              <div className="w-2/3 h-1 bg-glitch-magenta animate-pulse" />
            </div>
          </div>
        </aside>

        {/* Center - Game Core */}
        <section className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex-1 jarring-border bg-black relative overflow-hidden group">
            <SnakeGame onScoreUpdate={handleScoreUpdate} />
            
            {/* Corner Decorative Elements */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-glitch-magenta z-20" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-glitch-cyan z-20" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-glitch-cyan z-20" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-glitch-magenta z-20" />
          </div>
        </section>

        {/* Right Sidebar - Audio Control */}
        <aside className="lg:col-span-3 flex flex-col gap-4">
          <div className="flex-1 jarring-border bg-black/80 p-4 overflow-y-auto">
            <div className="flex items-center gap-2 mb-4">
              <Terminal size={16} className="text-glitch-magenta" />
              <span className="text-[10px] uppercase tracking-widest text-glitch-magenta">AUDIO_PROCESSOR</span>
            </div>
            <MusicPlayer />
          </div>
        </aside>
      </main>

      {/* Footer / Data Rail */}
      <footer className="relative z-10 p-2 border-t-4 border-glitch-magenta bg-black flex justify-between items-center font-mono text-[10px]">
        <div className="flex gap-4">
          <span className="text-glitch-cyan">LATENCY: 14ms</span>
          <span className="text-glitch-magenta">ENCRYPTION: AES-256</span>
        </div>
        <div className="flex gap-4 items-center">
          <span className="opacity-50">© 2026_CYBER_VOID</span>
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-glitch-cyan" />
            <div className="w-2 h-2 bg-glitch-magenta" />
            <div className="w-2 h-2 bg-glitch-yellow" />
          </div>
        </div>
      </footer>
    </div>
  );
}
