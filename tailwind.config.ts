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
        canvas: '#0C0C0E',
        surface: '#151518',
        'surface-elevated': '#1C1C20',
        wine: {
          DEFAULT: '#B91C3C',
          hover: '#A01733',
          active: '#8A122B',
          muted: '#E46B84',
        },
        ink: {
          primary: '#F5F5F7',
          secondary: '#8E8E93',
          subtle: '#636368',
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
    },
  },
  plugins: [],
} satisfies Config
