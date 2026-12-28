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
          canvas: '#FCF9FB',
          white: '#FFFFFF',
          mint: '#F6F2F5',
          soft: '#FBE9EF',
          chip: '#F6D7E1',
          line: '#E7DFE5',
          'line-strong': '#D1C4CE',
          ink: '#201A2B',
          muted: '#554C60',
          dim: '#5D5367',
          green: '#B3164F',
          'green-hover': '#8F0F3E',
          'green-ink': '#941142',
          emerald: '#B3164F',
          teal: '#B3164F',
        },
      },
      fontFamily: {
        sans: ['"Golos Text"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Yeseva One"', 'Georgia', 'serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        hand: ['"Caveat"', 'cursive'],
      },
      borderRadius: {
        control: '10px',
        card: '16px',
        panel: '20px',
      },
      boxShadow: {
        sims: '0 14px 36px -22px rgba(32, 26, 43, 0.22)',
        btn: '0 1px 2px rgba(32, 26, 43, 0.1)',
      },
    },
  },
  plugins: [],
} satisfies Config
