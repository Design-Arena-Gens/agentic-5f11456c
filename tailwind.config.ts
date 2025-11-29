import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Poppins'", "sans-serif"],
        body: ["'Inter'", "sans-serif"]
      },
      colors: {
        primary: "#d6ff41",
        ink: "#0f0f0f",
        "ink-soft": "#1a1a1a",
        "ink-muted": "#292929",
        accent: "#8d5bff"
      },
      backgroundImage: {
        noise: "linear-gradient(120deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 60%), radial-gradient(circle at top left, rgba(214,255,65,0.18), rgba(214,255,65,0) 60%)"
      }
    }
  },
  plugins: []
};

export default config;
