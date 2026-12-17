import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        bg2: "var(--bg-2)",
        surface: "var(--surface)",
        surface2: "var(--surface-2)",
        line: "var(--border)",
        line2: "var(--border-strong)",
        fg: "var(--fg)",
        muted: "var(--fg-muted)",
        faint: "var(--fg-faint)",
        primary: {
          DEFAULT: "var(--primary)",
          hover: "var(--primary-hover)",
          fg: "var(--primary-fg)",
          soft: "var(--primary-soft)",
        },
        ink: { DEFAULT: "var(--ink)", fg: "var(--ink-fg)" },
        ok: "var(--ok)",
        warn: "var(--warn)",
        crit: "var(--crit)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
      },
      borderRadius: { xl2: "18px", xl3: "24px" },
      keyframes: {
        rise: { "0%": { opacity: "0", transform: "translateY(14px)" }, "100%": { opacity: "1", transform: "none" } },
        twinkle: { "0%,100%": { opacity: ".25", transform: "scale(.85)" }, "50%": { opacity: ".9", transform: "scale(1)" } },
      },
      animation: {
        rise: "rise .55s cubic-bezier(.16,1,.3,1) both",
        twinkle: "twinkle 3.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
