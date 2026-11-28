/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0a0c',
          900: '#0f0f12',
          850: '#141418',
          800: '#1a1a1f',
          700: '#222228',
          600: '#2d2d35',
          500: '#3a3a44',
        },
        lavender: {
          50: '#f4f1f9',
          100: '#e7dfef',
          200: '#cfc0de',
          300: '#b8a3d0',
          400: '#9a82bf',
          500: '#7e64a3',
          600: '#6a4f8a',
          700: '#563f70',
          800: '#423256',
          900: '#332744',
        },
        bone: {
          50: '#f6f5f2',
          100: '#eceae3',
          200: '#d4d1c8',
          300: '#a8a49b',
          400: '#7d7a72',
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'blink': 'blink 1.2s step-end infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
