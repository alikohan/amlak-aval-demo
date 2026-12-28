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
        navy: {
          DEFAULT: "#112847",
          50: "#eef3f9",
          100: "#d6e2f0",
          200: "#b0c7e2",
          600: "#1c3e6b",
          700: "#163257",
          800: "#112847",
          900: "#0b1b30",
        },
        gold: {
          DEFAULT: "#d7b88b",
          50: "#fbf8f3",
          100: "#f5ede0",
          200: "#ead9be",
          300: "#e0c8a4",
          400: "#d7b88b",
          500: "#c49e66",
          600: "#a68049",
          700: "#856336",
        },
        crimson: {
          DEFAULT: "#800808",
          50: "#fdf2f2",
          100: "#fbe2e2",
          600: "#991b1b",
          700: "#800808",
          800: "#660606",
        },
      },
      fontFamily: {
        sans: ["Vazirmatn", "Tahoma", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
