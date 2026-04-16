import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Cpu, Activity, ShieldAlert } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg relative flex items-center justify-center p-4 md:p-8 overflow-hidden">
      {/* Background Effects */}
      <div className="scanline" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      
      {/* Decorative Grid Rails */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-px h-full bg-white/5 z-0" />
      <div className="fixed top-1/2 left-0 -translate-y-1/2 w-full h-px bg-white/5 z-0" />

      <main className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Sidebar - System Stats */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-3 space-y-6 hidden lg:block"
        >
          <div className="p-4 border border-neon-cyan/20 bg-black/40 backdrop-blur-md rounded-xl">
            <div className="flex items-center gap-2 mb-4 text-neon-cyan">
              <Terminal className="w-4 h-4" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest">System_Log</span>
            </div>
            <div className="space-y-2 font-mono text-[10px] text-neon-cyan/60">
              <p className="animate-pulse">{">"} INITIALIZING_NEON_OS...</p>
              <p className="delay-75">{">"} LOADING_SNAKE_MODULE... OK</p>
              <p className="delay-150">{">"} AUDIO_DRIVER_V3... OK</p>
              <p className="delay-300">{">"} GLITCH_SUPPRESSION... DISABLED</p>
              <p className="text-neon-magenta animate-pulse">{">"} WARNING: HIGH_NEON_LEVELS</p>
            </div>
          </div>

          <div className="p-4 border border-neon-magenta/20 bg-black/40 backdrop-blur-md rounded-xl">
            <div className="flex items-center gap-2 mb-4 text-neon-magenta">
              <Cpu className="w-4 h-4" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest">Hardware_Usage</span>
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] uppercase">
                  <span>Neural_Core</span>
                  <span>82%</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '82%' }}
                    className="h-full bg-neon-magenta"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] uppercase">
                  <span>VRAM_Buffer</span>
                  <span>45%</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '45%' }}
                    className="h-full bg-neon-cyan"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Center - Main Game */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-6 flex flex-col items-center"
        >
          <div className="mb-8 text-center">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter glitch-text mb-2">
              NEON_SNAKE
            </h1>
            <div className="flex items-center justify-center gap-4 text-[10px] font-mono text-white/40 uppercase tracking-[0.3em]">
              <span>Ver_2.0.4</span>
              <span className="w-1 h-1 bg-white/20 rounded-full" />
              <span>Build_8821</span>
            </div>
          </div>

          <SnakeGame />
        </motion.div>

        {/* Right Sidebar - Music & Alerts */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-3 space-y-6"
        >
          <MusicPlayer />

          <div className="p-4 border border-neon-yellow/20 bg-black/40 backdrop-blur-md rounded-xl">
            <div className="flex items-center gap-2 mb-4 text-neon-yellow">
              <ShieldAlert className="w-4 h-4" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest">Security_Alerts</span>
            </div>
            <div className="p-2 bg-neon-yellow/10 border border-neon-yellow/20 rounded text-[10px] text-neon-yellow font-mono leading-tight">
              UNAUTHORIZED_ACCESS_DETECTED_IN_SECTOR_7. PROCEED_WITH_CAUTION.
            </div>
          </div>

          <div className="flex items-center justify-between px-2">
            <div className="flex gap-1">
              {[1, 2, 3].map(i => (
                <Activity key={i} className="w-4 h-4 text-neon-cyan/30" />
              ))}
            </div>
            <span className="text-[10px] font-mono text-white/20 uppercase">Sync_Stable</span>
          </div>
        </motion.div>

      </main>

      {/* Corner Accents */}
      <div className="fixed top-4 left-4 text-[10px] font-mono text-white/20 uppercase tracking-widest z-50">
        OS_INIT: OK
      </div>
      <div className="fixed bottom-4 right-4 text-[10px] font-mono text-white/20 uppercase tracking-widest z-50">
        © 2026 NEON_CORP
      </div>
    </div>
  );
}
