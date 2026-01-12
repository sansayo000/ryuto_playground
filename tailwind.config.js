/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        fantasy: ['"Cinzel"', '"Shippori Mincho"', 'serif'],
        sans: ['"Inter"', '"Noto Sans JP"', 'sans-serif'],
      },
      colors: {
        'fantasy-blue': '#1e3a8a',
        'fantasy-gold': '#ffd700',
        'parchment': '#f4e4bc',
        'parchment-dark': '#d4c49c',
      },
    },
  },
  plugins: [],
}
