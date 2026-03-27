import React from 'react';
import { motion } from 'framer-motion';

const PageLoader: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-[#020408] flex items-center justify-center z-[100]">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] morph-blob bg-cyan-500/[0.04]" />
        <div className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] morph-blob bg-purple-500/[0.03]" style={{ animationDelay: '-3s' }} />
      </div>

      {/* Loader Container */}
      <div className="relative z-10 flex flex-col items-center gap-12">
        {/* Tesseract Animation */}
        <div className="neural-scene w-[200px] h-[200px] flex items-center justify-center relative">
          <div className="absolute inset-0 bg-cyan-500/10 blur-[80px] rounded-full animate-pulse" />

          {/* Outer Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border border-cyan-400/30 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute inset-4 border border-blue-500/20 rounded-full"
          />

          {/* Mini Tesseract */}
          <div className="tesseract-wrapper !w-[100px] !h-[100px]">
            <div className="cube !opacity-60">
              <div className="face front !border-cyan-400/40" style={{ transform: 'rotateY(0deg) translateZ(50px)' }} />
              <div className="face back !border-cyan-400/40" style={{ transform: 'rotateY(180deg) translateZ(50px)' }} />
              <div className="face right !border-cyan-400/40" style={{ transform: 'rotateY(90deg) translateZ(50px)' }} />
              <div className="face left !border-cyan-400/40" style={{ transform: 'rotateY(-90deg) translateZ(50px)' }} />
              <div className="face top !border-cyan-400/40" style={{ transform: 'rotateX(90deg) translateZ(50px)' }} />
              <div className="face bottom !border-cyan-400/40" style={{ transform: 'rotateX(-90deg) translateZ(50px)' }} />
            </div>
          </div>

          {/* Pulsing Core */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-4 h-4 bg-cyan-400 rounded-full shadow-[0_0_30px_#00f2ff,0_0_60px_#00f2ff]"
          />
        </div>

        {/* Loading Text */}
        <div className="space-y-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="orbitron text-xl font-black text-white tracking-[0.5em] uppercase"
          >
            TechOl
          </motion.div>

          {/* Loading Bar */}
          <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1/2 h-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
            />
          </div>

          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[10px] orbitron font-bold text-cyan-400/60 tracking-[0.4em] uppercase"
          >
            Initializing System...
          </motion.div>
        </div>

        {/* Status Indicators */}
        <div className="flex gap-8 text-[9px] orbitron font-bold text-white/30 tracking-widest">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2"
          >
            <motion.div
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-cyan-400"
            />
            LOADING
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-2"
          >
            <motion.div
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
              className="w-1.5 h-1.5 rounded-full bg-purple-400"
            />
            MODULES
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-2"
          >
            <motion.div
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.6 }}
              className="w-1.5 h-1.5 rounded-full bg-green-400"
            />
            SECURING
          </motion.div>
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-8 left-8 text-[8px] orbitron font-bold text-white/10 tracking-widest">
        SYS_BOOT_V4.2
      </div>
      <div className="absolute bottom-8 right-8 text-[8px] orbitron font-bold text-white/10 tracking-widest">
        TECHOL_STUDIO
      </div>
    </div>
  );
};

export default PageLoader;
