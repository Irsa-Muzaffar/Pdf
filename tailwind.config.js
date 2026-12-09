/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        brand: {
          50:  "#eef9ff",
          100: "#d8f1ff",
          200: "#b9e7ff",
          300: "#89d9ff",
          400: "#50c2ff",
          500: "#28a4fc",
          600: "#1286f1",
          700: "#0b6dde",
          800: "#1058b3",
          900: "#134c8d",
          950: "#0e2f5a",
        },
        accent: "#ff5c28",
      },
    },
  },
  plugins: [],
}
