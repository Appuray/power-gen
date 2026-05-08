import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, ChevronLeft, Check, Calendar, HardHat, FileCheck, ArrowRight } from "lucide-react";
import { cn } from "@/src/lib/utils";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const bookingSchema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters"),
  phone: z.string().regex(/^\+?91\d{10}$/, "Invalid Indian phone format (+91XXXXXXXXXX)"),
  email: z.string().email("Invalid email address"),
  city: z.string().min(2, "City is required"),
  serviceType: z.string(),
  generatorKva: z.string(),
  startDate: z.date(),
  endDate: z.date(),
  siteAddress: z.string().min(10, "Please provide detailed site address"),
  specialRequirements: z.string().optional(),
});

type BookingForm = z.infer<typeof bookingSchema>;

export function Booking() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      serviceType: "Rental",
      generatorKva: "100KVA",
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    }
  });

  const onSubmit = async (data: BookingForm) => {
    setIsSubmitting(true);
    // Mock API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSuccess(true);
    setIsSubmitting(false);
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const steps = [
    { title: "SERVICE", icon: <Calendar size={18} /> },
    { title: "HARDWARE", icon: <HardHat size={18} /> },
    { title: "INTEL", icon: <FileCheck size={18} /> },
    { title: "DEPLOY", icon: <Check size={18} /> },
  ];

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-pg-black pt-40 px-6 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-10" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full glass-elevated p-16 text-center border-pg-border-gold relative z-10"
        >
          <div className="w-24 h-24 bg-pg-amber rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl glow-gold-strong">
            <Check size={48} className="text-pg-black" strokeWidth={3} />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-black mb-6 tracking-tighter text-pg-amber uppercase">PIPELINE INITIALIZED</h1>
          <p className="text-pg-dim mb-12 leading-relaxed font-black uppercase tracking-[0.3em] text-[10px]">
            Operational payload received. Our strategic command team will coordinate technical survey and tactical deployment within 120 minutes.
          </p>
          <button 
            onClick={() => window.location.href = "/"}
            className="btn-primary w-full py-6"
          >
            Return to Command Center
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-pg-black pt-40 pb-40 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-fixed opacity-[0.05] grayscale" />
        <div className="industrial-grid absolute inset-0 opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-pg-black via-transparent to-pg-black" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="mb-32 relative z-10">
          <span className="text-overline mb-6 block">Strategic Deployment Hub</span>
          <h1 className="text-7xl md:text-[140px] font-display font-black tracking-tighter mb-10 mt-4 leading-[0.8] uppercase text-pg-text">
            RENTAL <br/>
            <span className="text-stroke">LOGISTICS</span>
          </h1>
          <div className="flex items-center gap-6">
             <div className="w-16 h-px bg-pg-amber" />
             <p className="text-pg-muted uppercase tracking-[0.4em] text-[10px] font-black">INDUSTRIAL LOGISTICS PORTAL V5.0 SECURE ACCESS</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex justify-between mb-32 relative z-10 max-w-4xl mx-auto px-10">
          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/5 -translate-y-1/2 -z-10" />
          {steps.map((s, idx) => (
            <div key={s.title} className="flex flex-col items-center gap-6">
              <div className={cn(
                "w-16 h-16 flex items-center justify-center transition-all duration-700 border tactical-border",
                step > idx + 1 ? "bg-pg-amber border-pg-amber text-pg-black glow-gold-strong" : 
                step === idx + 1 ? "bg-pg-black border-pg-amber text-pg-amber scale-110 glow-gold" : 
                "bg-pg-black text-pg-dim border-white/10"
              )}>
                {step > idx + 1 ? <Check size={24} strokeWidth={4} /> : s.icon}
              </div>
              <span className={cn(
                "text-[10px] font-black tracking-[0.4em] transition-all duration-500",
                step >= idx + 1 ? "text-pg-amber glow-text-subtle" : "text-pg-dim"
              )}>{s.title}</span>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="glass-elevated !p-0 relative overflow-hidden group tactical-border border-white/[0.05]">
           <div className="absolute inset-0 industrial-grid opacity-5 pointer-events-none" />
           <div className="p-8 md:p-20 relative z-10">
             <AnimatePresence mode="wait">
             {step === 1 && (
               <motion.div
                 key="step1"
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 className="space-y-12"
               >
                 <div>
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-1.5 h-1.5 bg-pg-amber rounded-full glow-gold" />
                        <label className="text-pg-dim text-[10px] uppercase font-black tracking-[0.5em]">PROTOCOL SELECTION</label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {["Rental", "Maintenance", "Emergency Repair", "AMC Contract", "Installation"].map((type) => (
                        <label 
                          key={type}
                          className={cn(
                            "flex items-center gap-6 p-6 border cursor-pointer transition-all duration-500",
                            watch("serviceType") === type ? "bg-pg-amber/10 border-pg-amber glow-gold" : "bg-white/[0.02] border-white/5 hover:border-white/20"
                          )}
                        >
                          <input {...register("serviceType")} type="radio" value={type} className="hidden" />
                          <div className={cn("w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-500", 
                            watch("serviceType") === type ? "border-pg-amber" : "border-pg-dim")}>
                            {watch("serviceType") === type && <div className="w-3 h-3 bg-pg-amber rounded-full glow-gold" />}
                          </div>
                          <span className="text-sm font-black uppercase tracking-[0.2em]">{type}</span>
                        </label>
                      ))}
                    </div>
                 </div>
                  <div className="flex justify-end pt-8">
                    <button type="button" onClick={nextStep} className="btn-primary px-16 group">
                      <span className="flex items-center gap-4">Next Phase <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" /></span>
                    </button>
                  </div>
               </motion.div>
             )}

             {step === 2 && (
               <motion.div
                 key="step2"
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 className="space-y-12"
               >
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                   <div className="space-y-4">
                     <label className="block text-pg-dim text-[10px] uppercase font-black tracking-[0.4em]">CAPACITY THRESHOLD</label>
                     <select {...register("generatorKva")} className="w-full bg-pg-black border border-white/10 p-6 font-black text-sm tracking-[0.2em] text-pg-amber focus:border-pg-amber outline-none appearance-none cursor-pointer">
                        {["10KVA", "25KVA", "50KVA", "100KVA", "200KVA", "500KVA", "1250KVA"].map(v => (
                          <option key={v} value={v} className="bg-pg-black">{v}</option>
                        ))}
                     </select>
                   </div>
                   
                   <div className="space-y-4">
                     <label className="block text-pg-dim text-[10px] uppercase font-black tracking-[0.4em]">OPERATIONAL HUB (CITY)</label>
                     <input {...register("city")} placeholder="E.G. MUMBAI" className="w-full bg-pg-black border border-white/10 p-6 font-black text-sm tracking-[0.2em] focus:border-pg-amber outline-none uppercase placeholder:text-white/10" />
                     {errors.city && <p className="text-red-500 text-[10px] mt-2 font-black uppercase tracking-widest">{errors.city.message}</p>}
                   </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-4">
                      <label className="block text-pg-dim text-[10px] uppercase font-black tracking-[0.4em]">DEPLOYMENT START</label>
                      <DatePicker
                        selected={watch("startDate")}
                        onChange={(date) => setValue("startDate", date as Date)}
                        className="w-full bg-pg-black border border-white/10 p-6 font-black text-sm tracking-[0.2em] focus:border-pg-amber outline-none text-pg-amber"
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="block text-pg-dim text-[10px] uppercase font-black tracking-[0.4em]">DEPLOYMENT TERMINATION</label>
                      <DatePicker
                        selected={watch("endDate")}
                        onChange={(date) => setValue("endDate", date as Date)}
                        className="w-full bg-pg-black border border-white/10 p-6 font-black text-sm tracking-[0.2em] focus:border-pg-amber outline-none text-pg-amber"
                      />
                    </div>
                 </div>

                  <div className="flex justify-between pt-12">
                    <button type="button" onClick={prevStep} className="px-10 py-6 border border-white/10 text-pg-dim font-black uppercase text-[10px] tracking-[0.4em] hover:text-white hover:border-white/30 transition-all">
                      REVISE PROTOCOL
                    </button>
                    <button type="button" onClick={nextStep} className="btn-primary px-16 group">
                      <span className="flex items-center gap-4">CONFIRM SPECS <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" /></span>
                    </button>
                  </div>
               </motion.div>
             )}

             {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-12"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-4">
                      <label className="block text-pg-dim text-[10px] uppercase font-black tracking-[0.4em]">COMMANDER FULL NAME</label>
                      <input {...register("fullName")} className="w-full bg-pg-black border border-white/10 p-6 font-black text-sm tracking-[0.2em] focus:border-pg-amber outline-none uppercase" />
                      {errors.fullName && <p className="text-red-500 text-[10px] mt-2 font-black uppercase tracking-widest">{errors.fullName.message}</p>}
                    </div>
                    <div className="space-y-4">
                      <label className="block text-pg-dim text-[10px] uppercase font-black tracking-[0.4em]">COMMUNICATION LINK (PHONE)</label>
                      <input {...register("phone")} className="w-full bg-pg-black border border-white/10 p-6 font-black text-sm tracking-[0.2em] focus:border-pg-amber outline-none" placeholder="+91 00000 00000" />
                      {errors.phone && <p className="text-red-500 text-[10px] mt-2 font-black uppercase tracking-widest">{errors.phone.message}</p>}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="block text-pg-dim text-[10px] uppercase font-black tracking-[0.4em]">DIGITAL LINK (EMAIL)</label>
                    <input {...register("email")} className="w-full bg-pg-black border border-white/10 p-6 font-black text-sm tracking-[0.2em] focus:border-pg-amber outline-none" />
                    {errors.email && <p className="text-red-500 text-[10px] mt-2 font-black uppercase tracking-widest">{errors.email.message}</p>}
                  </div>
                  <div className="space-y-4">
                    <label className="block text-pg-dim text-[10px] uppercase font-black tracking-[0.4em]">SITE COORDINATES (ADDRESS)</label>
                    <textarea {...register("siteAddress")} rows={4} className="w-full bg-pg-black border border-white/10 p-6 font-black text-sm tracking-[0.2em] focus:border-pg-amber outline-none uppercase resize-none" />
                    {errors.siteAddress && <p className="text-red-500 text-[10px] mt-2 font-black uppercase tracking-widest">{errors.siteAddress.message}</p>}
                  </div>

                  <div className="flex justify-between pt-12">
                    <button type="button" onClick={prevStep} className="px-10 py-6 border border-white/10 text-pg-dim font-black uppercase text-[10px] tracking-[0.4em] hover:text-white hover:border-white/30 transition-all">
                       BACK
                    </button>
                    <button type="button" onClick={nextStep} className="btn-primary px-16 group">
                      <span className="flex items-center gap-4">FINAL REVIEW <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" /></span>
                    </button>
                  </div>
                </motion.div>
             )}

             {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-12"
                >
                  <div className="bg-pg-black p-12 border-l-4 border-pg-amber glass-elevated relative overflow-hidden">
                    <div className="absolute inset-0 industrial-grid opacity-5 pointer-events-none" />
                    <h3 className="text-pg-amber uppercase tracking-[0.5em] font-black text-[10px] mb-10">MANIFEST SUMMARY</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-16">
                      <div className="space-y-2">
                        <div className="text-pg-dim uppercase tracking-[0.4em] text-[9px] font-black">Authorized Party</div>
                        <div className="font-black text-lg tracking-tight uppercase">{watch("fullName")}</div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="text-pg-dim uppercase tracking-[0.4em] text-[9px] font-black">Strategic Asset</div>
                        <div className="font-black text-lg tracking-tight text-pg-amber uppercase">{watch("serviceType")} - {watch("generatorKva")}</div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="text-pg-dim uppercase tracking-[0.4em] text-[9px] font-black">Operational Sector</div>
                        <div className="font-black text-lg tracking-tight uppercase">{watch("city")}</div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="text-pg-dim uppercase tracking-[0.4em] text-[9px] font-black">Window</div>
                        <div className="font-black text-lg tracking-tight uppercase">{watch("startDate").toLocaleDateString()} — {watch("endDate").toLocaleDateString()}</div>
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] text-pg-dim uppercase tracking-[0.2em] font-bold leading-relaxed border-l border-white/10 pl-6">
                    By initializing this deployment, you authorize a tactical site survey and acknowledge all industrial service protocols.
                  </p>

                  <div className="flex justify-between pt-12">
                    <button type="button" onClick={prevStep} className="px-10 py-6 border border-white/10 text-pg-dim font-black uppercase text-[10px] tracking-[0.4em] hover:text-white hover:border-white/30 transition-all">
                      REVISE MANIFEST
                    </button>
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="btn-primary px-20 py-8 text-sm group"
                    >
                      <span className="flex items-center gap-4">
                        {isSubmitting ? "INITIALIZING..." : "INITIALIZE DEPLOYMENT"} <Check size={20} strokeWidth={3} className="group-hover:scale-125 transition-transform" />
                      </span>
                    </button>
                  </div>
                </motion.div>
             )}
           </AnimatePresence>
           </div>
        </form>
      </div>
    </div>
  );
}
