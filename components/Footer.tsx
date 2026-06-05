"use client";

import { motion } from "framer-motion";
import { Zap, Twitter, Github, Youtube, Instagram, ExternalLink, Heart } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Demos", href: "#demos" },
    { label: "Changelog", href: "#" },
    { label: "Roadmap", href: "#" },
    { label: "What's New", href: "#" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "Video Tutorials", href: "#" },
    { label: "Template Library", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Community Forum", href: "#" },
  ],
  Support: [
    { label: "Help Center", href: "#" },
    { label: "Submit a Ticket", href: "#" },
    { label: "Live Chat", href: "#" },
    { label: "System Status", href: "#" },
    { label: "Contact Us", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Use", href: "#" },
    { label: "License FAQ", href: "#" },
    { label: "Refund Policy", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

const socials = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

const awards = [
  { label: "Top Seller", sub: "ThemeForest 2024", color: "#F5A623" },
  { label: "4.98★ Rating", sub: "2,800+ reviews", color: "#5b8c5a" },
  { label: "Power Elite", sub: "Envato Author", color: "#50C878" },
];

export default function Footer() {
  const scrollToSection = (id: string) => {
    if (id === "#") return;
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#0a120e] border-t border-white/[0.05] overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="py-10 sm:py-12 lg:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow-sm">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="font-display font-black text-xl tracking-tight">
                <span className="gradient-text-white">Salient</span>
                <span className="text-brand-400">Pro</span>
              </span>
            </div>

            <p className="text-white/40 text-sm leading-relaxed mb-6">
              The world's most powerful multipurpose WordPress theme. Built for creatives, loved by professionals.
            </p>

            {/* Awards */}
            <div className="flex flex-col gap-2 mb-6">
              {awards.map(({ label, sub, color }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }} />
                  <span className="text-white/60 text-xs font-medium">{label}</span>
                  <span className="text-white/25 text-xs">{sub}</span>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-lg glass border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-brand-500/40 transition-all duration-200"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-semibold text-sm mb-5 tracking-wide">{section}</h4>
              <ul className="flex flex-col gap-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <button
                      onClick={() => scrollToSection(href)}
                      className="text-white/40 text-sm hover:text-white transition-colors duration-200 text-left"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-5 sm:p-6 border border-white/[0.07] mb-8 sm:mb-12 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
        >
          <div className="flex-1 min-w-0">
            <h4 className="text-white font-bold text-base mb-1">Stay in the Loop</h4>
            <p className="text-white/40 text-sm">Get update notifications, tips, and exclusive offers straight to your inbox.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto lg:min-w-[320px]">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 sm:w-64 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-brand-500/50 transition-colors duration-200"
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-brand-500 to-brand-700 text-white text-sm font-semibold whitespace-nowrap btn-glow"
            >
              Subscribe
            </motion.button>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} Salient Pro by ThemeNectar. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#"
              className="flex items-center gap-1.5 text-white/30 hover:text-white/60 text-xs transition-colors duration-200"
            >
              <ExternalLink className="w-3 h-3" /> ThemeForest
            </a>
            <span className="text-white/10">|</span>
            <p className="text-white/25 text-xs flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-brand-500 fill-brand-500 mx-0.5" /> for the web
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
