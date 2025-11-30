module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        lux: ['"Playfair Display"', "serif"],
        sans: ['"Inter"', "sans-serif"]
      },
      colors: {
        cream: "#f6f1e7",
        gold: "#c59d5f",
        dark: "#2f2f2f"
      }
    },
  },
  plugins: [],
};
