import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#4D7C0F",
        "primary-light": "#BEF264",
        accent: "#F97316",
        "bg-main": "#F7FEE7",
        "text-primary": "#365314",
      },
    },
  },
  plugins: [],
};
export default config;
