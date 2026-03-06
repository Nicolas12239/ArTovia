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
        background: "var(--background)",
        foreground: "var(--foreground)",
        artovia: {
          offwhite: "#F5F5F0",
          black: "#0A0A0A",
          beige: "#D9C5B2",
          purple: "#5E2A84",
        }
      },
    },
  },
  plugins: [],
};
export default config;
