/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/content/**/*.json",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#8B5CF6", // Violet-500
          50: "#F5F3FF",
          100: "#EDE9FE",
          200: "#DDD6FE",
          300: "#C4B5FD",
          400: "#A78BFA",
          500: "#8B5CF6",
          600: "#7C3AED",
          700: "#6D28D9",
          800: "#5B21B6",
          900: "#4C1D95",
        },
        slate: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
          950: "#020617",
        },
        "background-light": "#F8FAFC", // slate-50
        "background-dark": "#0F172A", // slate-900
        "navy-card": "#1a1f2e",        // dark navy UI cards
        'brutal-teal': '#00C2CB',
        'brutal-magenta': '#FF00FF',
        'brutal-yellow': '#FFD700',
        'brutal-beige': '#FAF6EE',
        'brutal-green': '#2ED573',
        'retro-cream': '#FAF4E8',
        'retro-parchment': '#F5ECE0',
        'retro-dark': '#14131F',
        'retro-space': '#0F0E18',
        'retro-coral': '#FF5E7E',
        'retro-orange': '#FF8E3C',
        'retro-yellow': '#FFD166',
        'retro-mint': '#06D6A0',
        'retro-sky': '#4CC9F0',
        'retro-lilac': '#A06CD5',
        'retro-ink': '#201D28',
      },
      fontFamily: {
        display: ["Outfit", "sans-serif"],
        body: ["Inter", "sans-serif"], // Adding Inter for body text if needed
        'retro-pop': ['Shrikhand', 'cursive'],
        'retro-serif': ['Fraunces', 'serif'],
        'cinzel': ['Cinzel', 'serif'],
        'eb-garamond': ['"EB Garamond"', 'serif'],
        'writer-display': ['"Playfair Display"', 'Georgia', 'serif'],
        'writer-body': ['Lora', 'Georgia', '"Times New Roman"', 'serif'],
        handwritten: ['Caveat', 'cursive'],
        marker: ['"Permanent Marker"', 'cursive'],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        'glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
        'glass-hover': '0 8px 32px 0 rgba(0, 0, 0, 0.2)',
        'neumorphic': '20px 20px 60px #d1d9e6, -20px -20px 60px #ffffff',
        'neumorphic-dark': '20px 20px 60px #0d1322, -20px -20px 60px #111b32',
        'brutal-sm': '2px 2px 0px #000000',
        'brutal': '4px 4px 0px #000000',
        'brutal-lg': '8px 8px 0px #000000',
        'brutal-xl': '12px 12px 0px #000000',
      },
      backdropBlur: {
        'glass': '10px',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'typewriter-blink': {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'fade-in-up': 'fade-in-up 0.8s ease-out forwards',
        'typewriter-blink': 'typewriter-blink 1s step-end infinite',
        marquee: 'marquee 25s linear infinite',
      },
    },
  },
  plugins: [],
};
