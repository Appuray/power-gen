import React from "react";
import { Link } from "react-router-dom";
import { Zap, Phone, Mail, MapPin, Linkedin, Instagram, Twitter } from "lucide-react";

const SOCIAL_LINKS = [
  { name: "LinkedIn", href: "#", Icon: Linkedin },
  { name: "Instagram", href: "#", Icon: Instagram },
  { name: "Twitter", href: "#", Icon: Twitter },
];

const FOOTER_LINKS = {
  services: [
    { label: "Silent DG Rental", href: "/services" },
    { label: "Fleet Maintenance", href: "/services" },
    { label: "Emergency Repair", href: "/services" },
    { label: "AMC Command", href: "/services" },
    { label: "Site Engineering", href: "/services" },
  ],
  company: [
    { label: "About PowerGen", href: "/about" },
    { label: "Our Fleet", href: "/fleet" },
    { label: "Pricing Plans", href: "/#pricing" },
    { label: "Book Now", href: "/booking" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-pg-black border-t border-white/5 overflow-hidden" role="contentinfo">
      {/* Top ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-pg-amber/30 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-8 bg-pg-amber/5 blur-2xl" />

      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-8 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 group" aria-label="PowerGen Pro">
              <div className="w-10 h-10 border border-pg-amber flex items-center justify-center transition-all duration-300 group-hover:bg-pg-amber group-hover:glow-gold">
                <Zap className="text-pg-amber group-hover:text-pg-black transition-colors" size={20} fill="currentColor" aria-hidden="true" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-xl tracking-tighter uppercase text-pg-text">
                  Power<span className="text-pg-amber">Gen</span>
                </span>
                <span className="text-[9px] tracking-[0.5em] text-pg-dim font-bold uppercase mt-0.5">PRO</span>
              </div>
            </Link>

            <p className="text-pg-muted text-xs leading-relaxed max-w-xs">
              India's premium energy infrastructure command. Engineering absolute power reliability for mission-critical industrial clusters nationwide.
            </p>

            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={`Follow on ${name}`}
                  className="w-9 h-9 border border-white/8 flex items-center justify-center text-pg-muted hover:text-pg-amber hover:border-pg-amber/40 transition-all duration-200"
                >
                  <Icon size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="space-y-8">
            <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-pg-amber">Services</h3>
            <ul className="space-y-4" role="list">
              {FOOTER_LINKS.services.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="text-[11px] font-medium uppercase tracking-[0.2em] text-pg-muted hover:text-pg-amber transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-3 h-px bg-pg-dim group-hover:bg-pg-amber group-hover:w-5 transition-all duration-200" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-8">
            <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-pg-amber">Company</h3>
            <ul className="space-y-4" role="list">
              {FOOTER_LINKS.company.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="text-[11px] font-medium uppercase tracking-[0.2em] text-pg-muted hover:text-pg-amber transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-3 h-px bg-pg-dim group-hover:bg-pg-amber group-hover:w-5 transition-all duration-200" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-8">
            <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-pg-amber">Operations Desk</h3>
            <ul className="space-y-6" role="list">
              <li>
                <a
                  href="tel:+919876543210"
                  className="flex items-start gap-3 group"
                  aria-label="Call us at +91 98765 43210"
                >
                  <Phone className="text-pg-amber shrink-0 mt-0.5" size={14} aria-hidden="true" />
                  <span className="text-[11px] font-medium text-pg-muted group-hover:text-pg-amber transition-colors tracking-wider">+91 98765 43210</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:ops@powergen.in"
                  className="flex items-start gap-3 group"
                  aria-label="Email ops@powergen.in"
                >
                  <Mail className="text-pg-amber shrink-0 mt-0.5" size={14} aria-hidden="true" />
                  <span className="text-[11px] font-medium text-pg-muted group-hover:text-pg-amber transition-colors tracking-wider">ops@powergen.in</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-pg-amber shrink-0 mt-0.5" size={14} aria-hidden="true" />
                <address className="text-[11px] font-medium text-pg-muted not-italic tracking-wider leading-relaxed">
                  45 MIDC Industrial Corridor,<br />Navi Mumbai 400703, India
                </address>
              </li>
            </ul>

            {/* Availability badge */}
            <div className="flex items-center gap-2 glass-amber px-4 py-3 w-fit">
              <span className="status-dot" />
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-pg-amber">24/7 Operations Active</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-medium text-pg-dim uppercase tracking-[0.3em]">
            © {year} PowerGen Pro Infrastructure Group. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="#" className="text-[10px] font-medium text-pg-dim hover:text-pg-amber transition-colors uppercase tracking-[0.3em]">Privacy</Link>
            <span className="w-px h-3 bg-pg-dim" />
            <Link to="#" className="text-[10px] font-medium text-pg-dim hover:text-pg-amber transition-colors uppercase tracking-[0.3em]">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
