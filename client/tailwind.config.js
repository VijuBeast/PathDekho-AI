/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#0e0b08",
          900: "#171310",
          850: "#1d1815",
          800: "#231f1a",
          700: "#2e2820",
          600: "#3d3529",
          500: "#6b5f52",
          400: "#9d8d7c",
          300: "#c8b89a",
          200: "#e0d2bc",
          100: "#f5ede0",
        },
        gold: {
          300: "#f5d07a",
          400: "#e8a83c",
          500: "#c98a20",
          600: "#a96f10",
        },
        ember: {
          300: "#f0896a",
          400: "#d4694a",
          500: "#b84f34",
          600: "#9a3b22",
        },
        sage: {
          300: "#8ecbb0",
          400: "#6ab49a",
          500: "#4d9a80",
          600: "#357a63",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        warm: "0 4px 32px -8px rgba(14, 11, 8, 0.8)",
        "gold-glow": "0 0 40px -12px rgba(232, 168, 60, 0.3)",
        "card-lift": "0 8px 32px -8px rgba(0,0,0,0.5)",
      },
      animation: {
        "fade-in": "fade-in 0.4s ease-out",
        "slide-up": "slide-up 0.45s ease-out",
        "slide-in-left": "slide-in-left 0.4s ease-out",
        "dot-pulse": "dot-pulse 1.4s ease-in-out infinite",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        "slide-up": {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "slide-in-left": {
          "0%": { opacity: 0, transform: "translateX(-16px)" },
          "100%": { opacity: 1, transform: "translateX(0)" },
        },
        "dot-pulse": {
          "0%, 80%, 100%": { transform: "scale(0.8)", opacity: 0.4 },
          "40%": { transform: "scale(1)", opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
