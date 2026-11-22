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
        paper: "rgb(var(--paper) / <alpha-value>)",
        sheet: "rgb(var(--sheet) / <alpha-value>)",
        "sheet-2": "rgb(var(--sheet-2) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        "ink-2": "rgb(var(--ink-2) / <alpha-value>)",
        "ink-3": "rgb(var(--ink-3) / <alpha-value>)",
        rule: "rgb(var(--rule) / <alpha-value>)",
        "rule-2": "rgb(var(--rule-2) / <alpha-value>)",
        stamp: "rgb(var(--stamp) / <alpha-value>)",
        "stamp-soft": "rgb(var(--stamp-soft) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["Pretendard", "system-ui", "sans-serif"],
        display: ["Archivo", "Pretendard", "sans-serif"],
        mono: ["Spline Sans Mono", "Pretendard", "ui-monospace", "monospace"],
      },
      boxShadow: {
        sheet:
          "0 1px 0 0 rgb(var(--ink) / 0.04), 0 22px 48px -32px rgb(var(--ink) / 0.45)",
        lift: "0 1px 0 0 rgb(var(--ink) / 0.05), 0 34px 70px -38px rgb(var(--ink) / 0.55)",
      },
      letterSpacing: {
        label: "0.16em",
        tightest: "-0.035em",
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
        "doc-label": ["0.6875rem", { lineHeight: "1.4" }],
        "doc-micro": ["0.75rem", { lineHeight: "1.45" }],
        "doc-small": ["0.8125rem", { lineHeight: "1.6" }],
        "doc-body": ["0.9375rem", { lineHeight: "1.85" }],
        "doc-lead": ["1.0625rem", { lineHeight: "1.75" }],
        "doc-title": ["1.375rem", { lineHeight: "1.3" }],
        "doc-head": ["1.75rem", { lineHeight: "1.2" }],
        "doc-display": ["4rem", { lineHeight: "1.02" }],
      },
      keyframes: {
        "signal-sweep": {
          "0%": { transform: "translateX(0%)", opacity: "0" },
          "12%": { opacity: "1" },
          "88%": { opacity: "1" },
          "100%": { transform: "translateX(100%)", opacity: "0" },
        },
        "node-live": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
        "sheet-in": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "signal-sweep": "signal-sweep 1.6s cubic-bezier(0.4, 0, 0.2, 1) infinite",
        "node-live": "node-live 1.6s ease-in-out infinite",
        "sheet-in": "sheet-in 0.7s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};
export default config;
