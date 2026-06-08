import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--paper) / <alpha-value>)',
        paper2: 'rgb(var(--paper-2) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        seal: 'rgb(var(--seal) / <alpha-value>)',
        jade: 'rgb(var(--jade) / <alpha-value>)',
        amber: 'rgb(var(--amber) / <alpha-value>)',
      },
      fontFamily: {
        display: ['Rajdhani', 'DIN Alternate', 'Segoe UI', 'sans-serif'],
        body: ['Inter', 'Segoe UI', 'Microsoft YaHei', 'sans-serif'],
        mono: ['SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        imperial: '0 24px 70px rgb(0 0 0 / 0.42), 0 0 38px rgb(var(--seal) / 0.05)',
        insetPaper: 'inset 0 0 0 1px rgb(var(--line) / 0.7)',
      },
      backgroundImage: {
        'paper-grain': 'radial-gradient(circle at 78% 12%, rgb(var(--seal) / 0.14), transparent 28%), radial-gradient(circle at 18% 82%, rgb(var(--jade) / 0.08), transparent 32%), linear-gradient(135deg, rgb(var(--paper)) 0%, rgb(var(--paper-2)) 100%)',
      },
      animation: {
        'rise-in': 'rise-in 520ms ease both',
        'pulse-seal': 'pulse-seal 1.8s ease-in-out infinite',
      },
      keyframes: {
        'rise-in': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-seal': {
          '0%, 100%': { opacity: '0.42', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.18)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
