import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F1EEE8',
          soft: '#E6E1D7',
          card: '#F7F5F0',
        },
        teal: {
          deep: '#0E4F4A',
          dark: '#0A3C38',
          950: '#062724',
        },
        peach: {
          DEFAULT: '#F5B69E',
          soft: '#FAE0D5',
        },
        eyellow: {
          DEFAULT: '#F5E500',
          hover: '#E2D300',
        },
      },
      fontFamily: {
        display: ['var(--font-oswald)', 'sans-serif'],
        sans: ['var(--font-manrope)', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};

export default config;
