import React, { useState } from "react";
import { motion } from "motion/react";
import { FLEET_DATA } from "@/src/lib/constants";
import { formatCurrency, cn } from "@/src/lib/utils";
import { Link } from "react-router-dom";
import { ArrowRight, Box } from "lucide-react";

export function Fleet() {
  const [filter, setFilter] = useState("all");

  const filteredFleet = filter === "all" 
    ? FLEET_DATA 
    : FLEET_DATA.filter(gen => {
        if (filter === "small") return gen.kva_rating <= 50;
        if (filter === "medium") return gen.kva_rating > 50 && gen.kva_rating <= 200;
        if (filter === "large") return gen.kva_rating > 200;
        return true;
      });

  return (
    <div className="pt-40 pb-32 px-4 sm:px-6 mesh-bg min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-fixed opacity-[0.05] grayscale" />
        <div className="industrial-grid absolute inset-0 opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-12 relative z-10">
          <div>
            <span className="text-overline mb-6 block">Hardware Manifest</span>
            <h1 className="text-7xl md:text-[140px] font-display font-black tracking-tighter mb-10 uppercase leading-[0.8]">
              TACTICAL <br/>
              <span className="text-stroke">FLEET</span>
            </h1>
            <div className="flex items-center gap-6">
                <div className="w-12 h-px bg-pg-amber" />
                <p className="text-pg-muted uppercase tracking-[0.4em] text-[10px] font-black">
                  HIGH-VELOCITY POWER SYSTEMS DEPLOYMENT (50+ UNITS)
                </p>
            </div>
          </div>
          
          <div className="flex bg-pg-black/60 p-1 border border-white/5 tactical-border backdrop-blur-md">
            {["all", "small", "medium", "large"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-8 py-4 font-black uppercase text-[10px] tracking-[0.2em] transition-all whitespace-nowrap ${
                  filter === f ? "bg-pg-amber text-pg-black glow-gold shadow-lg" : "text-pg-dim hover:text-pg-amber"
                }`}
              >
                {f === "all" ? "TOTAL OPS" : f === "small" ? "10-50 KVA" : f === "medium" ? "50-200 KVA" : "500+ KVA"}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          {filteredFleet.map((gen) => (
            <motion.div 
              key={gen.id} 
              variants={{
                hidden: { opacity: 0, scale: 0.95 },
                visible: { opacity: 1, scale: 1 }
              }}
              className="glass !p-0 group relative overflow-hidden flex flex-col tactical-border card-hover"
            >
              <div className="h-96 overflow-hidden relative">
                <img 
                  src={gen.image_url} 
                  alt={gen.name} 
                  className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pg-black via-pg-black/20 to-transparent opacity-90" />
                <div className="absolute top-6 right-6 bg-pg-amber text-pg-black font-black text-[11px] px-6 py-2.5 uppercase tracking-[0.3em] glow-gold-strong shadow-2xl">
                  {gen.kva_rating} KVA
                </div>
                <div className={`absolute bottom-6 left-6 font-black text-[10px] px-5 py-2.5 uppercase tracking-[0.3em] backdrop-blur-md border ${
                  gen.status === "available" ? "border-pg-amber text-pg-amber bg-pg-black/60" : "border-red-500 text-red-500 bg-pg-black/60"
                }`}>
                  <span className="flex items-center gap-3">
                    <span className={cn("w-2 h-2 rounded-full animate-pulse", gen.status === "available" ? "bg-pg-amber" : "bg-red-500")} />
                    {gen.status === "available" ? "READY FOR DEPLOYMENT" : "UNIT DEPLOYED"}
                  </span>
                </div>
              </div>
              <div className="p-12 flex-1 flex flex-col relative">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-pg-amber/10" />
                <div className="mb-12">
                  <div className="text-pg-amber/60 text-[10px] font-black uppercase tracking-[0.5em] mb-4">{gen.brand} OPERATIONAL UNIT</div>
                  <h3 className="text-4xl font-display font-black tracking-tight mb-6 group-hover:text-pg-amber transition-colors uppercase leading-none">{gen.name}</h3>
                  <div className="h-px w-16 bg-pg-amber/30 group-hover:w-full transition-all duration-1000" />
                </div>
                
                <div className="grid grid-cols-2 gap-10 mb-12">
                  <div className="space-y-2">
                    <span className="text-pg-dim text-[10px] uppercase font-black tracking-[0.4em]">Topology</span>
                    <div className="text-pg-text font-bold text-sm uppercase tracking-widest">{gen.phase} Phase</div>
                  </div>
                  <div className="space-y-2">
                    <span className="text-pg-dim text-[10px] uppercase font-black tracking-[0.4em]">Propulsion</span>
                    <div className="text-pg-text font-bold text-sm uppercase tracking-widest">{gen.fuel_type}</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6 py-10 border-y border-white/5 mb-12 bg-white/[0.01]">
                  <div className="text-center">
                    <div className="text-[9px] uppercase tracking-[0.4em] text-pg-dim mb-3 font-black">Daily</div>
                    <div className="text-xs font-bold tracking-tight text-pg-text">{formatCurrency(gen.daily_rate).replace(".00", "")}</div>
                  </div>
                  <div className="text-center border-x border-white/5">
                    <div className="text-[9px] uppercase tracking-[0.4em] text-pg-dim mb-3 font-black">Weekly</div>
                    <div className="text-xs font-bold tracking-tight text-pg-text">{formatCurrency(gen.weekly_rate).replace(".00", "")}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[9px] uppercase tracking-[0.4em] text-pg-dim mb-3 font-black">Monthly</div>
                    <div className="text-sm font-black tracking-tighter text-pg-amber glow-text-subtle">{formatCurrency(gen.monthly_rate).replace(".00", "")}</div>
                  </div>
                </div>

                <Link
                  to="/booking"
                  state={{ generatorId: gen.id }}
                  className="btn-primary w-full py-6 group/btn"
                >
                  <span className="flex items-center justify-center gap-4">
                    INITIALIZE DEPLOYMENT <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform" />
                  </span>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
