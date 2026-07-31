/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ember: {
          950: '#080605',
          900: '#120D0A',
          800: '#1F1713',
          700: '#2E221C',
          600: '#4A372E',
        },
        gold: {
          400: '#FFD055',
          500: '#FFB800',
          600: '#E6A100',
        },
        flame: {
          500: '#FF5500',
          600: '#DD4400',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glow-gold': '0 0 25px rgba(255, 184, 0, 0.35)',
        'glow-flame': '0 0 30px rgba(255, 85, 0, 0.4)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'radial-ember': 'radial-gradient(circle at 50% 30%, rgba(255, 136, 0, 0.15), transparent 70%)',
      }
    },
  },
  plugins: [],
}
