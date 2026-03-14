/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#051a4a",
          cyan: "#2bd4ff",
          blue: "#3388ff",
          pink: "#ff4da6",
          violet: "#b84dff",
        },
      },
      fontFamily: {
        sans: ["Google Sans Flex", "sans-serif"],
      },
    },
  },
  plugins: [],
};
