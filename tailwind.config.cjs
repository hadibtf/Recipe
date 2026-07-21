/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cream': {
          50: '#FFF9F2',
          100: '#FFF1DE',
        },
        'orange': {
          500: '#F1873D',
          700: '#C9631E',
        },
        'espresso': {
          900: '#4A3226',
        },
      },
      fontFamily: {
        display: ['Fredoka', 'sans-serif'],
        body: ['Nunito Sans', 'sans-serif'],
      },
      borderRadius: {
        blob: '2.5rem 2rem 3rem 2rem / 2rem 3rem 2rem 2.5rem',
      },
      boxShadow: {
        soft: '0 12px 28px -10px rgba(241, 135, 61, 0.25)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'cross-fade': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        rise: 'rise 180ms ease-out',
        'cross-fade': 'cross-fade 150ms ease-out',
      },
    },
  },
  plugins: [],
};