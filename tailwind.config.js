import typography from "@tailwindcss/typography";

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
        canvas: "var(--bg)",
        surface: "var(--surface)",
        ink: "var(--text)",
        muted: "var(--text-secondary)",
        line: "var(--border)",
        accent: {
          DEFAULT: "var(--accent)",
          hover: "var(--accent-hover)",
        },
        primary: {
          DEFAULT: "#2563EB",
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#2563EB",
          600: "#1D4ED8",
          700: "#1E40AF",
          800: "#1E3A8A",
          900: "#172554",
        },
        "background-light": "#FAFAF9",
        "background-dark": "#101113",
        "surface-light": "#FFFFFF",
        "surface-dark": "#18191C",
      },
      fontFamily: {
        display: ["'Poppins'", "'Hind Siliguri'", "system-ui", "sans-serif"],
        heading: ["'Poppins'", "'Hind Siliguri'", "system-ui", "sans-serif"],
        editorial: ["'Poppins'", "'Hind Siliguri'", "system-ui", "sans-serif"],
        sans: ["'Inter'", "'Hind Siliguri'", "system-ui", "-apple-system", "sans-serif"],
        body: ["'Inter'", "'Hind Siliguri'", "system-ui", "-apple-system", "sans-serif"],
        "body-serif": ["'Inter'", "'Hind Siliguri'", "system-ui", "sans-serif"],
        serif: ["'Inter'", "'Hind Siliguri'", "system-ui", "sans-serif"],
        bn: ["'Hind Siliguri'", "'Inter'", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      maxWidth: {
        container: "1200px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(16, 17, 19, 0.04), 0 8px 24px -12px rgba(16, 17, 19, 0.08)",
        card: "0 1px 3px rgba(16, 17, 19, 0.05), 0 12px 32px -16px rgba(16, 17, 19, 0.1)",
      },
    },
  },
  plugins: [typography],
};
