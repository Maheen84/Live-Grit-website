/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00B4D8', // Teal
          dark: '#0096C7',
        },
        accent: {
          DEFAULT: '#7BC043', // Green
          dark: '#68A338',    
        },
        navy: {
          DEFAULT: '#1A1A2E',
          light: '#23233D'
        },
        offwhite: '#F8F9FA'
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
