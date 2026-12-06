import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        obsidian: { DEFAULT: '#111111', soft: '#181818' },
        brass: {
          DEFAULT: '#C89D66',
          dark: '#B88B52',
          light: '#E8D4A8',
        },
        kora: { DEFAULT: '#F4EFE6', dark: '#E8E0D4' },
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
    },
  },
  plugins: [],
};

export default config;