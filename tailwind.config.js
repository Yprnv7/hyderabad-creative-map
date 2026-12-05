/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Nunito"', 'sans-serif'],
      },
      colors: {
        canvas: '#EBF3FA',
        surface: '#FFFFFF',
        'powder-blue': {
          DEFAULT: '#90CDF4',
          50: '#F0F7FD',
          100: '#EBF3FA',
          200: '#D0E4F2',
          300: '#BEE3F8',
          400: '#90CDF4',
          500: '#63B3ED',
          600: '#4299E1',
          700: '#3182CE',
        },
        vertical: {
          creative: '#A855F7',
          hospitality: '#EC4899',
          culture: '#10B981',
        }
      },
      boxShadow: {
        '2xs': '0 1px 2px 0 rgba(15, 23, 42, 0.04)',
        'soft-sm': '0 1px 3px rgba(15, 23, 42, 0.04), 0 1px 2px rgba(15, 23, 42, 0.02)',
        'soft-md': '0 4px 16px -2px rgba(15, 23, 42, 0.08), 0 2px 6px -1px rgba(15, 23, 42, 0.04)',
        'soft-lg': '0 10px 25px -3px rgba(15, 23, 42, 0.1), 0 4px 10px -2px rgba(15, 23, 42, 0.04)',
      }
    },
  },
  plugins: [],
}
