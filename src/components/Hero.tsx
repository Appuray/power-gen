import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Zap, ArrowRight, ShieldCheck, Activity, Clock } from "lucide-react";

const STATS = [
  { label: "Fleet Power", val: "15.5 MW", icon: Zap },
  { label: "Deployment", val: "4.0 HRS", icon: Clock },
  { label: "Service Hubs", val: "12 MIDC", icon: Activity },
  { label: "Uptime SLA", val: "99.9%", icon: ShieldCheck },
];

const WORD_VARIANTS = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 + i * 0.12,
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

export function Hero() {
  return (
    <section
      className="relative min-h-screen bg-pg-black flex flex-col items-center justify-center pt-24 pb-0 overflow-hidden"
      aria-label="Hero section"
    >
      {/* ── Background Mesh ── */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-[-10%] w-[600px] h-[500px] rounded-full bg-pg-amber opacity-[0.04] blur-[120px] animate-mesh-shift" />
        <div className="absolute bottom-1/4 right-[-5%] w-[500px] h-[400px] rounded-full bg-indigo-600 opacity-[0.03] blur-[100px] animate-mesh-shift" style={{ animationDelay: "3s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-pg-amber opacity-[0.02] blur-[150px]" />

        {/* Cinematic bg image */}
        <motion.div
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.18 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000"
            alt=""
            className="w-full h-full object-cover"
            loading="eager"
          />
        </motion.div>

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-pg-black via-pg-black/85 to-pg-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-pg-black via-transparent to-pg-black/50" />

        {/* Grid */}
        <div className="industrial-grid absolute inset-0 opacity-[0.04]" />

        {/* Scan line */}
        <div className="scan-line opacity-15" />
      </div>

      {/* ── Main Content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-20 min-h-[calc(100vh-6rem)]">

        {/* Left: Typography */}
        <div className="text-left order-1 flex flex-col justify-center pt-8 lg:pt-0">

          {/* Overline badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="glass-amber px-3 py-1.5 flex items-center gap-2">
              <span className="status-dot" />
              <ShieldCheck size={13} className="text-pg-amber" aria-hidden="true" />
              <span className="text-[9px] font-black uppercase tracking-[0.4em] text-pg-amber">Industrial Command Protocol</span>
            </div>
          </motion.div>

          {/* H1 with word-by-word animation */}
          <h1
            className="text-[11vw] sm:text-[10vw] lg:text-[80px] xl:text-[100px] leading-[0.85] font-display font-black mb-8 tracking-tighter uppercase"
            aria-label="Reliable Power. Unstoppable Results."
          >
            {[
              { word: "RELIABLE", className: "text-pg-text block" },
              { word: "POWER.", className: "text-pg-text block" },
              { word: "UNSTOPPABLE", className: "text-stroke block" },
              { word: "RESULTS.", className: "text-pg-amber glow-text block" },
            ].map(({ word, className }, i) => (
              <motion.span
                key={word}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={WORD_VARIANTS}
                className={className}
                aria-hidden="true"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="text-pg-muted text-sm sm:text-base leading-relaxed border-l-2 border-pg-amber pl-5 max-w-lg mb-8"
          >
            PowerGen Pro delivers world-class diesel generator rentals engineered for Bharat's most demanding industrial environments. 24/7 support. 99.9% uptime guaranteed.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <Link
              to="/fleet"
              id="hero-primary-cta"
              className="btn-primary glow-gold text-[11px] px-10 py-5 flex items-center gap-3"
            >
              Browse Rental Fleet <Zap size={15} fill="currentColor" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              id="hero-secondary-cta"
              className="btn-outline text-[11px] px-8 py-5 flex items-center gap-3 group"
            >
              Get Quick Quote <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* Right: Glass HUD Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="order-2 flex justify-center relative mt-4 lg:mt-0 hidden lg:flex"
          aria-hidden="true"
        >
          <div className="relative w-full max-w-lg group">
            {/* Main image */}
            <div className="relative aspect-[4/3] overflow-hidden glass border-pg-border-gold">
              <img
                src="https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=800"
                alt="Tier 4 Silent Generator Unit"
                className="w-full h-full object-cover brightness-75 group-hover:brightness-95 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pg-black/90 via-pg-black/20 to-transparent" />

              {/* Status overlay */}
              <div className="absolute top-4 left-4 glass px-3 py-2 flex items-center gap-2">
                <span className="status-dot" />
                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-pg-text">LIVE: KG-1250V SILENT</span>
              </div>

              {/* Bottom label */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="glass px-4 py-3 flex items-center justify-between">
                  <div>
                    <div className="text-[8px] text-pg-muted uppercase tracking-widest font-bold mb-1">Current Status</div>
                    <div className="text-sm font-display text-pg-amber tracking-wide">Ready for Deployment</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[8px] text-pg-muted uppercase tracking-widest font-bold mb-1">Fleet Size</div>
                    <div className="text-sm font-display text-pg-text">50+ Units</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating metric cards */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="absolute -top-5 -right-5 glass-amber px-4 py-3 hidden lg:block"
            >
              <div className="text-[8px] text-pg-muted uppercase tracking-widest font-bold mb-1">Response SLA</div>
              <div className="text-2xl font-display text-pg-amber glow-text">4 HRS</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-5 -left-5 glass-amber px-4 py-3 hidden lg:block"
            >
              <div className="text-[8px] text-pg-muted uppercase tracking-widest font-bold mb-1">Uptime SLA</div>
              <div className="text-2xl font-display text-pg-amber glow-text">99.9%</div>
            </motion.div>

            {/* Corner accents */}
            <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-pg-amber opacity-60" />
            <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-pg-amber opacity-60" />
          </div>
        </motion.div>
      </div>

      {/* ── Stats Bar ── */}
      <div className="relative z-10 w-full border-t border-white/5 mt-auto" aria-label="Key statistics">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.1, duration: 0.5 }}
              className="flex items-center gap-4 group"
            >
              <div className="w-10 h-10 border border-pg-border-gold flex items-center justify-center shrink-0 group-hover:bg-pg-amber transition-all duration-300 group-hover:glow-gold">
                <stat.icon
                  size={16}
                  className="text-pg-amber group-hover:text-pg-black transition-colors"
                  aria-hidden="true"
                />
              </div>
              <div>
                <div className="text-xl font-display text-pg-amber leading-none mb-1">{stat.val}</div>
                <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-pg-dim">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
