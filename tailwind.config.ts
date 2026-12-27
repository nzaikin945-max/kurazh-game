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
        blush: {
          DEFAULT: '#FFF9FB',
          soft: '#FDECF2',
          wash: '#FFF2F6',
          border: '#F4D5E0',
        },
        berry: {
          DEFAULT: '#D81B60',
          hover: '#BE1250',
          deep: '#9F1243',
          soft: '#FCE4EC',
        },
        plum: {
          ink: '#1B1018',
          secondary: '#6B5865',
          muted: '#9B8895',
          night: '#1E1020',
          'night-soft': '#2B182E',
        },
        him: {
          bg: '#F2F7FF',
          border: '#C5DBFF',
          accent: '#2563EB',
        },
        her: {
          bg: '#FFF0F5',
          border: '#FBCFE8',
          accent: '#D81B60',
        },
        both: {
          bg: '#FFF6EE',
          border: '#FED7AA',
          accent: '#EA580C',
        },
        tip: {
          bg: '#FFF8E7',
          border: '#FDE68A',
          ink: '#5C3D0E',
        },
      },
      fontFamily: {
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        card: '24px',
        panel: '28px',
      },
      boxShadow: {
        berry: '0 22px 54px -18px rgba(216, 27, 96, 0.16)',
        'berry-soft': '0 14px 36px -14px rgba(216, 27, 96, 0.12)',
        'blue-soft': '0 14px 36px -14px rgba(37, 99, 235, 0.14)',
        'card-float': '0 24px 60px -22px rgba(27, 16, 24, 0.14)',
      },
    },
  },
  plugins: [],
} satisfies Config
