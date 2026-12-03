/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    fontFamily: {
      poppins: ["var(--font-poppins)", "Poppins", "sans-serif"],
    },
    screens: {
      xxxs: "320px",

      xxs: "375px",

      xsm: "425px",

      sm: "640px",

      md: "768px",

      lg: "1024px",

      xl: "1280px",

      xxl: "1440px",

      xxxl: "1600px",

      "4xl": "1700px",
    },
    extend: {
      colors: {
        ersPrimary: "#26AFED",
        erssecondary: "#2e66f6",
        ers: {
          navy: "#050b1f",
          deep: "#071233",
          "hero-glow": "#0f2f78",
          ink: "#0b1530",
          text: "#1f2a44",
          muted: "#5b6b86",
          "muted-dark": "#9fb3d9",
          blue: "#2e66f6",
          cyan: "#26afed",
          light: "#f6f8fc",
          soft: "#eef3fb",
          border: "#e3e9f3",
        },
      },
      boxShadow: {
        "ers-card":
          "0 1px 0 rgba(11, 21, 48, 0.04), 0 18px 40px rgba(30, 60, 140, 0.08)",
      },
      borderRadius: {
        ers: "20px",
      },
      backgroundImage: {
        "ers-grad": "linear-gradient(90deg, #2e66f6, #26afed)",
      },
    },
  },
  plugins: [],
};
