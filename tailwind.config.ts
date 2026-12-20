import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#040A14",
          900: "#081426",
          800: "#0F203D",
          700: "#17315A",
          600: "#1E427A",
        },
        gold: {
          700: "#9A7519",
          600: "#B88E24",
          500: "#D4AF37",
          400: "#E4C562",
          300: "#F0DA92",
          200: "#F8EBC0",
          100: "#FCF6E3",
        },
        ivory: {
          50: "#FCFAF6",
          100: "#F6F3EC",
          200: "#EAE4D7",
        },
        brand: {
          blue: "#0052A5",
          red: "#B91C1C",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 20px 50px -12px rgba(4, 10, 20, 0.16), 0 4px 16px -2px rgba(4, 10, 20, 0.06)",
        "luxury-dark": "0 25px 60px -15px rgba(0, 0, 0, 0.55)",
        "gold-glow": "0 12px 32px -6px rgba(212, 175, 55, 0.32)",
      },
      animation: {
        "pulse-slow": "pulse 3.5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-up": "fadeUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
