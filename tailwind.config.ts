import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#f8fafc",
        "background-deep": "#e2e8f0",
        surface: "#ffffff",
        "surface-muted": "#f1f5f9",
        primary: "#0f172a",
        "primary-muted": "#334155",
        secondary: "#64748b",
        muted: "#94a3b8",
        accent: {
          DEFAULT: "#ea580c",
          light: "#fb923c",
          soft: "rgba(234,88,12,0.12)",
          muted: "rgba(234,88,12,0.08)",
        },
        border: "rgba(15,23,42,0.08)",
        "border-strong": "rgba(15,23,42,0.12)",
        success: "#059669",
        danger: "#dc2626",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.25rem",
        pill: "9999px",
        soft: "12px",
        "soft-lg": "16px",
        bento: "20px",
      },
      boxShadow: {
        card: "0 4px 24px -4px rgba(15,23,42,0.1), 0 2px 8px -2px rgba(15,23,42,0.06)",
        "card-hover": "0 8px 32px -4px rgba(15,23,42,0.12), 0 4px 12px -2px rgba(15,23,42,0.08)",
        soft: "0 2px 8px rgba(15,23,42,0.04)",
        accent: "0 4px 14px -2px rgba(234,88,12,0.25)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      lineHeight: {
        relaxed: "1.5",
        loose: "1.6",
      },
    },
  },
  plugins: [],
};

export default config;
