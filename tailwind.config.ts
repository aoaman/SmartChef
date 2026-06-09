import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        basil: {
          50: "#f2f8f2",
          100: "#ddeedd",
          500: "#3f8f52",
          700: "#28643a",
          900: "#173820"
        },
        tomato: {
          100: "#ffe1d9",
          500: "#e4583e",
          700: "#ad3224"
        },
        steel: {
          50: "#f8fafc",
          100: "#eef2f7",
          200: "#d8e0ea",
          500: "#64748b",
          700: "#334155",
          900: "#101827"
        }
      },
      boxShadow: {
        soft: "0 16px 40px rgba(15, 23, 42, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
