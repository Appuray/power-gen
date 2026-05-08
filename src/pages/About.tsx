import React from "react";
import { motion } from "motion/react";
import { Shield, Target, Zap } from "lucide-react";
import { Counter } from "@/src/components/Counter";

export function About() {
  return (
    <div className="pt-40 pb-32 mesh-bg min-h-screen px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-fixed opacity-[0.04] grayscale" />
        <div className="industrial-grid absolute inset-0 opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-48">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div>
                <span className="text-overline mb-6 block">Strategic Heritage</span>
                <h1 className="text-7xl md:text-[140px] font-display font-black tracking-tighter mb-10 mt-6 leading-[0.8] uppercase">
                    POWER <br/>
                    <span className="text-stroke">LEGACY</span>
                </h1>
                <div className="flex items-center gap-6">
                    <div className="w-12 h-px bg-pg-amber" />
                    <p className="text-pg-muted uppercase tracking-[0.3em] text-[10px] font-black">THE GOLD STANDARD OF ENERGY INFRASTRUCTURE</p>
                </div>
            </div>

            <p className="text-pg-muted leading-relaxed text-xl uppercase tracking-[0.1em] font-medium border-l border-pg-amber/40 pl-12 max-w-xl">
              From the industrial corridors of Maharashtra to the tech hubs of Bangalore, PowerGen Pro is the silent engine behind the "Make in India" movement. We engineer the power that builds the nation.
            </p>
            
            <div className="grid grid-cols-2 gap-16 pt-12 text-left border-t border-white/5">
              <div className="group">
                <div className="text-8xl font-display text-pg-amber mb-4 font-black tracking-tighter glow-text">
                  <Counter value={15} />+
                </div>
                <div className="text-[10px] uppercase font-black tracking-[0.4em] text-pg-dim max-w-[150px] leading-relaxed">Years of Tactical Dominance</div>
              </div>
              <div className="group">
                <div className="text-8xl font-display text-pg-amber mb-4 font-black tracking-tighter glow-text">
                  <Counter value={500} />+
                </div>
                <div className="text-[10px] uppercase font-black tracking-[0.4em] text-pg-dim max-w-[150px] leading-relaxed">Active Deployment Assets</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
             <div className="absolute inset-0 bg-pg-amber/5 -rotate-2 z-0 scale-105 blur-2xl" />
             <div className="relative z-10 border border-white/10 group overflow-hidden shadow-2xl tactical-border">
               <img 
                src="https://images.unsplash.com/photo-1541933224312-0595304323eb?auto=format&fit=crop&q=80&w=1200" 
                className="grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
                alt="PowerGen Team" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-pg-black via-transparent to-transparent opacity-80" />
               <div className="absolute bottom-12 left-12">
                 <div className="text-pg-amber text-[10px] font-black tracking-[0.4em] uppercase mb-4">Central Ops Hub</div>
                 <div className="text-white font-display text-4xl font-black tracking-tighter uppercase leading-none">Mumbai Strategic <br/>Facility</div>
               </div>
             </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5 shadow-2xl mb-40">
          {[
            { t: "Absolute Reliability", d: "Zero downtime is not a goal; it's our foundational operating protocol for every mission-critical site.", icon: Shield },
            { t: "Industrial Precision", d: "Rigorous ISO-compliant diagnostics on 100% of units before tactical field deployment.", icon: Target },
            { t: "High-Velocity Support", d: "Command center support that remains operational 24/7/365 to ensure your infrastructure dominance.", icon: Zap }
          ].map((m, idx) => (
            <motion.div 
              key={m.t}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-16 group card-hover relative overflow-hidden"
            >
              <div className="absolute -right-5 -bottom-5 text-pg-amber/[0.02] text-9xl font-display font-black group-hover:scale-110 transition-transform">0{idx+1}</div>
              <m.icon className="text-pg-amber mb-10 group-hover:scale-110 transition-transform duration-500" size={48} />
              <h3 className="text-white text-4xl font-display font-black tracking-tight mb-8 group-hover:text-pg-amber transition-colors uppercase leading-none">{m.t}</h3>
              <p className="text-pg-dim text-[11px] leading-relaxed uppercase tracking-[0.15em] opacity-80 group-hover:opacity-100 transition-opacity max-w-[240px]">{m.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
