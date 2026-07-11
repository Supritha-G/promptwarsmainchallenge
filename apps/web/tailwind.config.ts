import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        monsoon: {
          50: '#f0f7ff',
          100: '#dcecff',
          200: '#bcdaff',
          300: '#8ec0ff',
          400: '#5a9fff',
          500: '#3178f0',
          600: '#215bd1',
          700: '#1c47a8',
          800: '#1c3c84',
          900: '#1b346b',
        },
      },
      boxShadow: {
        card: '0 1px 2px 0 rgb(15 23 42 / 0.04), 0 1px 6px -1px rgb(15 23 42 / 0.06)',
        floating: '0 12px 32px -8px rgb(15 23 42 / 0.18)',
      },
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};

export default config;
