import React from "react";
import { motion } from "motion/react";
import { Zap, Activity, Shield, Cpu } from "lucide-react";

export function GeneratorVisual() {
  return (
    <div className="relative w-full max-w-xl aspect-square glass-elevated border-pg-border-gold overflow-hidden tactical-border group shadow-2xl">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="/generator-anatomy.png" 
          alt="Industrial Generator Internal View" 
          className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pg-black via-pg-black/40 to-transparent" />
        <div className="absolute inset-0 industrial-grid opacity-10" />
      </div>
      
      {/* HUD Elements */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Scanning Line */}
        <motion.div 
          animate={{ top: ["0%", "100%", "0%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-pg-amber to-transparent opacity-30 shadow-[0_0_15px_rgba(245,166,35,0.5)]"
        />

        {/* HUD Data Points */}
        <HUDPoint top="20%" left="30%" label="CORE ENGINE" value="88%" icon={Activity} delay={0.2} />
        <HUDPoint top="45%" left="70%" label="ALTERNATOR" value="SYNC" icon={Zap} delay={0.5} />
        <HUDPoint top="75%" left="40%" label="CONTROL UNIT" value="v4.2" icon={Cpu} delay={0.8} />
        <HUDPoint top="60%" left="15%" label="COOLING" value="OPTIMAL" icon={Shield} delay={1.1} />

        {/* Circular Scanning HUD */}
        <div className="absolute bottom-10 right-10 opacity-20">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-32 h-32 border border-dashed border-pg-amber rounded-full"
            />
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-1 h-1 bg-pg-amber rounded-full glow-gold" />
            </div>
        </div>
      </div>

      {/* Decorative Technical Overlay */}
      <div className="absolute top-6 left-6 z-20">
        <div className="text-[10px] font-black text-pg-amber/60 uppercase tracking-[0.4em] mb-2">Diagnostic Scan</div>
        <div className="flex gap-1.5">
          {[...Array(6)].map((_, i) => (
            <motion.div 
              key={i}
              animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
              className="w-1 h-3 bg-pg-amber shadow-[0_0_5px_rgba(245,166,35,0.3)]" 
            />
          ))}
        </div>
      </div>

      {/* Corner Data Badge */}
      <div className="absolute bottom-6 left-6 z-20 glass-amber px-4 py-2 border-pg-border-gold">
         <div className="text-[8px] font-bold text-pg-muted uppercase tracking-widest mb-1">System Health</div>
         <div className="text-sm font-display text-pg-amber">99.98% OPS READY</div>
      </div>
    </div>
  );
}

function HUDPoint({ top, left, label, value, icon: Icon, delay }: any) {
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay, duration: 1 }}
            className="absolute flex items-center gap-4"
            style={{ top, left }}
        >
            <div className="relative">
                <div className="w-2 h-2 bg-pg-amber rounded-full glow-gold-strong" />
                <motion.div 
                    animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-pg-amber rounded-full"
                />
            </div>
            <div className="glass px-3 py-1.5 border-pg-border-gold backdrop-blur-md">
                <div className="text-[8px] font-black text-pg-muted uppercase tracking-[0.2em] mb-0.5">{label}</div>
                <div className="flex items-center gap-2">
                    <Icon size={10} className="text-pg-amber" />
                    <span className="text-[10px] font-bold text-pg-text tracking-wider">{value}</span>
                </div>
            </div>
        </motion.div>
    )
}
