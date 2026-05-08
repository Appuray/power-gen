import React, { useState } from "react";
import { Hero } from "@/src/components/Hero";
import { Wrench, Zap, AlertTriangle, ShieldCheck, Truck, Droplets, ArrowRight, CheckCircle2, Star, ChevronDown, ChevronUp, Calculator, Phone, Activity, Shield, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { cn } from "@/src/lib/utils";
import { FLEET_DATA } from "@/src/lib/constants";
import { formatCurrency } from "@/src/lib/utils";
import { GeneratorVisual } from "@/src/components/GeneratorVisual";

const SERVICES = [
  {
    icon: <Zap className="text-pg-amber" />,
    title: "Silent DG Rental",
    desc: "Acoustic-enclosed silent generator rental for hospitals, events, and residential sites, 10KVA to 1250KVA.",
    slug: "rental"
  },
  {
    icon: <Wrench className="text-pg-amber" />,
    title: "On-Site Maintenance",
    desc: "Rigorous engine health diagnostics and scheduled oil/filter changes by expert on-site technicians.",
    slug: "maintenance"
  },
  {
    icon: <AlertTriangle className="text-pg-amber" />,
    title: "Emergency Repair",
    desc: "High-velocity 24/7 technical fallback team for immediate correction of major breakdown incidents.",
    slug: "repair"
  },
  {
    icon: <ShieldCheck className="text-pg-amber" />,
    title: "Fixed-Cost AMC",
    desc: "Enterprise-grade Annual Maintenance Contracts including spare parts inventory and priority response.",
    slug: "amc"
  },
  {
    icon: <Truck className="text-pg-amber" />,
    title: "Site Engineering",
    desc: "Deep site technical analysis, professional cabling, and ATS synchronization for complex installations.",
    slug: "installation"
  },
  {
    icon: <Droplets className="text-pg-amber" />,
    title: "Fuel Logistics",
    desc: "Direct-to-site high-grade diesel logistics pipeline ensuring zero-downtime operational runtime.",
    slug: "fuel"
  }
];

const FAQS = [
  { q: "What generator sizes do you offer?", a: "We offer a wide range of generators from 10KVA silent sets for small offices up to 1250KVA industrial power plants." },
  { q: "Do you provide fuel with the generator?", a: "Yes, we offer fueling services. We can deliver high-quality diesel directly to your site and manage top-ups if needed." },
  { q: "What is included in maintenance service?", a: "Maintenance includes engine oil change, filter replacements, battery health check, control panel testing, and load bank verification." },
  { q: "How quickly can you deliver?", a: "For standard units, we deliver within 24 hours. Emergency units can be deployed within 4-6 hours in major hubs like Mumbai, Delhi, and Bangalore." },
];

const TESTIMONIALS = [
  { name: "Rajat Sharma", company: "Metro Textiles", text: "PowerGen Pro has been our partner for 3 years. Their 24/7 support actually means 24/7. Never faced a power loss during production.", rating: 5 },
  { name: "Priya Iyer", company: "EventWorks", text: "Rented 3 silent generators for a 3-day outdoor exhibition in Bangalore. Flawless execution and silent operation as promised.", rating: 5 },
  { name: "Vikram Malhotra", company: "City Hospital", text: "Critical backup is everything for us. PowerGen's maintenance team is highly professional and thorough.", rating: 5 },
];

function FAQItem({ q, a }: { q: string, a: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/5">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left hover:text-pg-amber transition-colors group"
      >
        <span className="font-bold uppercase tracking-widest text-xs md:text-sm group-hover:pl-2 transition-all duration-300">{q}</span>
        {isOpen ? <ChevronUp size={16} className="text-pg-amber" /> : <ChevronDown size={16} />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-pg-muted text-sm leading-relaxed max-w-3xl italic">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PriceCalculator() {
  const [kva, setKva] = useState(100);
  const [days, setDays] = useState(7);
  
  const dailyRate = kva * 150; 
  const total = dailyRate * days;
  const discount = days >= 30 ? 0.2 : days >= 7 ? 0.1 : 0;
  const finalTotal = total * (1 - discount);

  return (
    <div className="glass-elevated p-8 border-pg-border-gold relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity rotate-12 group-hover:rotate-0 transition-all duration-700">
        <Calculator size={80} className="text-pg-amber" />
      </div>
      <h3 className="text-xl font-display uppercase tracking-tight mb-8">System Cost Estimator</h3>
      <div className="space-y-8 mb-10">
        <div>
          <label className="block text-[8px] uppercase tracking-[0.4em] font-black text-pg-dim mb-4">Capacity Threshold (KVA)</label>
          <input 
            type="range" min="10" max="1000" step="10" 
            value={kva} onChange={(e) => setKva(parseInt(e.target.value))}
            className="w-full h-1 bg-white/5 rounded-full appearance-none cursor-pointer accent-pg-amber"
          />
          <div className="flex justify-between mt-4 text-pg-amber font-black text-lg tracking-tighter">{kva} KVA</div>
        </div>
        <div>
          <label className="block text-[8px] uppercase tracking-[0.4em] font-black text-pg-dim mb-4">Deployment Window (Days)</label>
          <input 
            type="range" min="1" max="365" 
            value={days} onChange={(e) => setDays(parseInt(e.target.value))}
            className="w-full h-1 bg-white/5 rounded-full appearance-none cursor-pointer accent-pg-amber"
          />
          <div className="flex justify-between mt-4 text-pg-amber font-black text-lg tracking-tighter">{days} Days</div>
        </div>
      </div>
      <div className="pt-8 border-t border-white/5 relative">
        <div className="flex justify-between text-[9px] uppercase font-black tracking-[0.3em] text-pg-dim mb-3">
           <span>Projected Quote</span>
           {discount > 0 && <span className="text-green-500 font-bold">{(discount * 100)}% VOLUME REBATE</span>}
        </div>
        <div className="text-5xl font-display text-pg-text tracking-tighter glow-text-subtle">{formatCurrency(finalTotal)}</div>
        <p className="text-[8px] text-pg-dim mt-6 uppercase tracking-widest leading-relaxed">
          *Technical site assessment required for final mission parameters.
        </p>
      </div>
    </div>
  );
}

export function Home() {
  return (
    <div className="overflow-x-hidden">
      <Hero />

      {/* Strategic Partners Ticker */}
      <section className="py-12 border-y border-white/[0.04] bg-pg-black/50 overflow-hidden relative">
        <div className="absolute inset-0 industrial-grid opacity-5 pointer-events-none" />
        <div className="flex whitespace-nowrap animate-scroll items-center gap-24">
          {[
            "RELIANCE IND.", "TATA PROJECTS", "LARSEN & TOUBRO", "ADANI POWER", 
            "GMR GROUP", "JSW STEEL", "HINDUSTAN ZINC", "VEDANTA",
            "RELIANCE IND.", "TATA PROJECTS", "LARSEN & TOUBRO", "ADANI POWER"
          ].map((partner, idx) => (
            <div key={idx} className="text-pg-dim/30 font-display text-4xl tracking-tighter uppercase flex items-center gap-6">
              <div className="w-2 h-2 bg-pg-amber rounded-full opacity-20" />
              {partner}
            </div>
          ))}
        </div>
      </section>

      {/* Anatomy of Power Section */}
      <section className="section-xl px-6 relative overflow-hidden mesh-hero">
         <div className="absolute inset-0 industrial-grid opacity-10 pointer-events-none" />
         
         <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
            {/* Visual Side */}
            <motion.div 
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
               className="flex-1 order-2 lg:order-1 relative"
            >
               <GeneratorVisual />
               <div className="absolute -inset-10 bg-pg-amber/10 blur-[100px] -z-10 rounded-full" />
            </motion.div>
            
            {/* Content Side */}
            <div className="flex-1 order-1 lg:order-2 text-left space-y-12">
               <div>
                  <motion.div 
                     initial={{ opacity: 0, y: 10 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     className="flex items-center gap-4 mb-6"
                  >
                     <div className="w-12 h-[1px] bg-pg-amber" />
                     <span className="text-overline">Engineered Dominance</span>
                  </motion.div>
                  
                  <h2 className="text-6xl md:text-8xl font-display font-black tracking-tighter uppercase leading-[0.9] mb-8">
                     THE ANATOMY <br/>
                     <span className="gradient-text glow-text">OF POWER</span>
                  </h2>
                  
                  <p className="text-pg-muted text-lg uppercase tracking-[0.1em] font-medium leading-relaxed max-w-xl">
                     Beyond the steel enclosure lies a synchronized ecosystem of industrial momentum. We engineer every micron for absolute reliability in Bharat's most extreme conditions.
                  </p>
               </div>

               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative">
                 <div className="absolute -left-10 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-pg-amber/20 to-transparent hidden lg:block" />
                 
                 {[
                   { title: "KINETIC PRECISION", desc: "Heavy-duty pistons forged for 24/7 heavy industrial load without failure.", icon: Activity },
                   { title: "EM-SYNC STABILITY", desc: "AVR-stabilized brushless alternators for sensitive digital infrastructure.", icon: Zap },
                   { title: "THERMAL CONTROL", desc: "Advanced jacket cooling systems maintaining sub-80°C operation levels.", icon: Shield },
                   { title: "VIBRO-ISOLATION", desc: "Military-grade acoustic mountings ensuring sub-75dB silent performance.", icon: Cpu }
                 ].map((item, idx) => (
                   <motion.div 
                     key={item.title} 
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: idx * 0.1 }}
                     className="group"
                   >
                     <div className="flex items-center gap-3 mb-3">
                        <item.icon size={14} className="text-pg-amber" />
                        <div className="text-[10px] font-black uppercase text-pg-amber tracking-[0.3em] group-hover:glow-text transition-all">{item.title}</div>
                     </div>
                     <p className="text-pg-dim text-[11px] uppercase tracking-widest leading-relaxed group-hover:text-pg-muted transition-colors">{item.desc}</p>
                   </motion.div>
                 ))}
               </div>

               <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
               >
                  <Link to="/services" className="btn-outline px-10 py-4 group">
                     View Technical Specs <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
               </motion.div>
            </div>
         </div>
      </section>

      {/* Services Section */}
      <section className="section-xl px-6 relative overflow-hidden mesh-bg">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-pg-amber/5 blur-[200px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto relative">
          <div className="mb-24">
            <span className="text-overline">India's Energy Command</span>
            <h2 className="text-7xl md:text-[140px] mt-4 font-display font-black tracking-tighter leading-[0.8] uppercase">BHARAT <br/><span className="text-stroke">MOMENTUM</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {SERVICES.map((svc, idx) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.8 }}
                className="glass-elevated p-10 card-hover group relative overflow-hidden border-white/[0.05]"
              >
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-pg-amber/5 rounded-full blur-3xl group-hover:bg-pg-amber/10 transition-all duration-700" />
                <div className="mb-12 w-20 h-20 border border-pg-amber/20 flex items-center justify-center group-hover:bg-pg-amber transition-all duration-700 glow-gold">
                  {React.cloneElement(svc.icon as React.ReactElement<{ className?: string; size?: number }>, { 
                    className: "group-hover:text-pg-black transition-colors duration-500",
                    size: 32
                  })}
                </div>
                <h3 className="text-3xl mb-6 font-display font-black tracking-tight group-hover:text-pg-amber transition-colors duration-500 uppercase">{svc.title}</h3>
                <p className="text-pg-dim text-[11px] leading-relaxed mb-12 uppercase tracking-[0.15em] opacity-80 group-hover:opacity-100 transition-opacity">
                  {svc.desc}
                </p>
                <Link to="/services" className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-pg-amber group/link">
                  Detailed Protocols <ArrowRight size={14} className="group-hover/link:translate-x-2 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Preview Section */}
      <section className="section-lg px-6 bg-pg-black relative overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-5" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
            <div>
              <span className="text-overline">Strategic Assets</span>
              <h2 className="text-6xl md:text-9xl mt-4 font-display font-black tracking-tighter uppercase leading-[0.8]">THE <br/><span className="text-stroke">FLEET</span></h2>
            </div>
            <Link to="/fleet" className="btn-outline px-10 py-4">
              EXPLORE ALL DEPLOYED ASSETS (50+)
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {FLEET_DATA.slice(0, 3).map((gen) => (
              <div key={gen.id} className="glass card-hover overflow-hidden tactical-border group">
                <div className="h-80 overflow-hidden relative">
                  <img src={gen.image_url} alt={gen.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-pg-black/90 via-pg-black/20 to-transparent" />
                  <div className="absolute top-6 right-6 bg-pg-amber text-pg-black font-black text-[10px] px-5 py-2.5 uppercase tracking-[0.3em] glow-gold-strong shadow-2xl">
                    {gen.kva_rating} KVA
                  </div>
                </div>
                <div className="p-10 relative">
                   <div className="absolute -top-1/2 left-0 w-full h-px bg-pg-amber/20 glow-gold" />
                  <div className="text-pg-amber/50 text-[10px] uppercase font-black tracking-[0.4em] mb-4">{gen.brand} OPERATIONAL UNIT</div>
                  <h3 className="text-3xl mb-8 font-display font-black tracking-tight uppercase transition-colors group-hover:text-pg-amber">{gen.name}</h3>
                  
                  <div className="grid grid-cols-2 gap-8 mb-10 pt-8 border-t border-white/5">
                    <div className="space-y-1">
                        <div className="text-[10px] uppercase tracking-[0.3em] font-black text-pg-dim">FUEL SOURCE</div>
                        <div className="text-pg-text font-bold text-sm tracking-widest">{gen.fuel_type}</div>
                    </div>
                    <div className="space-y-1">
                        <div className="text-[10px] uppercase tracking-[0.3em] font-black text-pg-dim">POWER PHASE</div>
                        <div className="text-pg-text font-bold text-sm tracking-widest">{gen.phase}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-10 border-t border-white/5">
                    <div>
                      <div className="text-[9px] uppercase tracking-[0.4em] font-black text-pg-dim mb-2">DAILY DEPLOYMENT RATE</div>
                      <div className="text-pg-amber font-black text-3xl tracking-tighter">{formatCurrency(gen.daily_rate)} <span className="text-[10px] text-pg-dim uppercase tracking-widest ml-1">/ DAY</span></div>
                    </div>
                    <Link to="/booking" className="w-14 h-14 border border-pg-amber/20 flex items-center justify-center text-pg-text hover:bg-pg-amber hover:text-pg-black transition-all duration-500 hover:glow-gold hover:scale-105 active:scale-95">
                      <ArrowRight size={24} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-xl px-6 mesh-bg overflow-hidden relative">
         <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-24 items-center">
            <div className="flex-1 w-full text-left space-y-16">
               <div>
                  <span className="text-overline">Operational Intelligence</span>
                  <h2 className="text-7xl md:text-[120px] mt-6 mb-8 font-display font-black tracking-tighter uppercase leading-[0.8]">THE POWER <br/><span className="gradient-text glow-text">GRID IQ</span></h2>
                  <p className="text-pg-muted text-xl uppercase tracking-[0.1em] font-medium leading-relaxed max-w-2xl">
                    With over a decade of operational dominance in India's energy sector, we deliver mission-critical power for the nation's industrial core.
                  </p>
               </div>

               <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                 {[
                   "ISO-9001 CERTIFIED OPS",
                   "REAL-TIME LOAD BANKING",
                   "4-HOUR RAPID MOBILIZATION",
                   "ALGORITHMIC BILLING",
                   "TELEMETRY TRACKED LOGISTICS",
                   "15+ YEARS FIELD TENURE"
                 ].map((item) => (
                   <div key={item} className="flex gap-5 items-center group">
                     <div className="w-12 h-12 border border-pg-amber/20 flex items-center justify-center group-hover:bg-pg-amber transition-all duration-500 group-hover:rotate-[360deg]">
                       <CheckCircle2 className="text-pg-amber group-hover:text-pg-black transition-colors" size={20} />
                     </div>
                     <span className="text-pg-text font-black uppercase text-[11px] tracking-[0.3em] group-hover:text-pg-amber transition-colors">{item}</span>
                   </div>
                 ))}
               </div>
               
               <div className="p-12 bg-pg-black/60 border border-pg-amber/20 relative overflow-hidden group tactical-border glass-elevated">
                  <div className="absolute right-0 top-0 text-pg-amber/5 -rotate-12 translate-x-1/4 -translate-y-1/4 group-hover:rotate-0 group-hover:scale-110 transition-all duration-1000">
                    <ShieldCheck size={280} />
                  </div>
                  <div className="relative z-10">
                    <div className="text-8xl font-display text-pg-amber mb-4 font-black tracking-tighter glow-text">99.9%</div>
                    <div className="text-[11px] uppercase tracking-[0.5em] font-black text-pg-dim">Guaranteed Operational Uptime SLA</div>
                  </div>
               </div>
            </div>

            <div className="flex-1 relative group">
              <div className="absolute -inset-6 border border-pg-amber/10 -z-10 translate-x-12 translate-y-12 group-hover:translate-x-8 group-hover:translate-y-8 transition-all duration-700" />
              <div className="relative overflow-hidden tactical-border glass shadow-2xl">
                <img 
                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1200" 
                    alt="Precision Engineering" 
                    className="w-full grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pg-black via-transparent to-transparent opacity-60" />
              </div>
              <div className="absolute top-0 right-0 bg-pg-amber p-10 z-20 -translate-y-1/2 translate-x-6 shadow-2xl glow-gold-strong">
                 <Zap className="text-pg-black" size={48} fill="currentColor" />
              </div>
            </div>
         </div>
      </section>

      {/* Case Studies / Strategic Deployments */}
      <section className="section-xl px-6 bg-pg-black relative overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-5 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-24">
            <span className="text-overline">Operational Proof</span>
            <h2 className="text-7xl md:text-[140px] mt-6 font-display font-black tracking-tighter leading-[0.8] uppercase">STRATEGIC <br/><span className="text-stroke">SUCCESS</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {[
              {
                title: "Tier-4 Data Fortress",
                location: "Navi Mumbai, MH",
                impact: "99.999% CONTINUITY",
                desc: "Enterprise-scale redundant power grid synchronization for Bharat's largest digital hub during infrastructure transition.",
                image: "https://images.unsplash.com/photo-1558444479-c8f0279159a8?auto=format&fit=crop&q=80&w=1200"
              },
              {
                title: "Refinery Mission Zero",
                location: "Jamnagar, GJ",
                impact: "6-HOUR DEPLOYMENT",
                desc: "High-velocity mobilization of 5000KVA synchronized power units for mission-critical refinery maintenance windows.",
                image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1200"
              }
            ].map((study, idx) => (
              <motion.div 
                key={study.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 1 }}
                className="group relative overflow-hidden glass-elevated border-white/[0.05] tactical-border"
              >
                <div className="h-[450px] overflow-hidden relative">
                  <img src={study.image} alt={study.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-pg-black via-pg-black/20 to-transparent" />
                  <div className="absolute bottom-10 left-10 right-10">
                    <div className="inline-block bg-pg-amber text-pg-black px-6 py-2.5 font-black text-[11px] uppercase tracking-[0.4em] mb-6 glow-gold-strong shadow-2xl">
                        {study.impact}
                    </div>
                    <div className="text-pg-amber/80 text-[11px] font-black uppercase tracking-[0.5em] mb-4">{study.location}</div>
                    <h3 className="text-4xl md:text-5xl font-display font-black mb-8 uppercase tracking-tighter leading-none">{study.title}</h3>
                    <p className="text-pg-muted text-[13px] leading-relaxed uppercase tracking-[0.1em] opacity-0 group-hover:opacity-100 transition-all duration-500 max-w-md">
                        {study.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Technical Specifications Section */}
      <section className="section-xl px-6 mesh-hero relative overflow-hidden">
        <div className="industrial-grid absolute inset-0 opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative">
          <div className="mb-24 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div>
              <span className="text-overline">Engineering Integrity</span>
              <h2 className="text-7xl md:text-[140px] mt-6 font-display font-black tracking-tighter leading-[0.8] uppercase">CORE <br/><span className="text-stroke">SPECS</span></h2>
            </div>
            <p className="text-pg-muted uppercase tracking-[0.2em] font-medium max-w-sm mb-4">
                Military-grade hardware coupled with real-time telemetry protocols. Built for Bharat's industrial future.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5 shadow-2xl">
            {[
              { label: "ACOUSTIC RATING", value: "72 dBA @ 1M", detail: "STEALTH ENCLOSURE" },
              { label: "GOVERNOR CLASS", value: "A1 DIGITAL", detail: "PHASE SYNCHRONICITY" },
              { label: "ALTERNATOR EFF.", value: "96.5% PEAK", detail: "MAGNETIC INDUCTION" },
              { label: "FUEL INJECTION", value: "COMMON RAIL", detail: "CUMMINS/PERKINS CORE" },
              { label: "LOAD TRANSIENT", value: "< 8 SEC", detail: "ZERO-LATENCY OPS" },
              { label: "VOLTAGE REG.", value: "+/- 0.2%", detail: "SOLID STATE CONTROL" },
              { label: "GRID PROTOCOL", value: "IoT MODBUS", detail: "REMOTE TELEMETRY" },
              { label: "EMISSION COMP.", value: "CPCB IV+", detail: "CARBON NEUTRAL READY" },
            ].map((spec, idx) => (
              <div key={idx} className="glass p-12 group card-hover relative overflow-hidden">
                <div className="absolute -right-5 -bottom-5 text-pg-amber/[0.03] text-8xl font-display font-black group-hover:scale-110 transition-transform">0{idx+1}</div>
                <div className="text-pg-amber/40 text-[10px] font-black uppercase tracking-[0.5em] mb-6">{spec.label}</div>
                <div className="text-4xl font-display font-black text-white mb-3 group-hover:text-pg-amber transition-colors tracking-tighter">{spec.value}</div>
                <div className="text-[11px] text-pg-dim uppercase tracking-widest font-black">{spec.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & Calculator Section */}
      <section className="section-xl px-6 bg-pg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-16">
               <div>
                  <span className="text-overline">Deployment Logistics</span>
                  <h2 className="text-6xl md:text-9xl mt-6 mb-10 font-display font-black tracking-tighter uppercase leading-[0.8]">PRICE <br/><span className="gradient-text glow-text">INTEGRITY</span></h2>
                  <p className="text-pg-muted text-lg uppercase tracking-[0.1em] font-medium leading-relaxed max-w-xl">
                    Transparent industrial-grade quotes with volume-based scaling. No hidden surcharges. Pure power value.
                  </p>
               </div>

               <div className="space-y-8">
                {[
                  { t: "DAILY RAPID", d: "Immediate emergency deployment & short-term event backup.", r: "STANDARD BASE" },
                  { t: "WEEKLY SYNC", d: "15% Rebate for infrastructure projects and construction.", r: "15% DISCOUNT" },
                  { t: "MONTHLY CORE", d: "30% Rebate + Integrated site fueling & on-site technical support.", r: "30% DISCOUNT" }
                ].map((plan, idx) => (
                  <div key={plan.t} className="glass p-8 group hover:border-pg-amber transition-all duration-500 tactical-border relative overflow-hidden">
                    <div className="absolute right-8 top-8 text-pg-amber font-black text-[9px] tracking-[0.4em] opacity-40">{plan.r}</div>
                    <div className="flex gap-8 items-center">
                      <div className="text-pg-amber font-display text-5xl font-black opacity-20 group-hover:opacity-100 transition-opacity">0{idx+1}</div>
                      <div>
                        <h4 className="text-2xl font-display font-black mb-2 uppercase tracking-tight">{plan.t}</h4>
                        <p className="text-[11px] text-pg-muted uppercase tracking-widest max-w-sm leading-relaxed">{plan.d}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <PriceCalculator />
          </div>
        </div>
      </section>

      {/* Quick CTA Banner */}
      <section className="py-40 px-6 bg-pg-amber relative overflow-hidden group">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10 grayscale mix-blend-overlay" />
        <div className="absolute inset-0 bg-pg-amber/90 mix-blend-multiply" />
        
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="w-24 h-24 border-2 border-pg-black/20 flex items-center justify-center mb-12 group-hover:bg-pg-black group-hover:text-pg-amber transition-all duration-700 glow-gold-strong"
          >
            <Phone size={44} />
          </motion.div>
          <h2 className="text-pg-black text-6xl md:text-9xl mb-12 font-display font-black tracking-tighter uppercase leading-[0.8]">
            MISSION <br/><span className="text-white/40">CRITICAL?</span>
          </h2>
          <p className="text-pg-black font-black uppercase tracking-[0.5em] text-xs md:text-sm mb-20 max-w-2xl leading-relaxed">
            OUR STRATEGIC RESPONSE TEAM IS STANDING BY. IMMEDIATE POWER DEPLOYMENT WITHIN 4 HOURS GUARANTEED NATIONWIDE.
          </p>
          <div className="flex flex-wrap justify-center gap-10">
            <a href="tel:+919876543210" className="group/btn relative px-16 py-8 bg-pg-black text-pg-amber font-black uppercase text-sm tracking-[0.4em] transition-all hover:scale-105 active:scale-95 shadow-2xl overflow-hidden">
               <span className="relative z-10">VOICE LINK: +91 98765 43210</span>
               <div className="absolute inset-0 bg-pg-text/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
            </a>
            <Link to="/booking" className="group/btn relative px-16 py-8 bg-white text-pg-black font-black uppercase text-sm tracking-[0.4em] transition-all hover:scale-105 active:scale-95 shadow-2xl overflow-hidden">
              <span className="relative z-10">INITIALIZE DEPLOYMENT</span>
              <div className="absolute inset-0 bg-pg-amber/20 -translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
