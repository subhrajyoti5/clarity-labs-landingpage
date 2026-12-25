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
        canvas: "var(--color-surface)",
        "surface-card": "var(--color-surface-card)",
        "surface-subtle": "var(--color-surface-subtle)",
        ink: "var(--color-on-surface)",
        "ink-muted": "var(--color-on-surface-muted)",
        outline: "var(--color-outline)",
        "outline-strong": "var(--color-outline-strong)",
        teal: {
          DEFAULT: "var(--color-primary)",
          container: "var(--color-primary-container)",
        },
        brass: {
          DEFAULT: "var(--color-secondary)",
          container: "var(--color-secondary-container)",
          ink: "var(--color-on-secondary-container)",
        },
        status: {
          "verified-bg": "var(--color-status-confirmed-bg)",
          "verified-ink": "var(--color-status-confirmed-ink)",
          "progress-ink": "var(--color-status-progress-ink)",
          "cancelled-bg": "var(--color-status-cancelled-bg)",
          "cancelled-ink": "var(--color-status-cancelled-ink)",
        },
      },
      fontFamily: {
        serif: ["var(--font-roboto)", "system-ui", "sans-serif"],
        display: ["var(--font-roboto)", "system-ui", "sans-serif"],
        sans: ["var(--font-roboto)", "system-ui", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        card: "18px",
        md: "12px",
        sm: "8px",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.2, 0, 0, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
