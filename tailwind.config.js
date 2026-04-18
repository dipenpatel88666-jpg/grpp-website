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
        green: {
          50:  '#E8F5E9',
          100: '#C8E6C9',
          200: '#A5D6A7',
          300: '#81C784',
          400: '#66BB6A',
          500: '#43A047',
          600: '#2E7D32',
          700: '#1B5E20',
          800: '#0F3D13',
          900: '#071F09',
        },
        ink: {
          DEFAULT: '#0F1F0F',
          2: '#2a3d2a',
          3: '#5a755a',
        }
      },
      fontFamily: {
        syne:  ['Syne', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 22s linear infinite',
        'marquee2': 'marquee2 22s linear infinite',
        'float': 'float 5s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'blink': 'blink 2s ease-in-out infinite',
      },
      keyframes: {
        marquee:  { '0%': { transform: 'translateX(0%)' },    '100%': { transform: 'translateX(-50%)' } },
        marquee2: { '0%': { transform: 'translateX(0%)' },    '100%': { transform: 'translateX(-50%)' } },
        float:    { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        blink:    { '0%,100%': { opacity: 1 },                 '50%': { opacity: 0.3 } },
      },
      backgroundImage: {
        'grid-green': "linear-gradient(rgba(46,125,50,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(46,125,50,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid': '60px 60px',
      }
    },
  },
  plugins: [],
}
