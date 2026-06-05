"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Layers, Zap, Smartphone, ShoppingCart, Globe2, Paintbrush,
  Code2, LayoutDashboard, MousePointer2, ImagePlay, PenTool, Settings2,
} from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "65+ Unique Elements",
    description: "Lottie animations, image sliders, flip boxes, carousels, countdown timers, and more — all drag-and-drop ready.",
    gradient: "from-brand-500 to-brand-700",
    size: "lg",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for Core Web Vitals with lazy loading, adaptive images, and a lean codebase that scores 95+ on PageSpeed.",
    gradient: "from-amber-500 to-orange-600",
    size: "sm",
  },
  {
    icon: Smartphone,
    title: "Fully Responsive",
    description: "Pixel-perfect on every device — mobile, tablet, and desktop — out of the box.",
    gradient: "from-emerald-500 to-teal-600",
    size: "sm",
  },
  {
    icon: Paintbrush,
    title: "400+ Section Templates",
    description: "A constantly growing library of professionally designed sections you can drop in and customize instantly.",
    gradient: "from-pink-500 to-rose-600",
    size: "lg",
  },
  {
    icon: ShoppingCart,
    title: "WooCommerce Ready",
    description: "Sell products seamlessly with a deeply integrated, beautifully styled WooCommerce storefront.",
    gradient: "from-violet-500 to-purple-700",
    size: "sm",
  },
  {
    icon: Globe2,
    title: "Translation Ready",
    description: "WPML & Polylang compatible. RTL languages fully supported. Reach a global audience with ease.",
    gradient: "from-cyan-500 to-blue-600",
    size: "sm",
  },
  {
    icon: LayoutDashboard,
    title: "Advanced Page Builder",
    description: "Supercharged Elementor & WPBakery integration with a modern interface, tree views, and global section management.",
    gradient: "from-brand-400 to-indigo-600",
    size: "lg",
  },
  {
    icon: MousePointer2,
    title: "Smooth Animations",
    description: "Entrance effects, parallax scrolling, scroll-triggered animations, and GSAP-powered interactions.",
    gradient: "from-fuchsia-500 to-pink-600",
    size: "sm",
  },
  {
    icon: ImagePlay,
    title: "Video & Media Support",
    description: "Full-screen video backgrounds, YouTube/Vimeo embedding, audio players, and interactive media galleries.",
    gradient: "from-red-500 to-orange-500",
    size: "sm",
  },
  {
    icon: PenTool,
    title: "Advanced Typography",
    description: "800+ Google Fonts, comprehensive weight/spacing controls, and fluid responsive type scaling.",
    gradient: "from-lime-500 to-green-600",
    size: "sm",
  },
  {
    icon: Code2,
    title: "Clean Codebase",
    description: "Written by senior developers — semantic HTML5, well-commented SCSS, and modular JS. Developer-friendly.",
    gradient: "from-slate-500 to-gray-600",
    size: "sm",
  },
  {
    icon: Settings2,
    title: "Mega Menu Builder",
    description: "Build complex navigation menus visually — with images, columns, icons, badges, and sticky headers.",
    gradient: "from-brand-600 to-violet-700",
    size: "sm",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" className="relative section-padding bg-[#0f1a14] overflow-hidden">
      {/* Orbs */}
      <div className="orb orb-purple w-[600px] h-[600px] top-20 right-[-200px] opacity-20" />
      <div className="orb orb-blue w-[400px] h-[400px] bottom-0 left-[-100px] opacity-15" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <span className="tag-pill mb-5 inline-flex">
            <Zap className="w-3 h-3" /> Packed with Power
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 sm:mb-6">
            <span className="gradient-text-white">Everything You Need</span>
            <br />
            <span className="gradient-text">to Build & Impress</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
            Salient Pro ships with every tool a modern web professional needs — no extra plugins, no hidden costs, no compromises.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon;
            const isLarge = feature.size === "lg";
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className={`feature-card relative glass rounded-2xl p-5 sm:p-6 border border-white/[0.07] group cursor-default ${
                  isLarge ? "md:col-span-2" : ""
                }`}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-brand-300 transition-colors duration-200">
                  {feature.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover shimmer */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: "radial-gradient(circle at 50% 0%, rgba(91,140,90,0.08) 0%, transparent 60%)",
                  }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
