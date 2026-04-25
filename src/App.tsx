/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Activity, Shield, Cpu, ExternalLink, RefreshCw } from 'lucide-react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

function GlitchTitle({ text }: { text: string }) {
  return (
    <div className="relative group">
      <h1 className="text-4xl md:text-6xl font-pixel uppercase tracking-tighter neon-text-cyan select-none">
        {text}
      </h1>
      <motion.span 
        className="absolute top-0 left-0 text-4xl md:text-6xl font-pixel uppercase tracking-tighter text-neon-magenta opacity-0 group-hover:opacity-50"
        animate={{ 
          x: [0, -2, 2, -1, 0],
          y: [0, 1, -1, 1, 0],
          clipPath: [
            'polygon(0 0, 100% 0, 100% 30%, 0 30%)',
            'polygon(0 40%, 100% 40%, 100% 70%, 0 70%)',
            'polygon(0 80%, 100% 80%, 100% 100%, 0 100%)'
          ]
        }}
        transition={{ repeat: Infinity, duration: 0.2 }}
      >
        {text}
      </motion.span>
    </div>
  );
}

export default function App() {
  const [isBooted, setIsBooted] = useState(false);
  const [logLines, setLogLines] = useState<string[]>([]);

  useEffect(() => {
    const lines = [
      'INITIALIZING NEURAL_CORE...',
      'ESTABLISHING ENCRYPTED_STREAM: 0x8F2A...',
      'LOADING MUSIC_MATRICES...',
      'BYPASSING FIREWALL: SYNTH_STRIKE...',
      'READY_TO_INTERFACE.'
    ];
    
    let i = 0;
    const interval = setInterval(() => {
      if (i < lines.length) {
        setLogLines(prev => [...prev, lines[i]]);
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setIsBooted(true), 1000);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-dark-void p-4 md:p-8 flex flex-col items-center">
      <div className="crt-overlay pointer-events-none" />
      
      {!isBooted ? (
        <div className="w-full max-w-lg mt-20 font-mono text-xs uppercase tracking-widest">
          <div className="glitch-border p-6 bg-black/40">
            <div className="flex items-center gap-2 mb-4 text-neon-magenta">
              <RefreshCw className="w-4 h-4 animate-spin-slow" />
              <span>BOOT_SEQUENCE_v4.2.0</span>
            </div>
            <div className="space-y-1">
              {logLines.map((line, i) => (
                <p key={i} className={i === logLines.length - 1 ? 'neon-text-cyan' : 'opacity-40'}>
                  {`> ${line}`}
                </p>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-7xl flex flex-col gap-12"
        >
          {/* Header */}
          <header className="flex flex-col md:flex-row items-center justify-between gap-8 border-b border-neon-cyan/20 pb-8">
            <div className="flex flex-col items-center md:items-start">
              <GlitchTitle text="SYNTH_STRIKE" />
              <div className="flex items-center gap-4 mt-2 text-[10px] uppercase font-mono tracking-[0.4em] opacity-40">
                <span className="flex items-center gap-1">
                  <Activity className="w-3 h-3 text-neon-magenta" /> LIVE_FEED
                </span>
                <span className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-neon-cyan" /> PROTOCOL: SECURE
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 font-mono">
              <div className="flex flex-col">
                <span className="text-[10px] opacity-30 tracking-[0.2em]">CONNECTION</span>
                <span className="text-neon-cyan text-sm">ENCRYPTED_TNL</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] opacity-30 tracking-[0.2em]">REPLICA</span>
                <span className="text-neon-magenta text-sm">#847-XF</span>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 items-start">
            {/* Center Window: Snake Game */}
            <section className="flex flex-col items-center">
              <div className="w-full relative group">
                <div className="absolute -top-3 left-6 px-3 py-1 bg-dark-void border border-neon-cyan/50 z-10 text-[10px] text-neon-cyan tracking-widest uppercase">
                  GAME_LOGIC_MODULE [0]
                </div>
                <div className="p-4 md:p-8 glitch-border bg-black/20 w-full flex justify-center backdrop-blur-sm">
                  <SnakeGame />
                </div>
              </div>
            </section>

            {/* Sidebar: Music Player and Status */}
            <aside className="flex flex-col gap-8">
              <div className="relative group">
                <div className="absolute -top-3 left-6 px-3 py-1 bg-dark-void border border-neon-magenta/50 z-20 text-[10px] text-neon-magenta tracking-widest uppercase">
                  AUDIO_EXPANSION_PACK
                </div>
                <div className="p-6 glitch-border bg-black/20 backdrop-blur-sm">
                  <MusicPlayer />
                </div>
              </div>

              <div className="p-4 border border-neon-cyan/10 bg-black/40 font-mono text-[10px] space-y-4 opacity-60">
                <div className="flex justify-between items-center text-neon-cyan uppercase">
                  <span className="flex items-center gap-2 italic">
                    <Terminal className="w-3 h-3" /> system_stats
                  </span>
                  <span className="animate-pulse">online</span>
                </div>
                <div className="space-y-1 overflow-hidden h-20">
                  <p className="border-l border-neon-magenta pl-2">UPDATING_BUFFER: 1024KB...</p>
                  <p className="border-l border-neon-cyan pl-2">SYNCRONIZING_SNAKE_DATA...</p>
                  <p className="border-l border-neon-magenta pl-2">ENCRYPTION_KEY_ROTATED.</p>
                  <p className="border-l border-neon-cyan pl-2 text-neon-magenta">THREAT_DETECTED: NONE.</p>
                </div>
              </div>
            </aside>
          </main>

          {/* Footer Info */}
          <footer className="mt-12 pt-8 border-t border-neon-cyan/10 flex flex-col md:flex-row justify-between items-center gap-6 opacity-30 font-mono text-[9px] uppercase tracking-[0.3em]">
            <div className="flex items-center gap-8">
              <span>© 2026 NEON_VIVID_LABS</span>
              <span className="hidden md:inline">LOC: UNKNOWN_GRID_7</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1"><Cpu className="w-3 h-3" /> i9-REPLICANT</span>
              <span className="flex items-center gap-1"><ExternalLink className="w-3 h-3" /> DOWNLOAD_DATA</span>
            </div>
          </footer>
        </motion.div>
      )}

      {/* Decorative Elements */}
      <div className="fixed bottom-0 right-0 w-64 h-64 bg-neon-cyan/5 blur-[100px] pointer-events-none" />
      <div className="fixed top-0 left-0 w-64 h-64 bg-neon-magenta/5 blur-[100px] pointer-events-none" />
    </div>
  );
}
