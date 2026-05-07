import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#05080a",
          panel: "#0a0e11",
          elev: "#0f1418",
        },
        line: "#1a2329",
        ink: {
          DEFAULT: "#cfd8dc",
          dim: "#7a8a93",
          mute: "#4a5a63",
        },
        accent: {
          DEFAULT: "#00e5d1",
          glow: "#00fff0",
          dim: "#0aa295",
        },
        warn: "#ffb547",
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        dots:
          "radial-gradient(rgba(120, 160, 170, 0.18) 1px, transparent 1px)",
        scan:
          "linear-gradient(180deg, rgba(0,229,209,0.06) 0%, rgba(0,229,209,0) 60%)",
      },
      backgroundSize: {
        dots: "16px 16px",
      },
      boxShadow: {
        accent: "0 0 0 1px rgba(0,229,209,0.4), 0 0 24px rgba(0,229,209,0.18)",
      },
    },
  },
  plugins: [],
} satisfies Config;
