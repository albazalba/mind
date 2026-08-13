import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./features/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F3EFE6",
          2: "#E9E3D6",
          3: "#DDD6C6",
        },
        ink: {
          DEFAULT: "#161513",
          2: "#3C3933",
          3: "#6E685E",
          4: "#9A9387",
        },
        forest: "#2C3D34",
        bronze: "#8A6A45",
        rule: "#D4CDBF",
        danger: "#7A3333",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightish: "-0.02em",
      },
    },
  },
  plugins: [],
};

export default config;
