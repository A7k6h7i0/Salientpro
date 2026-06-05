"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Alexandra Morgan",
    role: "Creative Director",
    company: "Studio Apex",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=120&q=80",
    rating: 5,
    text: "Salient Pro is hands-down the best WordPress theme I've ever used. The demos are gorgeous, setup was instant, and the support team responded within the hour. Our agency site went live in under a week.",
    verified: true,
  },
  {
    name: "Marcus Chen",
    role: "Full-Stack Developer",
    company: "NexaLabs",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80",
    rating: 5,
    text: "As a developer, I'm impressed by the code quality. Clean, well-commented, and highly customizable. The Elementor and WPBakery integration is the smoothest I've seen on any portfolio theme.",
    verified: true,
  },
  {
    name: "Priya Sharma",
    role: "E-Commerce Manager",
    company: "Luxe Boutique",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80",
    rating: 5,
    text: "We switched from a $300/month custom theme to Salient Pro and haven't looked back. Sales went up 34% in the first month alone. The WooCommerce styling is incredibly polished.",
    verified: true,
  },
  {
    name: "Daniel Torres",
    role: "Freelance Designer",
    company: "Self-Employed",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80",
    rating: 5,
    text: "I've delivered 20+ client projects with Salient Pro. Every single client has been blown away by the design quality. The template library alone saves me 10+ hours per project. Worth every penny.",
    verified: true,
  },
  {
    name: "Sophie Laurent",
    role: "Brand Strategist",
    company: "Maison Digital",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80",
    rating: 5,
    text: "The parallax effects and GSAP animations are butter-smooth. Our bounce rate dropped by 40% after the redesign. Clients now use us as a reference when showing what they want. Couldn't ask for more.",
    verified: true,
  },
  {
    name: "James Whitfield",
    role: "Marketing Lead",
    company: "GrowthStack",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80",
    rating: 5,
    text: "Lifetime updates, impeccable documentation, and a support team that actually knows what they're talking about. Salient Pro isn't just a theme — it's a partnership. 10/10 would recommend.",
    verified: true,
  },
];

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(testimonials.length / perPage);
  const visible = testimonials.slice(page * perPage, page * perPage + perPage);

  return (
    <section id="testimonials" className="relative section-padding bg-[#0f1a14] overflow-hidden">
      <div className="orb orb-purple w-[600px] h-[600px] top-0 left-1/2 -translate-x-1/2 opacity-15" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="tag-pill mb-5 inline-flex">
            <Star className="w-3 h-3 fill-current" /> 2,800+ Reviews
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 sm:mb-5">
            <span className="gradient-text-white">Loved by Designers,</span>
            <br />
            <span className="gradient-text">Trusted by Developers</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Join over 100,000 happy customers who've transformed their online presence with Salient Pro.
          </p>

          {/* Stars summary */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <span className="text-white font-bold text-lg">4.98</span>
            <span className="text-white/40 text-sm">from 2,847 ratings</span>
          </div>
        </motion.div>

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10"
          >
            {visible.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="feature-card glass rounded-2xl p-6 border border-white/[0.07] flex flex-col gap-4"
              >
                {/* Quote icon */}
                <Quote className="w-8 h-8 text-brand-500/40" />

                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(t.rating)].map((_, si) => (
                    <Star key={si} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-white/65 text-sm leading-relaxed flex-1">
                  "{t.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-3 border-t border-white/[0.06]">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-brand-500/30"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-white font-semibold text-sm truncate">{t.name}</p>
                      {t.verified && (
                        <span className="flex-shrink-0 text-[9px] font-bold text-brand-400 bg-brand-500/10 border border-brand-500/20 px-1.5 py-0.5 rounded-full">
                          ✓ Verified
                        </span>
                      )}
                    </div>
                    <p className="text-white/40 text-xs truncate">{t.role} · {t.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 hover:border-brand-500/40"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-2">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === page ? "w-8 h-2.5 bg-brand-500" : "w-2.5 h-2.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 hover:border-brand-500/40"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
