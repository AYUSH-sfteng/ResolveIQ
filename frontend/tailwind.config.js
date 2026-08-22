/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F2F9F5',
          100: '#E2F2E9',
          200: '#C3E4D2',
          600: '#2D6A4F',
          800: '#1B4332', // Official Brand Forest Green (30%)
          900: '#0F291E',
        },
        amberAccent: {
          500: '#F59E0B',
          600: '#D97706', // Official Accent Warm Amber (10%)
          700: '#B45309',
        },
        surface: {
          light: '#FAF9F6', // Official Warm Off-White (60%)
          dark: '#14201A',   // Official Green-tinted Charcoal
          cardDark: '#1C2B22',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
