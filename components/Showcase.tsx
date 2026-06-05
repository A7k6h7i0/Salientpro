"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, Monitor, Tablet, Smartphone } from "lucide-react";

const showcaseItems = [
  {
    title: "Dark Agency Showcase",
    description: "Bold typography meets cinematic imagery in this award-winning agency demo.",
    src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=80",
    device: "desktop",
    accent: "#5b8c5a",
  },
  {
    title: "Creative Portfolio",
    description: "Showcase your work with smooth scroll-triggered animations and a minimal layout.",
    src: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=800&q=80",
    device: "tablet",
    accent: "#f97316",
  },
  {
    title: "Luxury E-Commerce",
    description: "High-end product displays with immersive imagery and seamless checkout flows.",
    src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    device: "mobile",
    accent: "#ec4899",
  },
];

const brands = [
  "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=120&q=80",
  "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=120&q=80",
];

const DeviceIcon = ({ device }: { device: string }) => {
  if (device === "tablet") return <Tablet className="w-4 h-4" />;
  if (device === "mobile") return <Smartphone className="w-4 h-4" />;
  return <Monitor className="w-4 h-4" />;
};

export default function Showcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [80, -40]);

  const yValues = [y1, y2, y3];

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section id="showcase" ref={containerRef} className="relative section-padding bg-[#0c1510] overflow-hidden">
      {/* Orbs */}
      <div className="orb orb-purple w-[700px] h-[700px] bottom-[-200px] right-[-200px] opacity-20" />
      <div className="orb orb-orange w-[400px] h-[400px] top-20 left-[-100px] opacity-15" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="tag-pill mb-5 inline-flex">
            <Monitor className="w-3 h-3" /> Real-World Results
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 sm:mb-5">
            <span className="gradient-text-white">Websites That</span>
            <br />
            <span className="gradient-text">Stop the Scroll</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            See how Salient Pro transforms into everything from bold agency sites to sleek e-commerce experiences.
          </p>
        </motion.div>

        {/* Parallax showcase grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
          {showcaseItems.map((item, i) => (
            <motion.div
              key={item.title}
              style={{ y: isMobile ? 0 : yValues[i] }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group relative"
            >
              {/* Card */}
              <div className="rounded-2xl overflow-hidden border border-white/[0.08] screenshot-card bg-[#0e0c1f]">
                {/* Browser bar */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-[#0a0818]">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  </div>
                  <div className="flex-1 mx-2 h-5 bg-white/[0.04] rounded flex items-center px-2 gap-1.5">
                    <DeviceIcon device={item.device} />
                    <span className="text-white/20 text-[9px] truncate">salientpro.com/demo</span>
                  </div>
                </div>

                {/* Screenshot */}
                <div
                  className={`relative overflow-hidden ${
                    isMobile ? "h-48 sm:h-56" : i === 0 ? "h-[360px]" : "h-[280px]"
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c1f]/80 via-transparent to-transparent" />

                  {/* Accent glow */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-32 opacity-30 pointer-events-none"
                    style={{ background: `linear-gradient(to top, ${item.accent}33, transparent)` }}
                  />
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-brand-300 transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="text-white/45 text-sm leading-relaxed mb-4">{item.description}</p>
                  <button className="flex items-center gap-1.5 text-brand-400 text-sm font-semibold hover:gap-3 transition-all duration-200">
                    Live Preview <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Builder compatibility strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 sm:mt-16 lg:mt-24 glass rounded-2xl p-5 sm:p-8 border border-white/[0.07]"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 sm:gap-8">
            <div className="flex-1">
              <h3 className="font-display text-2xl font-bold text-white mb-2">
                Works With Your Favourite Tools
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Salient Pro is deeply integrated with the most popular WordPress page builders, plugins, and services — giving you maximum flexibility.
              </p>
            </div>
            <div className="flex flex-wrap justify-center lg:justify-end gap-4">
              {[
                { name: "Elementor", color: "#92003B" },
                { name: "WPBakery", color: "#1E73BE" },
                { name: "WooCommerce", color: "#7F54B3" },
                { name: "WPML", color: "#00A0D2" },
                { name: "Revolution Slider", color: "#EF3C46" },
                { name: "Contact Form 7", color: "#D54E21" },
              ].map(({ name, color }) => (
                <div
                  key={name}
                  className="px-4 py-2.5 rounded-xl glass border border-white/10 text-white/60 text-sm font-medium hover:text-white hover:border-white/20 transition-all duration-200 flex items-center gap-2"
                >
                  <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                  {name}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
