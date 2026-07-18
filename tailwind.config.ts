import type { Config } from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}', './hooks/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#04050a',
        foreground: '#f7f8ff',
        card: '#0d1324',
        border: 'rgba(255,255,255,0.12)',
        primary: '#6ee7ff',
        secondary: '#8b5cf6',
        accent: '#22c55e',
        danger: '#f97316'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        glass: '0 20px 80px rgba(59,130,246,0.18)',
        glow: '0 0 0 1px rgba(255,255,255,.08), 0 30px 120px rgba(34,211,238,.15)'
      },
      backgroundImage: {
        aurora: 'radial-gradient(circle at top left, rgba(110,231,255,.22), transparent 32%), radial-gradient(circle at top right, rgba(139,92,246,.24), transparent 30%), radial-gradient(circle at bottom, rgba(34,197,94,.18), transparent 26%)'
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' }
        },
        pulseGlow: {
          '0%,100%': { boxShadow: '0 0 0 rgba(110,231,255,.1)' },
          '50%': { boxShadow: '0 0 35px rgba(110,231,255,.25)' }
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        pulseGlow: 'pulseGlow 4s ease-in-out infinite',
        marquee: 'marquee 18s linear infinite'
      }
    }
  },
  plugins: []
} satisfies Config;
