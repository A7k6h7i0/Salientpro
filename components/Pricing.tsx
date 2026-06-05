"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Zap, Shield, Headphones, RefreshCw, Star } from "lucide-react";

const plans = [
  {
    name: "Regular License",
    price: 59,
    period: "one-time",
    description: "Perfect for a single client project or your own website.",
    highlight: false,
    badge: null,
    features: [
      "1 Website (End Product)",
      "All 50+ Demos Included",
      "65+ Premium Elements",
      "400+ Section Templates",
      "6 Months Support",
      "Lifetime Theme Updates",
      "Elementor & WPBakery",
      "WooCommerce Ready",
      "SEO Optimized",
      "Documentation Access",
    ],
    cta: "Buy Regular License",
    ctaStyle: "glass border border-brand-500/40 hover:border-brand-500 text-white",
  },
  {
    name: "Extended License",
    price: 2950,
    period: "one-time",
    description: "For SaaS products and apps where end users pay to access your product.",
    highlight: true,
    badge: "Best Value",
    features: [
      "Unlimited Websites",
      "All 50+ Demos Included",
      "65+ Premium Elements",
      "400+ Section Templates",
      "12 Months Priority Support",
      "Lifetime Theme Updates",
      "Elementor & WPBakery",
      "WooCommerce Ready",
      "White Label Rights",
      "Developer Documentation",
    ],
    cta: "Buy Extended License",
    ctaStyle: "bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow-md btn-glow",
  },
];

const perks = [
  { icon: Shield, text: "Secure Payment via Envato" },
  { icon: RefreshCw, text: "Lifetime Free Updates" },
  { icon: Headphones, text: "Dedicated Support Team" },
  { icon: Zap, text: "Instant Download After Purchase" },
];

export default function Pricing() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="pricing" className="relative section-padding bg-[#0c1510] overflow-hidden">
      <div className="orb orb-purple w-[700px] h-[700px] top-[-200px] right-[-200px] opacity-20" />
      <div className="orb orb-blue w-[500px] h-[500px] bottom-[-100px] left-[-100px] opacity-15" />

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
            <Star className="w-3 h-3" /> Simple Pricing
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 sm:mb-5">
            <span className="gradient-text-white">Invest Once,</span>
            <br />
            <span className="gradient-text">Benefit Forever</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            One-time purchase, no subscriptions, no hidden fees. Includes all future updates at no extra cost.
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`relative rounded-2xl p-6 sm:p-8 border transition-all duration-400 ${
                plan.highlight
                  ? "border-brand-500/50 bg-gradient-to-b from-brand-900/40 to-[#0a0818] shadow-glow-md"
                  : "border-white/[0.08] glass"
              } ${hovered === i ? "scale-[1.02]" : ""}`}
              style={{ transition: "transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease" }}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 text-white text-xs font-bold shadow-glow-sm">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan header */}
              <div className="mb-6">
                <h3 className="font-display text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-white/45 text-sm">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="flex items-end gap-2 mb-8 pb-8 border-b border-white/[0.07]">
                <span className="text-white/50 text-2xl font-medium mb-1">$</span>
                <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-black gradient-text-white leading-none">
                  {plan.price.toLocaleString()}
                </span>
                <span className="text-white/40 text-sm mb-2">{plan.period}</span>
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-3 mb-8">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      plan.highlight ? "bg-brand-500/20" : "bg-white/5"
                    }`}>
                      <Check className={`w-3 h-3 ${plan.highlight ? "text-brand-400" : "text-white/50"}`} />
                    </div>
                    <span className="text-white/70 text-sm">{feat}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-4 rounded-xl font-bold text-base transition-all duration-300 ${plan.ctaStyle}`}
              >
                {plan.cta}
              </motion.button>

              {plan.highlight && (
                <p className="text-center text-white/30 text-xs mt-3">
                  Secure checkout powered by Envato
                </p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Trust perks */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14 max-w-4xl mx-auto"
        >
          {perks.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3 glass rounded-xl p-4 border border-white/[0.06]">
              <div className="w-9 h-9 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-brand-400" />
              </div>
              <span className="text-white/60 text-xs font-medium leading-tight">{text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
