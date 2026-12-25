/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#006B60",
          dark: "#00574E",
          light: "#EFFAF6",
          border: "#B0DED4",
        },
        ink: "#102F35",
        line: "#DCE6E6",
        background: "#F5F8F8",
        muted: "#52696F",
        status: {
          positive: {
            bg: "#DCF6EF",
            text: "#00574E",
          },
          review: {
            bg: "#FFF1D9",
            text: "#924408",
          },
          neutral: {
            bg: "#F5F8F8",
            text: "#52696F",
          },
          info: {
            bg: "#E7F1FF",
            text: "#2A568D",
          },
          danger: {
            bg: "#FFE9EB",
            text: "#AA3141",
          },
        },
        avatar: {
          bg: "#F0EBFF",
          text: "#6250A4",
        },
        hero: "#CBF4EB",
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
      },
      borderRadius: {
        button: "13px",
        hero: "28px",
      },
    },
  },
  plugins: [],
};
