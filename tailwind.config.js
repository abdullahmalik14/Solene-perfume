/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
        serif: ["Fraunces", "Georgia", "serif"],
        display: ["Anton", "Impact", "sans-serif"],
      },
      colors: {
        cream: "#F4EFE8",
        ink: "#2A1A17",
        oxblood: "#5E1A1D",
        gold: "#C9A35A",
      },
    },
  },
  plugins: [],
};
