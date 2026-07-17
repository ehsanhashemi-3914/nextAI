import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#07070d",
          900: "#0a0a12",
          800: "#111120",
          700: "#181830",
        },
        ink: {
          100: "#f5f5f7",
          300: "#c7c7d1",
          500: "#9294a3",
          700: "#5f6070",
        },
        brand: {
          indigo: "#6366f1",
          violet: "#8b5cf6",
          cyan: "#22d3ee",
          rose: "#fb7185",
        },
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "mesh-1":
          "radial-gradient(60% 50% at 20% 20%, rgba(99,102,241,0.35) 0%, rgba(99,102,241,0) 60%), radial-gradient(50% 40% at 80% 10%, rgba(34,211,238,0.25) 0%, rgba(34,211,238,0) 60%), radial-gradient(60% 50% at 60% 80%, rgba(139,92,246,0.30) 0%, rgba(139,92,246,0) 60%)",
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(7,7,13,1) 90%)",
        "cta-gradient":
          "linear-gradient(135deg, #6366f1 0%, #8b5cf6 45%, #22d3ee 100%)",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(99,102,241,0.55)",
        "glow-cyan": "0 0 40px -10px rgba(34,211,238,0.45)",
        card: "0 8px 40px -12px rgba(0,0,0,0.55)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "float-delayed": "float 7s ease-in-out infinite 1.5s",
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
        drift: "drift 22s linear infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        drift: {
          "0%": { transform: "translate(0,0) rotate(0deg)" },
          "100%": { transform: "translate(0,0) rotate(360deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
