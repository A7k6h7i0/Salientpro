"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, Star, ShieldCheck, RefreshCw, Layers } from "lucide-react";

const heroWords = ["Creative", "Powerful", "Stunning", "Modern", "Premium"];

const badges = [
  { icon: Star, text: "4.98 Rating", sub: "2,800+ Reviews" },
  { icon: ShieldCheck, text: "Lifetime Updates", sub: "Always Current" },
  { icon: RefreshCw, text: "1-Click Install", sub: "Instant Setup" },
  { icon: Layers, text: "65+ Elements", sub: "Drag & Drop" },
];

const floatingScreenshots = [
  {
    src: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80",
    alt: "Agency Demo",
    label: "Agency Demo",
    rotate: "-8deg",
    x: "-60%",
    y: "10%",
    delay: 0,
  },
  {
    src: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80",
    alt: "Portfolio Demo",
    label: "Portfolio Demo",
    rotate: "6deg",
    x: "60%",
    y: "5%",
    delay: 0.15,
  },
  {
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    alt: "Business Demo",
    label: "Business Demo",
    rotate: "-4deg",
    x: "-55%",
    y: "55%",
    delay: 0.3,
  },
  {
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    alt: "E-Commerce Demo",
    label: "E-Commerce Demo",
    rotate: "5deg",
    x: "58%",
    y: "52%",
    delay: 0.45,
  },
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 180]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % heroWords.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0f1a14] pt-20 sm:pt-24 lg:pt-28"
    >
      {/* Background grid */}
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* Glow orbs */}
      <div className="orb orb-purple w-[280px] h-[280px] sm:w-[500px] sm:h-[500px] lg:w-[700px] lg:h-[700px] top-[-100px] sm:top-[-200px] left-[-100px] sm:left-[-200px] opacity-50" />
      <div className="orb orb-blue w-[200px] h-[200px] sm:w-[350px] sm:h-[350px] lg:w-[500px] lg:h-[500px] top-[-50px] sm:top-[-100px] right-[-80px] sm:right-[-150px] opacity-40" />
      <div className="orb orb-orange w-[180px] h-[180px] sm:w-[300px] sm:h-[300px] lg:w-[400px] lg:h-[400px] bottom-[-60px] sm:bottom-[-100px] left-[20%] sm:left-[30%] opacity-30" />

      <motion.div style={{ y, opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-12 lg:gap-16 py-8 sm:py-12 lg:py-16">

          {/* Left — Text */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 mb-8"
            >
              <span className="tag-pill">
                <Star className="w-3 h-3 fill-brand-400 text-brand-400" />
                #1 Bestseller on ThemeForest
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[1.05] tracking-tight mb-4 sm:mb-6"
            >
              <span className="gradient-text-white">The Most</span>
              <br />
              <span className="relative inline-block h-[1.1em] overflow-hidden align-bottom">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={heroWords[wordIndex]}
                    initial={{ y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -60, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block gradient-text"
                  >
                    {heroWords[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <br />
              <span className="gradient-text-white">WordPress Theme</span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-white/55 text-base sm:text-lg lg:text-xl leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8 sm:mb-10 px-2 sm:px-0"
            >
              Build breathtaking websites with{" "}
              <span className="text-white/80 font-medium">65+ premium elements</span>,{" "}
              <span className="text-white/80 font-medium">400+ section templates</span>, and
              a pixel-perfect design system loved by 100,000+ customers.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 justify-center lg:justify-start w-full sm:w-auto max-w-sm sm:max-w-none mx-auto lg:mx-0"
            >
              <motion.button
                onClick={() => scrollToSection("#pricing")}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group relative flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-brand-500 via-brand-600 to-brand-700 text-white font-bold text-sm sm:text-base shadow-glow-md btn-glow overflow-hidden w-full sm:w-auto"
              >
                <span className="relative z-10">Buy Salient Pro</span>
                <span className="relative z-10 text-sm font-semibold text-brand-200 bg-white/10 px-2 py-0.5 rounded-lg">$59</span>
                <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>

              <motion.button
                onClick={() => scrollToSection("#demos")}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl glass text-white font-semibold text-sm sm:text-base hover:border-brand-500/40 transition-all duration-300 w-full sm:w-auto"
              >
                <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-brand-400 fill-brand-400 ml-0.5" />
                </div>
                Browse Demos
              </motion.button>
            </motion.div>

            {/* Social proof badges */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mt-8 sm:mt-12 max-w-2xl mx-auto lg:mx-0 w-full"
            >
              {badges.map(({ icon: Icon, text, sub }, i) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.55 + i * 0.08 }}
                  className="glass rounded-xl p-3 text-center feature-card"
                >
                  <Icon className="w-4 h-4 text-brand-400 mx-auto mb-1.5" />
                  <p className="text-white text-xs font-semibold">{text}</p>
                  <p className="text-white/40 text-[10px] mt-0.5">{sub}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Mobile/Tablet — Demo preview grid */}
          <div className="w-full lg:hidden mt-4 sm:mt-6">
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
              {floatingScreenshots.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl overflow-hidden border border-white/10 shadow-card screenshot-card bg-[#12102a]"
                >
                  <img src={item.src} alt={item.alt} className="w-full h-24 sm:h-32 object-cover" />
                  <p className="px-2 py-2 text-white/60 text-[10px] sm:text-xs font-medium truncate">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Floating screenshots (desktop) */}
          <div className="flex-1 relative hidden lg:flex items-center justify-center min-h-[520px]">
            {/* Center glow */}
            <div className="absolute w-64 h-64 rounded-full bg-brand-600/20 blur-[80px]" />

            {/* Central mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 w-72 rounded-2xl overflow-hidden shadow-card-hover animated-border"
            >
              <div className="bg-[#12102a] p-2 rounded-2xl">
                <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                  <div className="flex-1 mx-3 h-5 bg-white/5 rounded-md flex items-center px-2">
                    <span className="text-white/20 text-[8px]">salientpro.com</span>
                  </div>
                </div>
                <motion.img
                  src="https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=600&q=85"
                  alt="Salient Pro main demo"
                  className="w-full rounded-xl object-cover"
                  style={{ height: "340px" }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </motion.div>

            {/* Floating cards */}
            {floatingScreenshots.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.6 + i * 0.12 }}
                style={{ transform: `rotate(${item.rotate})` }}
                className="absolute z-10 w-44 rounded-xl overflow-hidden shadow-card screenshot-card border border-white/10"
                whileHover={{ scale: 1.08, rotate: "0deg", zIndex: 30 }}
              >
                <div className="bg-[#12102a] p-1.5 rounded-xl">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-28 object-cover rounded-lg"
                  />
                  <div className="px-2 py-1.5">
                    <p className="text-white/60 text-[10px] font-medium">{item.label}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Position floating cards */}
            <style jsx>{`
              .absolute:nth-child(3)  { top: 5%;   left: -8%;  }
              .absolute:nth-child(4)  { top: 5%;   right: -8%; }
              .absolute:nth-child(5)  { bottom: 5%; left: -6%; }
              .absolute:nth-child(6)  { bottom: 5%; right: -6%; }
            `}</style>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col items-center gap-2 pb-8"
        >
          <span className="text-white/30 text-xs tracking-widest uppercase">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-brand-400" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
