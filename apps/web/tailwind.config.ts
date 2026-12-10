import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        /** Page canvas & dark UI surfaces (Karinama Way — kn-bg) */
        void: {
          DEFAULT: '#140e0b',
          soft: '#1a120e',
        },
        /** Primary copy on dark canvas (kn-cream / kn-muted) */
        ink: {
          DEFAULT: '#e5d5ad',
          muted: '#b5aa9a',
          faint: '#9a8f82',
        },
        /**
         * Legacy names — mapped to dark theme (same as Karinama Way).
         * kora = canvas; obsidian = void for backgrounds; ink for body text via utilities.
         */
        obsidian: {
          DEFAULT: '#140e0b',
          soft: '#1a120e',
        },
        kora: {
          DEFAULT: '#140e0b',
          dark: '#1a120e',
          muted: '#221912',
        },
        brass: {
          DEFAULT: '#c19f6e',
          dark: '#b18757',
          light: '#e5d5ad',
        },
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