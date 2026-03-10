/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'shark-blue-light': '#E0F2FE',
        'shark-blue': '#0EA5E9',
        'shark-blue-dark': '#0369A1',
        'shark-yellow': '#FACC15',
        'shark-night': '#0F172A',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
