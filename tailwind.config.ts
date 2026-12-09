import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bureau: {
          canvas: "#F4F7FA",
          darkCanvas: "#090F1A",
          darkCard: "#0F172A",
          darkBorder: "#1E293B",
          navy: "#0B1F3A",
          cyan: "#00A6CA",
          blue: "#0284C7",
          emerald: "#10B981",
          amber: "#F59E0B",
          border: "#E2E8F0",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        "bureau-card":
          "0 1px 2px rgba(11, 31, 58, 0.04), 0 8px 24px -6px rgba(11, 31, 58, 0.06)",
        "bureau-elevated":
          "0 4px 12px rgba(11, 31, 58, 0.06), 0 20px 44px -12px rgba(11, 31, 58, 0.12)",
        "bureau-dark":
          "0 1px 2px rgba(0, 0, 0, 0.35), 0 12px 32px -10px rgba(0, 166, 202, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
