"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Eye, Layers, ChevronRight } from "lucide-react";

const categories = ["All", "Agency", "Portfolio", "Business", "E-Commerce", "Blog", "Creative"];

const demos = [
  {
    title: "Agency Prime",
    category: "Agency",
    tag: "Most Popular",
    tagColor: "bg-brand-500",
    src: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800&q=80",
    elements: 42,
    pages: 18,
  },
  {
    title: "Creative Portfolio",
    category: "Portfolio",
    tag: "Award Winning",
    tagColor: "bg-amber-500",
    src: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=800&q=80",
    elements: 38,
    pages: 14,
  },
  {
    title: "Corporate Edge",
    category: "Business",
    tag: "New",
    tagColor: "bg-emerald-500",
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    elements: 35,
    pages: 22,
  },
  {
    title: "Luxe Store",
    category: "E-Commerce",
    tag: "WooCommerce",
    tagColor: "bg-violet-500",
    src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    elements: 50,
    pages: 30,
  },
  {
    title: "Minimal Blog",
    category: "Blog",
    tag: "Clean",
    tagColor: "bg-pink-500",
    src: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
    elements: 28,
    pages: 12,
  },
  {
    title: "Studio Noir",
    category: "Creative",
    tag: "Dark Mode",
    tagColor: "bg-slate-500",
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    elements: 45,
    pages: 16,
  },
  {
    title: "Digital Agency",
    category: "Agency",
    tag: "Trending",
    tagColor: "bg-cyan-500",
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    elements: 40,
    pages: 20,
  },
  {
    title: "Arch & Design",
    category: "Portfolio",
    tag: "Featured",
    tagColor: "bg-orange-500",
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    elements: 33,
    pages: 15,
  },
  {
    title: "SaaS Launch",
    category: "Business",
    tag: "Tech",
    tagColor: "bg-blue-500",
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    elements: 44,
    pages: 24,
  },
  {
    title: "Fashion Forward",
    category: "E-Commerce",
    tag: "Stylish",
    tagColor: "bg-rose-500",
    src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
    elements: 48,
    pages: 28,
  },
  {
    title: "Travel Stories",
    category: "Blog",
    tag: "Magazine",
    tagColor: "bg-teal-500",
    src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80",
    elements: 30,
    pages: 13,
  },
  {
    title: "Motion Graphics",
    category: "Creative",
    tag: "Animated",
    tagColor: "bg-fuchsia-500",
    src: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80",
    elements: 52,
    pages: 17,
  },
];

export default function DemoGrid() {
  const [active, setActive] = useState("All");
  const [hovered, setHovered] = useState<number | null>(null);

  const filtered = active === "All" ? demos : demos.filter((d) => d.category === active);

  return (
    <section id="demos" className="relative section-padding bg-[#0f1a14] overflow-hidden">
      <div className="orb orb-blue w-[500px] h-[500px] top-40 left-[-150px] opacity-15" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="tag-pill mb-5 inline-flex">
            <Layers className="w-3 h-3" /> 50+ Ready Demos
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 sm:mb-5">
            <span className="gradient-text-white">Pick Your Perfect</span>
            <br />
            <span className="gradient-text">Starting Point</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            One-click import any of our handcrafted demos — then customize every pixel to match your creative brand.
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex gap-2 mb-8 sm:mb-12 overflow-x-auto no-scrollbar pb-2 sm:pb-0 sm:flex-wrap sm:justify-center -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`flex-shrink-0 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                active === cat
                  ? "bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow-sm"
                  : "glass text-white/60 hover:text-white hover:bg-white/8"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Demo Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5"
          >
            {filtered.map((demo, i) => (
              <motion.div
                key={demo.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="group relative screenshot-card rounded-2xl overflow-hidden border border-white/[0.07] bg-[#0e0c1f] cursor-pointer"
              >
                {/* Screenshot */}
                <div className="relative overflow-hidden h-48">
                  <img
                    src={demo.src}
                    alt={demo.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c1f] via-transparent to-transparent" />
                  <div
                    className={`absolute inset-0 bg-brand-900/60 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  >
                    <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-brand-800 text-xs font-bold hover:bg-white/90 transition-colors">
                      <Eye className="w-3.5 h-3.5" /> Preview
                    </button>
                    <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-500 text-white text-xs font-bold hover:bg-brand-400 transition-colors">
                      <ExternalLink className="w-3.5 h-3.5" /> Import
                    </button>
                  </div>

                  {/* Tag */}
                  <div className={`absolute top-3 left-3 ${demo.tagColor} text-white text-[10px] font-bold px-2.5 py-1 rounded-full`}>
                    {demo.tag}
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="text-white font-semibold text-sm mb-1 group-hover:text-brand-300 transition-colors duration-200">
                    {demo.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40 text-xs">{demo.category}</span>
                    <div className="flex items-center gap-3 text-white/30 text-[10px]">
                      <span>{demo.elements} elements</span>
                      <span>{demo.pages} pages</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl glass border border-white/10 text-white/70 hover:text-white font-semibold text-sm hover:border-brand-500/40 transition-all duration-300"
          >
            View All Demos <ChevronRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
