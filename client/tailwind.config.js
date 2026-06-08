/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#E50914",
          hover: "#BF0A10",
        },
        surface: {
          DEFAULT: "#1A1A1A",
          light: "#2A2A2A",
          glass: "rgba(255,255,255,0.05)",
        },
        badge: "#F5C518",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
