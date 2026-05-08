import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Mail, MapPin, MessageSquare, Clock, Send, CheckCircle2, ArrowRight } from "lucide-react";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 2000);
  };

  return (
    <div className="pt-40 pb-40 px-4 sm:px-6 bg-pg-black min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-fixed opacity-[0.05] grayscale" />
        <div className="industrial-grid absolute inset-0 opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-pg-black via-transparent to-pg-black" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-32"
        >
          <span className="text-overline mb-6 block">Communication Matrix</span>
          <h1 className="text-7xl md:text-[140px] font-display font-black tracking-tighter mb-10 mt-4 leading-[0.8] uppercase text-pg-text">
            TACTICAL <br/>
            <span className="text-stroke">LINK</span>
          </h1>
          <div className="flex items-center gap-6">
             <div className="w-16 h-px bg-pg-amber" />
             <p className="text-pg-muted uppercase tracking-[0.4em] text-[10px] font-black">H24 MISSION CRITICAL RESPONSE CENTER — SECURE CHANNEL</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-elevated p-12 md:p-20 relative overflow-hidden group tactical-border card-hover border-white/[0.05]"
          >
            <div className="absolute inset-0 industrial-grid opacity-5 pointer-events-none" />
            <h2 className="text-4xl md:text-5xl font-display font-black mb-16 tracking-tighter uppercase leading-none">TRANSMIT <br/><span className="text-pg-amber glow-text">INQUIRY</span></h2>
            
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <div className="w-24 h-24 bg-pg-amber rounded-full flex items-center justify-center glow-gold-strong mb-10">
                    <CheckCircle2 className="text-pg-black" size={48} strokeWidth={3} />
                  </div>
                  <h3 className="text-4xl font-display font-black text-white mb-6 uppercase tracking-tight">TRANSMISSION SECURED</h3>
                  <p className="text-pg-dim text-[11px] uppercase tracking-[0.4em] font-black leading-relaxed max-w-sm">
                    Operational data received. Command Center will establish contact frequency within 120 minutes.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-16 text-[10px] font-black uppercase tracking-[0.5em] text-pg-amber hover:glow-text transition-all"
                  >
                    RESET TERMINAL PROTOCOL
                  </button>
                </motion.div>
              ) : (
                <form 
                  onSubmit={handleSubmit}
                  className="space-y-10 relative z-10"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label className="block text-[10px] uppercase font-black tracking-[0.4em] text-pg-dim">Personnel Identity</label>
                      <input required className="w-full bg-pg-black border border-white/10 p-6 text-white focus:border-pg-amber outline-none transition-all uppercase font-black tracking-widest text-sm" placeholder="FULL NAME" />
                    </div>
                    <div className="space-y-4">
                      <label className="block text-[10px] uppercase font-black tracking-[0.4em] text-pg-dim">Comm frequency</label>
                      <input required className="w-full bg-pg-black border border-white/10 p-6 text-white focus:border-pg-amber outline-none transition-all uppercase font-black tracking-widest text-sm" placeholder="+91 XXX XXX XXXX" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="block text-[10px] uppercase font-black tracking-[0.4em] text-pg-dim">Digital link (Email)</label>
                    <input required type="email" className="w-full bg-pg-black border border-white/10 p-6 text-white focus:border-pg-amber outline-none transition-all uppercase font-black tracking-widest text-sm" placeholder="EMAIL@DOMAIN.COM" />
                  </div>
                  <div className="space-y-4">
                    <label className="block text-[10px] uppercase font-black tracking-[0.4em] text-pg-dim">Payload (Message)</label>
                    <textarea required rows={5} className="w-full bg-pg-black border border-white/10 p-6 text-white focus:border-pg-amber outline-none transition-all uppercase font-black tracking-widest text-sm resize-none" placeholder="SPECIFY MISSION REQUIREMENTS..." />
                  </div>
                  <button 
                    disabled={isSubmitting}
                    className="btn-primary w-full py-8 text-sm group"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-4">
                      {isSubmitting ? "ENCRYPTING DATA..." : "INITIATE TRANSMISSION"} <Send size={20} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                    </span>
                  </button>
                </form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Info Side */}
          <div className="flex flex-col gap-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/5 shadow-2xl">
               {[
                 { icon: Phone, label: "Response Line", val: "+91 98765 43210", color: "text-pg-amber" },
                 { icon: MessageSquare, label: "Tactical SMS", val: "+91 98765 43210", color: "text-white" },
                 { icon: Mail, label: "Data Transfer", val: "ops@powergen.in", color: "text-pg-amber" },
                 { icon: Clock, label: "Ops Window", val: "H24 / D365", color: "text-white" }
               ].map((item, idx) => (
                  <motion.div 
                    key={item.label}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass p-12 flex flex-col justify-center items-center text-center group card-hover relative overflow-hidden"
                  >
                     <div className="absolute -right-2 -bottom-2 text-pg-amber/[0.03] text-6xl font-display font-black">0{idx+1}</div>
                     <div className="w-16 h-16 border border-white/10 flex items-center justify-center mb-10 group-hover:bg-pg-amber transition-all duration-700">
                        <item.icon className="text-pg-amber group-hover:text-pg-black transition-colors duration-500" size={28} />
                     </div>
                     <div className="text-[10px] uppercase font-black text-pg-dim tracking-[0.5em] mb-4 group-hover:text-pg-amber transition-colors">{item.label}</div>
                     <div className="text-white font-black text-xs uppercase tracking-widest opacity-70 group-hover:opacity-100 transition-opacity">{item.val}</div>
                  </motion.div>
               ))}
            </div>

            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: 0.4 }}
               className="glass-elevated p-12 md:p-20 flex-1 relative overflow-hidden group tactical-border card-hover border-white/[0.05]"
             >
               <div className="absolute inset-0 industrial-grid opacity-5 pointer-events-none" />
               <div className="relative z-10 flex flex-col h-full">
                 <div className="flex items-center gap-6 mb-16">
                    <div className="w-16 h-16 border border-pg-amber/20 flex items-center justify-center group-hover:bg-pg-amber transition-all duration-700 glow-gold">
                        <MapPin className="text-pg-amber group-hover:text-pg-black transition-colors duration-500" size={32} />
                    </div>
                    <div>
                        <div className="text-pg-amber text-[10px] font-black tracking-[0.5em] uppercase mb-2">Sector Location</div>
                        <div className="text-white font-display text-2xl font-black uppercase tracking-tighter">Command Logistics Hub</div>
                    </div>
                 </div>
                 
                 <div className="text-4xl md:text-5xl font-display font-black text-pg-text mb-16 tracking-tighter leading-[0.9] uppercase text-left">
                    Plot 45, MIDC Sector<br/>
                    <span className="gradient-text glow-text">Mumbai, Bharat</span>
                 </div>

                 <div className="mt-auto group/map relative w-full h-80 bg-pg-black border border-white/10 overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center opacity-20 group-hover:scale-110 transition-transform duration-[2000ms]" />
                    <div className="absolute inset-0 bg-pg-amber/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-6 z-20">
                      <div className="w-6 h-6 rounded-full bg-pg-amber animate-ping glow-gold-strong shadow-2xl" />
                      <div className="px-6 py-2 bg-pg-black/80 backdrop-blur-md border border-pg-amber text-pg-amber text-[10px] font-black uppercase tracking-[0.5em] shadow-2xl">
                        ACTIVE SAT-LINK
                      </div>
                    </div>
                    {/* HUD lines on map */}
                    <div className="absolute top-0 bottom-0 left-1/4 w-px bg-pg-amber/10" />
                    <div className="absolute top-0 bottom-0 right-1/4 w-px bg-pg-amber/10" />
                    <div className="absolute left-0 right-0 top-1/4 h-px bg-pg-amber/10" />
                    <div className="absolute left-0 right-0 bottom-1/4 h-px bg-pg-amber/10" />
                 </div>
               </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
