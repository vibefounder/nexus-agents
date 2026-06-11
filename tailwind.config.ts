import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Cormorant Garamond", "Georgia", "serif"]
      },
      colors: {
        ink: "#050506",
        smoke: "#111215",
        line: "rgba(255,255,255,0.16)",
        platinum: "#f7f3ea",
        muted: "#9b9a96",
        signal: "#4f66ff",
        amber: "#d4b679"
      }
    }
  },
  plugins: []
};

export default config;
