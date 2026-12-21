import type { Config } from 'tailwindcss';

/* ArenalQ sharp-edge theme.
   primary = signal orange, secondary = amber, danger = brick red, accent = paper.
   Flat solid color only; radius is 0 everywhere (enforced in globals.css). */
export default {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}', './hooks/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#F7F0EC',
        foreground: '#141210',
        card: '#FFFFFF',
        border: 'rgba(20,18,16,0.14)',
        primary: '#C1272D',
        secondary: '#7F1D1D',
        accent: '#44403C',
        danger: '#FF4D00'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Archivo', 'Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      boxShadow: {
        hard: '8px 8px 0 0 #ff4d00',
        'hard-sm': '4px 4px 0 0 #ff4d00'
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        marquee: 'marquee 18s linear infinite'
      }
    }
  },
  plugins: []
} satisfies Config;
