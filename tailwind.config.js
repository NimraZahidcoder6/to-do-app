/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F3F4FA',
        paper: '#FFFFFF',
        ink: '#1E2135',
        indigo: {
          50: '#EEF0FC',
          100: '#DCE0F9',
          200: '#B7C0F2',
          300: '#8D98E8',
          400: '#6672DD',
          500: '#4A54D1',
          600: '#3A3FB5',
          700: '#2E3390',
          800: '#242873',
          900: '#1C1F5A',
        },
        line: '#E2E4F0',
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(30, 33, 53, 0.05), 0 10px 28px -14px rgba(30, 33, 53, 0.18)',
      },
      keyframes: {
        pop: {
          '0%': { transform: 'scale(0.85)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        pop: 'pop 0.2s ease-out',
        fadeUp: 'fadeUp 0.25s ease-out',
      },
    },
  },
  plugins: [],
}