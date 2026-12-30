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
        chocolate: {
          DEFAULT: "#552014",
          deep: "#3D160D",
          soft: "#6E2E1F",
        },
        brand: {
          orange: "#DD7D20",
          "orange-dark": "#C26A16",
          yellow: "#F9AC37",
          cream: "#FDE2C5",
          "light-cream": "#FFF4E6",
          tan: "#E7B583",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-nunito)", "system-ui", "sans-serif"],
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"],
        hand: ["var(--font-caveat)", "cursive"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(85, 32, 20, 0.14)",
        "card-hover": "0 18px 40px -14px rgba(85, 32, 20, 0.22)",
        soft: "0 6px 20px -6px rgba(85, 32, 20, 0.10)",
      },
      borderRadius: {
        diary: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
