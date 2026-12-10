/** @type {import('tailwindcss').Config} */
function themeColor(name) {
  return `rgb(var(--color-${name}) / <alpha-value>)`;
}

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: themeColor('ink-950'),
          900: themeColor('ink-900'),
          850: themeColor('ink-850'),
          800: themeColor('ink-800'),
          700: themeColor('ink-700'),
          600: themeColor('ink-600'),
          500: themeColor('ink-500'),
        },
        lavender: {
          50: themeColor('lavender-50'),
          100: themeColor('lavender-100'),
          200: themeColor('lavender-200'),
          300: themeColor('lavender-300'),
          400: themeColor('lavender-400'),
          500: themeColor('lavender-500'),
          600: themeColor('lavender-600'),
          700: themeColor('lavender-700'),
          800: themeColor('lavender-800'),
          900: themeColor('lavender-900'),
        },
        bone: {
          50: themeColor('bone-50'),
          100: themeColor('bone-100'),
          200: themeColor('bone-200'),
          300: themeColor('bone-300'),
          400: themeColor('bone-400'),
        },
        /* Project-accent families: only the plain-text shade needs to flip
           per theme (it's used without an opacity modifier, so it must stay
           readable on its own). The low-opacity border/bg/glow uses of these
           families keep Tailwind's built-in defaults unchanged. */
        sky: { 200: themeColor('sky-200') },
        emerald: { 200: themeColor('emerald-200'), 300: themeColor('emerald-300') },
        amber: { 200: themeColor('amber-200') },
        rose: { 200: themeColor('rose-200') },
        cyan: { 200: themeColor('cyan-200') },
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
