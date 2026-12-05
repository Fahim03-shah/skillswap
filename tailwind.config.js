/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff8e6",
          100: "#ffefc2",
          200: "#ffdf85",
          300: "#ffc94a",
          400: "#fbb321",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#7c3a0a",
          900: "#3f1f06",
        },
        ink: "#1c1917",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
