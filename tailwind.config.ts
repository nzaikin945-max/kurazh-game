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
        obsidian: '#09090B',
        surface: '#141418',
        'surface-elevated': '#1B1B21',
        crimson: {
          DEFAULT: '#E11D48',
          hover: '#BE123C',
          active: '#9F1239',
          text: '#F43F5E',
        },
        amber: {
          kurazh: '#F59E0B',
          bright: '#FBBF24',
        },
        him: {
          ink: '#E4E4E7',
          accent: '#A1A1AA',
          surface: '#18181D',
        },
        her: {
          ink: '#FFE4E6',
          accent: '#FB7185',
          surface: '#2A0A14',
        },
        ink: {
          primary: '#FAFAFA',
          secondary: '#A1A1AA',
          muted: '#8A8A94',
        },
      },
      fontFamily: {
        display: ['"Unbounded"', 'system-ui', 'sans-serif'],
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        card: '20px',
        panel: '24px',
      },
      boxShadow: {
        floating: '0 24px 60px -16px rgba(0, 0, 0, 0.72)',
      },
    },
  },
  plugins: [],
} satisfies Config
