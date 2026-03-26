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
          50:  '#f8e6e6',
          100: '#f1cccc',
          200: '#e39999',
          300: '#d56666',
          400: '#c73333',
          500: '#610505', // Your main brand color
          600: '#520404',
          700: '#440303',
          800: '#360202',
          900: '#280101',
        }
      }
    },
  },
  plugins: [],
}