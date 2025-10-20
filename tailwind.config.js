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
          50: '#eef6ff',
          100: '#dbeeff',
          200: '#bbdeff',
          300: '#8ccbff',
          400: '#57aeff',
          500: '#2e8cff',
          600: '#1173d4',
          700: '#0d5aa9',
          800: '#0f4b8b',
          900: '#124071',
          950: '#0a2744',
        }
      },
      fontFamily: {
        'manrope': ['Manrope', 'sans-serif'],
        'noto': ['Noto Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
