import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Zap, Phone, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Fleet", href: "/fleet" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-4 sm:px-6",
          isScrolled
            ? "py-2.5 bg-pg-black/90 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
            : "py-4 bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0" aria-label="PowerGen Pro home">
            <div className="relative w-9 h-9 border border-pg-amber flex items-center justify-center transition-all duration-300 group-hover:bg-pg-amber">
              <Zap className="text-pg-amber group-hover:text-pg-black transition-colors duration-300" size={18} fill="currentColor" aria-hidden="true" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full border border-pg-black" />
            </div>
            <span className="font-display text-lg tracking-tight uppercase text-pg-text leading-none">
              Power<span className="text-pg-amber">Gen</span> <span className="text-pg-muted text-[10px] tracking-[0.3em]">PRO</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8" role="navigation">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    "text-xs font-bold uppercase tracking-[0.15em] transition-colors duration-200 relative py-1 group",
                    isActive ? "text-pg-amber" : "text-pg-muted hover:text-pg-text"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.name}
                  <span className={cn(
                    "absolute -bottom-0.5 left-0 h-[1.5px] bg-pg-amber transition-all duration-300",
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  )} />
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="tel:+919876543210"
              className="hidden xl:flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-pg-dim hover:text-pg-amber transition-colors"
            >
              <Phone size={12} aria-hidden="true" />
              +91 98765 43210
            </a>
            <Link
              to="/booking"
              className="px-6 py-2.5 bg-pg-amber text-pg-black font-bold uppercase text-[11px] tracking-[0.15em] hover:shadow-[0_0_24px_rgba(245,166,35,0.3)] transition-all duration-300 active:scale-95"
            >
              Deploy Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden w-10 h-10 flex items-center justify-center text-pg-text hover:text-pg-amber transition-colors relative z-[110]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[99] bg-pg-black/95 backdrop-blur-lg flex flex-col items-center justify-center lg:hidden"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex flex-col items-center gap-6">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.25 }}
                >
                  <Link
                    to={link.href}
                    className={cn(
                      "text-2xl font-display tracking-tight transition-colors",
                      location.pathname === link.href ? "text-pg-amber" : "text-pg-text hover:text-pg-amber"
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-10"
            >
              <Link
                to="/booking"
                className="px-10 py-4 bg-pg-amber text-pg-black font-bold uppercase text-sm tracking-[0.15em]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Deploy Now
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
