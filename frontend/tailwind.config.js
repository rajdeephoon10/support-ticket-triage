/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#05131f",
        panel: "#0e2233",
        accent: "#f59e0b",
        signal: "#34d399",
      },
      fontFamily: {
        display: ["'Avenir Next Demi Bold'", "'Avenir Next'", "'Segoe UI Semibold'", "sans-serif"],
        body: ["'Avenir Next'", "'Segoe UI'", "sans-serif"],
      },
      boxShadow: {
        glow: "0 30px 80px rgba(14, 165, 233, 0.18)",
      },
    },
  },
  plugins: [],
};
