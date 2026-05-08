import React from "react";
import { Link } from "react-router-dom";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-black flex flex-col items-center justify-center px-6 text-center">
      <div className="mb-8 text-brand-gold opacity-30">
        <AlertCircle size={120} strokeWidth={1} />
      </div>
      <h1 className="text-8xl md:text-[12rem] font-display mb-4 italic opacity-10">404</h1>
      <h2 className="text-3xl font-display mb-6 tracking-widest uppercase italic">Power Line Disconnected</h2>
      <p className="text-brand-text-muted mb-12 max-w-md uppercase tracking-wider text-[10px] font-bold leading-loose">
        The resource you are looking for has been moved or de-energized. Please return to the main console.
      </p>
      <Link 
        to="/" 
        className="bg-brand-gold text-brand-black px-12 py-5 rounded-brand font-bold uppercase text-xs tracking-widest hover:scale-105 transition-transform"
      >
        Restore Connection
      </Link>
    </div>
  );
}
