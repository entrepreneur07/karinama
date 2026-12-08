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
        /** Warm page canvas & surfaces (Zishta-style light golden cream) */
        kora: { DEFAULT: '#F7F0E6', dark: '#E8E1D4', muted: '#E0D8C8' },
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['var(--font-source-sans)', 'system-ui', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        label: ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.22em' }],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
    },
  },
  plugins: [],
};

export default config;