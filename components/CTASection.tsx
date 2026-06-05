"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Download } from "lucide-react";

export default function CTASection() {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden bg-[#0f1a14]">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-950/80 via-[#07050f] to-brand-950/60" />
        <div className="orb orb-purple w-[800px] h-[800px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" />
        <div className="orb orb-orange w-[400px] h-[400px] bottom-[-100px] right-[-50px] opacity-20" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <span className="tag-pill">
              <Sparkles className="w-3 h-3" /> Limited Time Offer — Save 30%
            </span>
          </div>

          {/* Headline */}
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight mb-4 sm:mb-6">
            <span className="gradient-text-white">Ready to Build</span>
            <br />
            <span className="gradient-text">Something Incredible?</span>
          </h2>

          <p className="text-white/50 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-12 px-2 sm:px-0">
            Join over{" "}
            <span className="text-white font-semibold">100,000 designers & developers</span>{" "}
            who trust Salient Pro to deliver stunning, high-performance websites — fast.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full max-w-lg sm:max-w-none mx-auto">
            <motion.button
              onClick={() => scrollToSection("#pricing")}
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="group relative flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 py-4 sm:py-5 rounded-2xl bg-gradient-to-r from-brand-400 via-brand-500 to-brand-700 text-white font-bold text-base sm:text-lg shadow-glow-lg btn-glow overflow-hidden w-full sm:w-auto"
            >
              <span className="relative z-10">Get Salient Pro</span>
              <span className="relative z-10 text-sm sm:text-base font-bold text-white/80 line-through">$84</span>
              <span className="relative z-10 text-sm sm:text-base font-black text-white bg-white/15 px-2.5 py-1 rounded-lg">$59</span>
              <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              {/* Shimmer effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12" />
            </motion.button>

            <motion.button
              onClick={() => scrollToSection("#demos")}
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2.5 px-6 sm:px-10 py-4 sm:py-5 rounded-2xl glass border border-white/15 text-white font-semibold text-base sm:text-lg hover:border-brand-500/50 transition-all duration-300 w-full sm:w-auto"
            >
              <Download className="w-5 h-5 text-brand-400" />
              View Live Demos
            </motion.button>
          </div>

          {/* Trust line */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 sm:mt-8 text-white/30 text-xs sm:text-sm flex flex-wrap justify-center gap-x-2 gap-y-1"
          >
            <span>✓ One-time purchase</span>
            <span className="hidden sm:inline">·</span>
            <span>✓ Lifetime updates</span>
            <span className="hidden sm:inline">·</span>
            <span>✓ 6-month support</span>
            <span className="hidden sm:inline">·</span>
            <span>✓ Instant download</span>
          </motion.p>
        </motion.div>

        {/* Floating screenshots decorations */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 hidden xl:block">
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-48 h-32 rounded-xl overflow-hidden border border-white/10 shadow-card opacity-60"
          >
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=70"
              alt="demo"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden xl:block">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="w-48 h-32 rounded-xl overflow-hidden border border-white/10 shadow-card opacity-60"
          >
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=70"
              alt="demo"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
