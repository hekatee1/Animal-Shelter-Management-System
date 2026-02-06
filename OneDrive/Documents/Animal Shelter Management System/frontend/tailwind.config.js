/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#f87171',
          DEFAULT: '#b91c1c',
          dark: '#7f1d1d',
        },
        secondary: '#ffffff',
        accent: '#fed7d7',
      },
    },
  },
  plugins: [],
}

