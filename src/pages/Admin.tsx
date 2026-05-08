import React, { useState } from "react";
import { Lock, Table, LayoutDashboard, Settings, LogOut, ChevronRight } from "lucide-react";
import { cn } from "@/src/lib/utils";

export function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin123") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid credentials");
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center px-6">
        <div className="max-w-md w-full bg-brand-dark-2 p-10 border border-brand-gold/20">
          <div className="flex justify-center mb-8">
            <div className="bg-brand-gold/10 p-5 border border-brand-gold/30 rounded-full">
              <Lock className="text-brand-gold" size={32} />
            </div>
          </div>
          <h1 className="text-3xl font-display text-center mb-8 italic tracking-widest underline decoration-brand-gold decoration-1 underline-offset-8">Admin Access</h1>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[10px] uppercase font-bold tracking-widest text-brand-text-dim mb-2">Security Key</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-brand-dark-3 border border-brand-white/10 p-4 text-center focus:border-brand-gold outline-none" 
              />
            </div>
            <button className="w-full bg-brand-gold text-brand-black font-bold uppercase py-4 tracking-[0.2em] text-xs hover:bg-brand-gold-light transition-all">
              Initialize Console
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-black flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-brand-white/5 bg-brand-dark hidden lg:flex flex-col pt-32">
        <div className="px-6 space-y-4">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-brand-gold text-brand-black font-bold uppercase text-[10px] tracking-widest">
            <LayoutDashboard size={14} /> Dashboard
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-brand-text-muted hover:text-brand-gold font-bold uppercase text-[10px] tracking-widest">
            <Table size={14} /> Bookings
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-brand-text-muted hover:text-brand-gold font-bold uppercase text-[10px] tracking-widest">
            <Settings size={14} /> Fleet
          </button>
        </div>
        <div className="mt-auto p-6 border-t border-brand-white/5">
          <button onClick={() => setIsLoggedIn(false)} className="w-full flex items-center gap-3 text-brand-red font-bold uppercase text-[10px] tracking-widest">
            <LogOut size={14} /> Log Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 pt-32 p-8 overflow-y-auto">
         <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-end mb-12">
               <div>
                 <h1 className="text-4xl font-display mb-2 italic">Operation <span className="text-brand-gold">Dashboard</span></h1>
                 <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-text-dim">Fleet Telemetry & Logistics Control</p>
               </div>
               <div className="text-brand-text-muted text-[10px] uppercase font-bold">Status: <span className="text-green-500">System Online</span></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
               {[
                 { l: "Total Requests", v: "156", d: "+12% this month" },
                 { l: "Units on Rent", v: "42", d: "84% Utilization" },
                 { l: "Est. Revenue", v: "Rs 4.2M", d: "May 2026 Prediction" }
               ].map(s => (
                 <div key={s.l} className="bg-brand-dark-2 p-8 border border-white/5">
                    <div className="text-[10px] uppercase tracking-widest font-bold text-brand-text-dim mb-2">{s.l}</div>
                    <div className="text-3xl font-display text-brand-gold mb-1">{s.v}</div>
                    <div className="text-[10px] italic text-brand-text-muted">{s.d}</div>
                 </div>
               ))}
            </div>

            <div className="bg-brand-dark-2 border border-white/5">
               <div className="p-6 border-b border-white/5 flex justify-between items-center">
                  <h2 className="text-sm font-bold uppercase tracking-widest">Recent Booking Inquiries</h2>
                  <button className="text-[10px] text-brand-gold uppercase font-bold">View Archive</button>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left text-xs uppercase tracking-wider font-bold">
                   <thead className="bg-brand-dark-3 text-brand-text-dim">
                     <tr>
                       <th className="p-4 px-6 font-bold">ID</th>
                       <th className="p-4 px-6 font-bold">Client</th>
                       <th className="p-4 px-6 font-bold">Service</th>
                       <th className="p-4 px-6 font-bold">Location</th>
                       <th className="p-4 px-6 font-bold">Status</th>
                       <th className="p-4 px-6 font-bold text-right">Action</th>
                     </tr>
                   </thead>
                   <tbody className="text-brand-text-muted">
                     {[
                       { id: "BK-721", client: "Hamza Malik", svc: "100KVA Rental", loc: "Lahore", st: "Pending" },
                       { id: "BK-720", client: "Zainab Ali", svc: "AMC Contract", loc: "Karachi", st: "Confirmed" },
                       { id: "BK-719", client: "Saad Sheikh", svc: "Maintenance", loc: "Islamabad", st: "Completed" },
                       { id: "BK-718", client: "Ahmed Raza", svc: "Emergency Repair", loc: "Faisalabad", st: "Cancelled" }
                     ].map(r => (
                       <tr key={r.id} className="border-b border-white/5 hover:bg-brand-white/5 transition-colors group">
                         <td className="p-4 px-6 text-brand-gold">#{r.id}</td>
                         <td className="p-4 px-6 text-brand-text">{r.client}</td>
                         <td className="p-4 px-6">{r.svc}</td>
                         <td className="p-4 px-6">{r.loc}</td>
                         <td className="p-4 px-6">
                           <span className={cn(
                             "px-2 py-1 text-[8px] rounded-sm",
                             r.st === "Pending" ? "bg-yellow-500/20 text-yellow-500" :
                             r.st === "Confirmed" ? "bg-blue-500/20 text-blue-500" :
                             r.st === "Completed" ? "bg-green-500/20 text-green-500" :
                             "bg-brand-red/20 text-brand-red"
                           )}>
                             {r.st}
                           </span>
                         </td>
                         <td className="p-4 px-6 text-right">
                           <button className="text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity">
                             <ChevronRight size={16} />
                           </button>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>
         </div>
      </main>
    </div>
  );
}
