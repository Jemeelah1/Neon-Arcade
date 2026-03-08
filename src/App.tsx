import React from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Gamepad2, Music as MusicIcon, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-purple/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-blue/10 blur-[120px] rounded-full"></div>
        <div className="absolute top-[30%] right-[10%] w-[20%] h-[20%] bg-neon-pink/5 blur-[100px] rounded-full"></div>
      </div>

      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 mb-8 text-center"
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          <Zap className="w-6 h-6 text-neon-blue animate-pulse" />
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tighter neon-text-blue italic">
            NEON ARCADE
          </h1>
          <Zap className="w-6 h-6 text-neon-blue animate-pulse" />
        </div>
        <p className="text-zinc-500 font-mono text-xs uppercase tracking-[0.3em]">
          Retro Fusion • v2.0.26
        </p>
      </motion.header>

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar - Info/Stats */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="hidden lg:flex lg:col-span-3 flex-col gap-6"
        >
          <div className="glass-panel p-6 border-l-4 border-l-neon-purple">
            <div className="flex items-center gap-2 mb-4 text-neon-purple">
              <Gamepad2 className="w-5 h-5" />
              <h2 className="font-display text-sm uppercase tracking-widest">Game Log</h2>
            </div>
            <div className="space-y-3 font-mono text-[10px] text-zinc-500 uppercase">
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>System</span>
                <span className="text-neon-green">Online</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Latency</span>
                <span>12ms</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Difficulty</span>
                <span className="text-neon-pink">Hardcore</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 border-l-4 border-l-neon-blue">
            <div className="flex items-center gap-2 mb-4 text-neon-blue">
              <MusicIcon className="w-5 h-5" />
              <h2 className="font-display text-sm uppercase tracking-widest">Audio Engine</h2>
            </div>
            <p className="text-[10px] text-zinc-500 font-mono leading-relaxed">
              Neural synth synthesis active. 44.1kHz / 24-bit studio quality playback enabled.
            </p>
          </div>
        </motion.div>

        {/* Center - Snake Game */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-6 flex justify-center"
        >
          <SnakeGame />
        </motion.div>

        {/* Right Sidebar - Music Player */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-3 flex flex-col items-center lg:items-end gap-8"
        >
          <MusicPlayer />
          
          <div className="hidden lg:block w-full glass-panel p-4 text-center">
            <p className="text-[10px] text-zinc-600 font-mono uppercase tracking-tighter">
              © 2026 Neon Arcade Industries. All rights reserved.
            </p>
          </div>
        </motion.div>
      </main>

      {/* Footer / Mobile Controls Hint */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-12 text-zinc-700 text-[10px] font-mono uppercase tracking-[0.5em] lg:hidden"
      >
        Tap screen to control (Desktop Recommended)
      </motion.footer>
    </div>
  );
}
