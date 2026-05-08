import React from "react";
import { MessageSquare } from "lucide-react";
import { motion } from "motion/react";

export function WhatsAppButton() {
  const phoneNumber = "+919876543210";
  const message = "Hello PowerGen Pro, I need an urgent tactical power deployment inquiry.";
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-[100] w-14 h-14 bg-[#25D366] text-white flex items-center justify-center rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] glow-whatsapp"
    >
      <MessageSquare fill="currentColor" size={24} />
      <div className="absolute inset-0 rounded-full animate-ping bg-[#25D366] opacity-20" />
    </motion.a>
  );
}
