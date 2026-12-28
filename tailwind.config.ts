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
          bg: '#0F141A',
          surface: '#171E27',
          elevated: '#1E2733',
          line: 'rgba(255, 255, 255, 0.09)',
          'line-strong': 'rgba(255, 255, 255, 0.16)',
          ink: '#F3F6FA',
          muted: '#94A3B8',
          dim: '#64748B',
          emerald: '#22C55E',
          'emerald-hover': '#16A34A',
          'emerald-deep': '#15803D',
          'emerald-ink': '#052E16',
          cyan: '#38BDF8',
          amber: '#F97316',
          gold: '#F59E0B',
        },
      },
      fontFamily: {
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        card: '20px',
        panel: '24px',
      },
      boxShadow: {
        sims: '0 18px 44px -18px rgba(0, 0, 0, 0.55)',
        emerald: '0 10px 26px -10px rgba(34, 197, 94, 0.45)',
        cyan: '0 10px 24px -10px rgba(56, 189, 248, 0.35)',
      },
    },
  },
  plugins: [],
} satisfies Config
