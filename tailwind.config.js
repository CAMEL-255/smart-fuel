/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#0D1214',
          900: '#13191B',
          850: '#182023',
          800: '#1E272B',
          700: '#2A363B',
        },
        alabaster: {
          50: '#FAFBF8',
          100: '#F4F5F0',
          200: '#E8EAE3',
          300: '#D6D9CE',
        },
        sage: {
          300: '#B5CFA0',
          400: '#9CC17E',
          500: '#7B9468',
          600: '#60774F',
          700: '#495C3C',
        },
        amberfuel: {
          300: '#F8D48B',
          400: '#F3C167',
          500: '#E6A445',
          600: '#C98527',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(to right, rgba(156, 193, 126, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(156, 193, 126, 0.06) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(to right, rgba(19, 25, 27, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(19, 25, 27, 0.05) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
