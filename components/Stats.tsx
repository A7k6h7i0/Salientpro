"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { TrendingUp, Users, Star, Download, Award, Clock } from "lucide-react";

const stats = [
  { value: 100000, suffix: "+", label: "Happy Customers", icon: Users },
  { value: 4.98, suffix: "", label: "Average Rating", icon: Star, isDecimal: true },
  { value: 400, suffix: "+", label: "Section Templates", icon: Download },
  { value: 65, suffix: "+", label: "Premium Elements", icon: Award },
  { value: 8, suffix: " Yrs", label: "Lifetime Updates", icon: Clock },
  { value: 50, suffix: "+", label: "Demos Included", icon: TrendingUp },
];

const marqueeItems = [
  "WordPress", "Elementor Pro", "WPBakery", "WooCommerce",
  "GSAP Animations", "RTL Support", "One-Click Install",
  "SEO Optimized", "WPML Ready", "Speed Optimized",
  "Retina Ready", "Dark Mode", "Custom Post Types",
  "Mega Menu", "Video Backgrounds", "Parallax Effects",
];

function CountUp({ target, suffix, isDecimal }: { target: number; suffix: string; isDecimal?: boolean }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(isDecimal ? parseFloat(current.toFixed(2)) : Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target, isDecimal]);

  return (
    <span ref={ref}>
      {isDecimal ? count.toFixed(2) : count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative py-0 overflow-hidden bg-[#0f1a14]">
      {/* Marquee ticker */}
      <div className="border-y border-white/[0.06] bg-white/[0.02] py-4 overflow-hidden">
        <div className="marquee-wrapper">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} className="inline-flex items-center gap-3 mx-6">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500/70 flex-shrink-0" />
                <span className="text-white/40 text-sm font-medium tracking-wide whitespace-nowrap">
                  {item}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        {/* Glow */}
        <div className="orb orb-purple w-96 h-96 top-0 left-1/2 -translate-x-1/2 opacity-25" />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/[0.05] rounded-2xl overflow-hidden border border-white/[0.06]">
          {stats.map(({ value, suffix, label, icon: Icon, isDecimal }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative bg-[#0f1a14] p-4 sm:p-6 lg:p-8 text-center group hover:bg-white/[0.03] transition-colors duration-300"
            >
              <div className="flex justify-center mb-4">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center group-hover:bg-brand-500/20 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-brand-400" />
                </div>
              </div>
              <div className="stat-number text-3xl lg:text-4xl mb-2">
                <CountUp target={value} suffix={suffix} isDecimal={isDecimal} />
              </div>
              <p className="text-white/40 text-xs font-medium tracking-wide uppercase">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
