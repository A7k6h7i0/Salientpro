import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50:  "#f4f8f4",
          100: "#e3efe3",
          200: "#c5ddc5",
          300: "#9dc19d",
          400: "#6fa06f",
          500: "#5b8c5a",
          600: "#4a7c59",
          700: "#3d6649",
          800: "#33523c",
          900: "#2b4333",
          950: "#16241c",
        },
        accent: {
          400: "#c4a77d",
          500: "#b8956a",
        },
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #16241c 0%, #2b4333 40%, #1a2e22 100%)",
        "card-gradient": "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)",
        "cta-gradient": "linear-gradient(135deg, #5b8c5a 0%, #4a7c59 50%, #3d6649 100%)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "spin-slow": "spin 20s linear infinite",
        "marquee": "marquee 30s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(91,140,90,0.3)" },
          "100%": { boxShadow: "0 0 40px rgba(91,140,90,0.7)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      boxShadow: {
        "glow-sm": "0 0 15px rgba(91,140,90,0.3)",
        "glow-md": "0 0 30px rgba(91,140,90,0.4)",
        "glow-lg": "0 0 60px rgba(91,140,90,0.5)",
        "card": "0 8px 32px rgba(0,0,0,0.3)",
        "card-hover": "0 20px 60px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
