import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAFAF7',
        ink: '#17130F',
        marigold: { DEFAULT: '#E8A33D', dark: '#C3822A' },
        teal: { DEFAULT: '#0F6E5C', dark: '#0B5447' },
        clay: '#C4472E',
        line: '#E4E1D8',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'ui-serif', 'serif'],
        sans: ['var(--font-plex)', 'ui-sans-serif', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
