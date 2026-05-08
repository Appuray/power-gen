import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, Activity, ShieldCheck } from "lucide-react";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("PRIMARY SYSTEMS: INITIALIZING");
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsVisible(false), 800);
          return 100;
        }
        
        const diff = Math.random() * 15;
        const next = Math.min(oldProgress + diff, 100);
        
        if (next > 20 && next < 40) setStatus("CRANKING ENGINE: COMPRESSION START");
        if (next > 40 && next < 70) setStatus("FUEL INJECTION: STABILIZING RPM");
        if (next > 70 && next < 90) setStatus("VOLTAGE OUTPUT: 440V SYNC");
        if (next > 90) setStatus("GRID STATUS: LIVE & STABLE");
        
        return next;
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[10000] bg-brand-black flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Background FX */}
          <div className="absolute inset-0 noise-overlay opacity-20" />
          <div className="industrial-grid absolute inset-0 opacity-10" />
          
          <div className="relative w-80 text-left">
            <div className="scan-line opacity-20" />
            
            {/* Top Stats */}
            <div className="flex justify-between items-end mb-12">
              <div className="space-y-1">
                <div className="text-[10px] font-black tracking-[0.4em] text-brand-gold opacity-50 uppercase">Asset ID</div>
                <div className="text-sm font-display text-white">PGP-SYS-2026-B</div>
              </div>
              <div className="text-right">
                <ShieldCheck size={24} className="text-brand-gold glow-gold mb-2 ml-auto" />
                <div className="text-[8px] font-black tracking-widest text-brand-gold uppercase">Secure Sync</div>
              </div>
            </div>

            {/* Generator Core Vis */}
            <div className="relative h-40 w-full mb-12 border border-white/5 bg-brand-dark-2 overflow-hidden flex items-center justify-center">
               <motion.div 
                 animate={{ 
                   scale: [1, 1.05, 1],
                   opacity: [0.3, 0.6, 0.3]
                 }}
                 transition={{ duration: 0.2, repeat: Infinity }}
                 className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,193,7,0.1)_0%,transparent_70%)]"
               />
               <div className="relative flex flex-col items-center gap-4">
                  <Zap size={48} className={`transition-colors duration-300 ${progress > 40 ? 'text-brand-gold glow-gold' : 'text-white/10'}`} />
                  <div className="flex gap-1 h-4 items-end">
                    {[...Array(12)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ 
                          height: progress > (i * 8) ? [8, 16, 8] : 2,
                          opacity: progress > (i * 8) ? 1 : 0.1
                        }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.05 }}
                        className="w-1 bg-brand-gold"
                      />
                    ))}
                  </div>
               </div>
            </div>

            {/* Progress Area */}
            <div className="space-y-4">
              <div className="flex justify-between items-center px-1">
                <span className="text-[9px] font-black text-brand-gold uppercase tracking-[0.3em]">{status}</span>
                <span className="text-xs font-display text-white">{Math.round(progress)}%</span>
              </div>
              
              <div className="h-[2px] w-full bg-white/5 relative overflow-hidden">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-brand-gold glow-gold"
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "linear", duration: 0.15 }}
                />
              </div>

              <div className="flex justify-between text-[8px] font-black text-brand-text-dim tracking-widest uppercase">
                <span>Phase: {progress < 50 ? 'L-1 STARTUP' : 'L-2 STABLE'}</span>
                <span>Amps: {progress < 100 ? (progress * 12.5).toFixed(1) : '1250.0'}</span>
              </div>
            </div>
          </div>

          {/* Large text bg */}
          <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none opacity-[0.02] select-none">
            <h1 className="text-[25vw] font-display font-medium tracking-tighter leading-none whitespace-nowrap mb-[-5vw]">POWERGEN PRO</h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
