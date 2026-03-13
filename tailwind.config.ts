import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        point: {
          DEFAULT: "#1F8CE6",
        },
        background: {
          DEFAULT: "#FFFFFF",
          light: "#F5F5F5",
        },
        text: {
          DEFAULT: "#1F1F1F",
          dark: "#000000",
          gray: "#666666",
        },
      },
      borderRadius: {
        lg: "0.5rem",
      },
    },
  },
  plugins: [],
};
export default config;

