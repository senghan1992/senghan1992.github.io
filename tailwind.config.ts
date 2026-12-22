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
        display: ["Bodoni Moda", "Pretendard", "Georgia", "serif"],
        mono: ["Spline Sans Mono", "Pretendard", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        label: "0.16em",
        tightest: "-0.03em",
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
        "doc-label": ["0.6875rem", { lineHeight: "1.4" }],
        "doc-micro": ["0.75rem", { lineHeight: "1.45" }],
        "doc-small": ["0.8125rem", { lineHeight: "1.6" }],
        "doc-body": ["0.9375rem", { lineHeight: "1.8" }],
        "doc-lead": ["1.0625rem", { lineHeight: "1.7" }],
        "doc-title": ["1.375rem", { lineHeight: "1.3" }],
        "doc-head": ["1.75rem", { lineHeight: "1.2" }],
        "doc-display": ["3.75rem", { lineHeight: "1.04" }],
      },
    },
  },
  plugins: [],
};
export default config;
