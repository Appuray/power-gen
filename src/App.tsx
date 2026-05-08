import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";
import { ScrollToTop } from "@/src/components/ScrollToTop";
import { WhatsAppButton } from "@/src/components/WhatsAppButton";
import { CustomCursor } from "@/src/components/CustomCursor";
import { Preloader } from "@/src/components/Preloader";
import { Home } from "@/src/pages/Home";
import { Services } from "@/src/pages/Services";
import { Fleet } from "@/src/pages/Fleet";
import { Booking } from "@/src/pages/Booking";
import { About } from "@/src/pages/About";
import { Contact } from "@/src/pages/Contact";
import { Admin } from "@/src/pages/Admin";
import NotFound from "@/src/pages/NotFound";
import { motion, useScroll, useSpring } from "motion/react";

function Layout({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="flex flex-col min-h-screen">
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-brand-gold z-[1000] origin-left"
        style={{ scaleX }}
      />
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Preloader />
      <CustomCursor />
      <WhatsAppButton />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
