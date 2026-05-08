import React from "react";
import { motion } from "motion/react";
import { Zap } from "lucide-react";

export function PremiumGenerator() {
  return (
    <div className="relative w-full max-w-2xl aspect-video flex items-center justify-center p-12">
      {/* Background Glow - The "Aura" of power */}
      <motion.div 
        animate={{ 
          opacity: [0.4, 0.8, 0.4],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 0.05, repeat: Infinity, repeatType: "mirror" }}
        className="absolute w-[130%] h-[130%] bg-brand-gold/15 blur-[140px] rounded-full"
      />

      <div className="relative w-full h-full border border-brand-gold/20 bg-brand-black/60 backdrop-blur-md overflow-hidden flex items-center justify-center tactical-border">
        <div className="absolute inset-0 industrial-grid opacity-20" />
        
        {/* Animated Lightning Strips */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-[2px] h-full bg-brand-gold/40"
              initial={{ left: `${25 * (i + 1)}%`, top: "-100%" }}
              animate={{ top: "100%" }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.7, ease: "linear" }}
            />
          ))}
        </div>

        {/* Core Rotating Components */}
        <div className="relative flex items-center justify-center gap-12">
          {/* Stator (Outer) */}
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute w-72 h-72 border-2 border-dashed border-brand-gold/40 rounded-full"
          />
          
          {/* Rotor (Inner) */}
          <div className="relative flex flex-col items-center">
            <motion.div
              animate={{ 
                rotateY: [0, 360],
                boxShadow: ["0 0 30px rgba(255, 193, 7, 0.3)", "0 0 80px rgba(255, 193, 7, 0.7)", "0 0 30px rgba(255, 193, 7, 0.3)"]
              }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="w-40 h-40 bg-brand-dark border-2 border-brand-gold flex items-center justify-center relative z-10"
              style={{ transformStyle: "preserve-3d" }}
            >
              <Zap className="text-brand-gold glow-gold" size={64} fill="currentColor" />
            </motion.div>
            
            {/* Energy Base - Pulsing Tubes */}
            <div className="mt-10 flex gap-3 h-12 items-end">
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    height: [8, Math.random() * 40 + 10, 8],
                    opacity: [0.2, 1, 0.2]
                  }}
                  transition={{ duration: 0.3, repeat: Infinity, delay: i * 0.05 }}
                  className="w-2 bg-brand-gold shadow-[0_0_10px_rgba(255,193,7,0.5)]"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Floating Technical Tags - Replaced with Visual Feeds */}
        <div className="absolute top-8 left-8 text-left group/tag">
          <div className="text-[9px] font-black text-brand-gold tracking-[0.5em] uppercase mb-3 px-1 border-l-2 border-brand-gold">Telemetry Alpha</div>
          <div className="w-24 h-16 border border-white/10 overflow-hidden relative">
            <img 
              src="https://images.unsplash.com/photo-1590234910081-30949d03bad9?auto=format&fit=crop&q=80&w=300" 
              className="w-full h-full object-cover grayscale brightness-50 group-hover/tag:brightness-100 transition-all duration-500" 
              alt="Thermal View"
            />
            <div className="absolute inset-0 bg-brand-gold/10 mix-blend-overlay" />
            <div className="absolute top-1 left-1 w-1 h-1 bg-brand-gold animate-pulse" />
          </div>
        </div>

        <div className="absolute bottom-8 right-8 text-right group/tag">
          <div className="text-[9px] font-black text-brand-gold tracking-[0.5em] uppercase mb-3 px-1 border-r-2 border-brand-gold">Cycle Frequency</div>
          <div className="w-24 h-16 border border-white/10 overflow-hidden relative ml-auto">
            <img 
              src="https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?auto=format&fit=crop&q=80&w=300" 
              className="w-full h-full object-cover grayscale brightness-50 group-hover/tag:brightness-100 transition-all duration-500" 
              alt="Grid View"
            />
            <div className="absolute inset-0 bg-brand-gold/10 mix-blend-overlay" />
            <div className="absolute bottom-1 right-1 w-1 h-1 bg-brand-gold animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
