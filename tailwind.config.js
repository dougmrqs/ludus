/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'roman-gold': '#D4AF37',
        'roman-red': '#CC5500',
        'roman-marble': '#F5F5DC',
        'arena-sand': '#C19A6B',
      },
      fontFamily: {
        'roman': ['Trajan Pro', 'serif'],
      }
    },
  },
  plugins: [],
}
