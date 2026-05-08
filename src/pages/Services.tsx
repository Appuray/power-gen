import React from "react";
import { motion } from "motion/react";
import { Zap, Wrench, Shield, Clock, Workflow, Fuel, ShieldCheck, ArrowRight } from "lucide-react";

const SERVICES = [
  { title: "Silent DG Rentals", desc: "Short and long term rentals of acoustic-enclosed silent diesel generator sets for hospitals, residential clusters, and events.", icon: Zap },
  { title: "Fleet Maintenance", desc: "Full-spectrum preventative maintenance protocols keeping your on-site rental units at 99.9% reliability.", icon: Workflow },
  { title: "24/7 Rapid Response", desc: "Immediate tactical field intervention for mechanical or electrical failures on rental deployments. 4-hour SLA.", icon: Shield },
  { title: "Power Command (AMC)", desc: "Comprehensive Annual Maintenance Contracts for enterprise clients, including predictive fault analysis and parts.", icon: Clock },
  { title: "Turnkey Installation", desc: "Expert on-site engineering including heavy-duty cabling, ATS synchronization, and full-load balancing protocols.", icon: Wrench },
  { title: "Fuel Command", desc: "Managed fuel supply chain providing premium high-velocity diesel directly to your deployment site.", icon: Fuel }
];

export function Services() {
  return (
    <div className="min-h-screen bg-pg-black pt-40 pb-40 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-fixed opacity-[0.05] grayscale" />
        <div className="industrial-grid absolute inset-0 opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-pg-black via-transparent to-pg-black" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-32"
        >
          <span className="text-overline mb-6 block">Industrial Core Solutions</span>
          <h1 className="text-7xl md:text-[140px] font-display font-black tracking-tighter mb-10 uppercase leading-[0.8]">ELITE <br/><span className="text-stroke">PROTOCOLS</span></h1>
          <div className="flex items-center gap-6">
             <div className="w-16 h-px bg-pg-amber" />
             <p className="text-pg-muted uppercase tracking-[0.3em] text-xs font-bold">TOTAL LIFECYCLE INFRASTRUCTURE DOMINANCE</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 shadow-2xl">
          {SERVICES.map((s, idx) => (
            <motion.div 
              key={s.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-12 group card-hover relative overflow-hidden"
            >
              <div className="absolute -right-5 -bottom-5 text-pg-amber/[0.03] text-8xl font-display font-black group-hover:scale-110 transition-transform">0{idx+1}</div>
              <div className="relative z-10">
                <div className="w-16 h-16 border border-pg-amber/20 flex items-center justify-center mb-10 group-hover:bg-pg-amber transition-all duration-700">
                  <s.icon className="text-pg-amber group-hover:text-pg-black transition-colors duration-500" size={28} />
                </div>
                <h2 className="text-3xl font-display font-black tracking-tight mb-6 group-hover:text-pg-amber transition-colors duration-500 uppercase">{s.title}</h2>
                <p className="text-pg-dim leading-relaxed text-[11px] uppercase tracking-[0.2em] font-medium opacity-80 group-hover:opacity-100 transition-opacity duration-500 max-w-[280px]">{s.desc}</p>
                
                <div className="mt-12 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    <span className="text-[10px] font-black tracking-[0.4em] text-pg-amber uppercase">INITIALIZE</span>
                    <ArrowRight size={14} className="text-pg-amber" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Operational Command Section */}
        <section className="mt-60 relative">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-px h-40 bg-gradient-to-b from-transparent to-pg-amber/30" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <div className="relative order-2 lg:order-1">
               <div className="relative group p-4 border border-white/5">
                 <div className="absolute -inset-2 border border-pg-amber/10 translate-x-4 translate-y-4 -z-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-1000" />
                 <img 
                   src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1200" 
                   alt="Operations Center" 
                   className="w-full grayscale hover:grayscale-0 transition-all duration-1000 tactical-border"
                 />
                 <div className="absolute -top-10 -right-10 bg-pg-amber p-10 glow-gold-strong shadow-2xl">
                    <ShieldCheck className="text-pg-black" size={48} fill="currentColor" />
                 </div>
               </div>
               {/* Decorative data badge */}
               <div className="absolute -bottom-10 -left-10 glass-amber p-8 border-pg-border-gold shadow-2xl hidden md:block">
                  <div className="text-[10px] font-black text-pg-dim uppercase tracking-[0.4em] mb-2">Network Health</div>
                  <div className="text-2xl font-display text-pg-amber">99.99% SYSTEM LOAD OK</div>
               </div>
            </div>
            
            <div className="order-1 lg:order-2 text-left space-y-12">
               <div>
                  <span className="text-overline mb-6 block">H24 Operational Continuity</span>
                  <h2 className="text-6xl md:text-[100px] font-display font-black tracking-tighter uppercase mb-10 leading-[0.8]">THE COMMAND <br/><span className="gradient-text glow-text">PROTOCOL</span></h2>
                  <p className="text-pg-muted text-xl uppercase tracking-[0.1em] font-medium leading-relaxed max-w-xl">
                    Our support matrix is linked directly to your facility. We don't just maintain equipment; we ensure your industrial momentum never stalls.
                  </p>
               </div>

               <div className="space-y-12">
                {[
                  { title: "PREVENTIVE OPS", desc: "Real-time remote telemetry & automated health checks every 4 hours." },
                  { title: "RAPID DEPLOYMENT", desc: "Express logistics network ensuring spare parts reach any site in India within H-6." },
                  { title: "EXPERT CADRE", desc: "ISO-certified technicians with military-grade precision in power diagnostics." }
                ].map((item, idx) => (
                  <div key={item.title} className="group relative pl-12 border-l border-white/10 hover:border-pg-amber transition-all duration-500">
                    <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 bg-pg-amber rounded-full glow-gold scale-0 group-hover:scale-100 transition-transform duration-500" />
                    <div className="text-pg-amber font-black uppercase text-[11px] tracking-[0.4em] mb-4 group-hover:glow-text transition-all">{item.title}</div>
                    <p className="text-pg-dim text-xs uppercase tracking-widest leading-relaxed max-w-lg group-hover:text-pg-muted transition-colors">{item.desc}</p>
                  </div>
                ))}
               </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
