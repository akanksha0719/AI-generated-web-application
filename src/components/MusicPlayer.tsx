import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Disc } from 'lucide-react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'VOID_WALKER',
    artist: 'NEURAL_PHANTOM',
    image: 'https://picsum.photos/seed/void/400/400',
  },
  {
    id: '2',
    title: 'SYNTH_PULSE',
    artist: 'CYBER_WAVE_LABS',
    image: 'https://picsum.photos/seed/synth/400/400',
  },
  {
    id: '3',
    title: 'CYBER_STRIKE',
    artist: 'BINARY_OVERLORD',
    image: 'https://picsum.photos/seed/cyber/400/400',
  },
];

export default function MusicPlayer() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(30);

  const currentTrack = DUMMY_TRACKS[currentIdx];

  const nextTrack = () => setCurrentIdx((i) => (i + 1) % DUMMY_TRACKS.length);
  const prevTrack = () => setCurrentIdx((i) => (i - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);

  return (
    <div className="flex flex-col w-full max-w-[320px] gap-6">
      <div className="relative group">
        <div className="aspect-square w-full glitch-border overflow-hidden bg-black">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentTrack.id}
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={currentTrack.image}
              alt={currentTrack.title}
              className="w-full h-full object-cover duotone-cyan-magenta"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
            <span className="text-[10px] text-neon-magenta uppercase tracking-[0.2em] font-mono">ENCRYPTED_STREAM</span>
          </div>
        </div>

        {isPlaying && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            className="absolute -top-4 -right-4 bg-dark-void p-2 rounded-full border border-neon-cyan/50 z-10"
          >
            <Disc className="w-6 h-6 text-neon-cyan animate-pulse" />
          </motion.div>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-2xl neon-text-cyan tracking-tighter uppercase truncate">
          {currentTrack.title}
        </h3>
        <p className="text-xs text-neon-magenta opacity-70 tracking-widest font-mono uppercase">
          {currentTrack.artist}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <div className="relative h-1 w-full bg-neon-cyan/10 rounded-full overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-neon-cyan shadow-[0_0_8px_#00f3ff]"
            animate={{ width: isPlaying ? `${progress}%` : `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] opacity-40 font-mono">
          <span>01:23</span>
          <span>SYSTEM_MAX</span>
        </div>
      </div>

      <div className="flex items-center justify-between px-4">
        <button onClick={prevTrack} className="hover:text-neon-magenta transition-colors">
          <SkipBack className="w-5 h-5" />
        </button>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-4 border border-neon-cyan/30 rounded-full hover:bg-neon-cyan/10 transition-all active:scale-95 group"
        >
          {isPlaying ? (
            <Pause className="w-8 h-8 neon-text-magenta" />
          ) : (
            <Play className="w-8 h-8 neon-text-cyan fill-neon-cyan/20" />
          )}
        </button>
        <button onClick={nextTrack} className="hover:text-neon-magenta transition-colors">
          <SkipForward className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-3 px-2 mt-2">
        <Volume2 className="w-4 h-4 opacity-50 text-neon-cyan" />
        <div className="flex-1 h-[2px] bg-neon-cyan/10">
          <div className="w-3/4 h-full bg-neon-cyan/50 shadow-[0_0_4px_#00f3ff]" />
        </div>
      </div>
    </div>
  );
}
