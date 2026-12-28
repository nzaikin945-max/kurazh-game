import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './app/index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        sims: {
          canvas: '#FAFDFB',
          white: '#FFFFFF',
          mint: '#F1F7F3',
          soft: '#E6F4EC',
          chip: '#DCF2E5',
          line: '#D9E6DF',
          'line-strong': '#BDD5C7',
          ink: '#0F1F17',
          muted: '#465E52',
          dim: '#5A7265',
          green: '#15803D',
          'green-hover': '#166534',
          'green-ink': '#166534',
          emerald: '#15803D',
          teal: '#15803D',
        },
      },
      fontFamily: {
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        control: '10px',
        card: '16px',
        panel: '20px',
      },
      boxShadow: {
        sims: '0 10px 28px -18px rgba(15, 31, 23, 0.14)',
        btn: '0 1px 2px rgba(15, 31, 23, 0.08)',
      },
    },
  },
  plugins: [],
} satisfies Config
