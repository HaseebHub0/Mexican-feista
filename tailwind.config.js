/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        amatic: ['Amatic SC', 'cursive'],
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: '#FF8C42',
        'primary-hover': '#FF7A2B',
        secondary: {
          DEFAULT: '#008C45', // Mexican green
          dark: '#006633',
          light: '#00A650'
        },
        accent: {
          DEFAULT: '#F4C430', // Mexican gold
          dark: '#DAA520',
          light: '#FFD700'
        },
        neutral: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        }
      },
    },
  },
  plugins: [],
} 