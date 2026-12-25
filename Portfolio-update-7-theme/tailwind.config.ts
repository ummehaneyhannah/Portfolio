import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f1f4fa",
          100: "#e1e8f5",
          200: "#c3d0ea",
          300: "#94abd8",
          400: "#5f80c0",
          500: "#3b5fa5",
          600: "#2a4a8a",
          700: "#1f3a70",
          800: "#1a2f5a",
          900: "#12213f",
          950: "#0b1428",
        },
        peach: { 50: "#fffaf6", 100: "#ffeee3", 200: "#fbdcc8" },
        accent: {
          DEFAULT: "#0e9f8e",
          dark: "#0b7f72",
          soft: "#e6f6f4",
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
        display: ['"Sora Variable"', '"Inter Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(18,33,63,0.06), 0 8px 24px -12px rgba(18,33,63,0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
