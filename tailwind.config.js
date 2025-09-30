/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#8B7355", // warm brown
          light: "#A89078",
          dark: "#6D5A43",
        },
        secondary: {
          DEFAULT: "#D2B48C", // tan/beige
          light: "#E6CCAA",
          dark: "#BEA17A",
        },
        neutral: {
          100: "#F5F5F0", // off-white/cream
          200: "#E8E6E1", // light beige
          300: "#D3CEC4", // medium beige
          800: "#423D33", // dark wood
          900: "#2C2925", // almost black
        },
        accent: {
          DEFAULT: "#5F7470", // sage green
          light: "#8A9E99",
          dark: "#3F4D4A",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },
      container: {
        center: true,
        padding: "1.5rem",
      },
    },
  },
  plugins: [],
};