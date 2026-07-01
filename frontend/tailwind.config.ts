import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#2F6B4F",
        sky: "#4FA9D9",
        sunrise: "#F59E42",
        cream: "#FAF8F5",
        slate: "#27313A",
      },
      borderRadius: {"3xl": "1.75rem"},
      boxShadow: {soft: "0 20px 60px rgba(39, 49, 58, 0.12)"},
    },
  },
  plugins: [],
};
export default config;
