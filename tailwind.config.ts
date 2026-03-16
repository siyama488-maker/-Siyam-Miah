import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "cyber-bg": "#070A14",
        "cyber-bg-2": "#0B1024",
        "cyber-card": "#0B1226",
        "cyber-blue": "#22d3ee",
        "cyber-green": "#22c55e",
      },
      backgroundImage: {
        "circuit-board":
          "radial-gradient(circle at 1px 1px, rgba(34,211,238,0.28) 1px, transparent 0)",
      },
      backgroundSize: {
        "circuit-size": "40px 40px",
      },
      boxShadow: {
        "neon-blue": "0 0 24px rgba(56, 189, 248, 0.42)",
        "neon-green": "0 0 24px rgba(34, 197, 94, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;

