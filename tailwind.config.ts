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
          white: '#FFFFFF',
          mint: '#F3FAF5',
          soft: '#E6F6EC',
          chip: '#DCFCE7',
          line: '#D8EAE0',
          'line-strong': '#B8DAC6',
          ink: '#0F1F17',
          muted: '#4A6356',
          dim: '#546E60',
          green: '#15803D',
          'green-hover': '#166534',
          'green-ink': '#166534',
          emerald: '#22C55E',
          teal: '#10B981',
        },
      },
      fontFamily: {
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        card: '20px',
        panel: '24px',
      },
      boxShadow: {
        sims: '0 14px 36px -18px rgba(15, 31, 23, 0.14)',
        btn: '0 6px 18px -8px rgba(15, 31, 23, 0.24)',
      },
    },
  },
  plugins: [],
} satisfies Config
