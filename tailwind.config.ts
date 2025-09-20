import type { Config } from "tailwindcss";
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0B1B2B",
        navyDark: "#0A1522",
        heart: "#E03A3A",
        sunset: "#FF8A3D",
        glow: "#FFA94D",
        sand: "#F4C38F",
        slate: "#8DA2B5"
      }
    }
  },
  plugins: []
};
export default config;
