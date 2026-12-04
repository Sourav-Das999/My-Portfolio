import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import "./style.css";
import Header from "./components/Header.jsx";
import HeroSection from "./components/HeroSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import SkillsSection from "./components/SkillsSection.jsx";
import DeferredSections from "./components/DeferredSections.jsx";
import FooterSection from "./components/FooterSection.jsx";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-[#020817] font-sans text-slate-100 antialiased transition-colors duration-300 selection:bg-[#008cff] selection:text-white">
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#008cff] to-[#7dd3fc]"
      />

      <Header />

      <main id="home">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <DeferredSections />
      </main>

      <FooterSection />
    </div>
  );
}