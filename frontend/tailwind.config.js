/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          light: '#1a4a3e',
          DEFAULT: '#0a2e24',
          dark: '#051f18',
        },
        cream: {
          light: '#ffffff',
          DEFAULT: '#fdfcf0',
          dark: '#eceada',
        },
        sage: {
          DEFAULT: '#d4d9af',
        }
      }
    },
  },
  plugins: [],
}
