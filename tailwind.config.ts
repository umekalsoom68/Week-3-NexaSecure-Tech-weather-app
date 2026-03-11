import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
      },
      colors: {
        purple: { DEFAULT: '#7b2fff', light: '#a855f7' },
        pink:   { DEFAULT: '#ec4899' },
        cyan:   { DEFAULT: '#06b6d4' },
        amber:  { DEFAULT: '#fbbf24' },
        green:  { DEFAULT: '#10b981' },
        rose:   { DEFAULT: '#f43f5e' },
      },
      animation: {
        'float': 'float 3.5s ease-in-out infinite',
        'pulse-dot': 'pulseDot 1.5s ease-in-out infinite',
        'bounce-dot': 'bounceDot 0.8s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(-4deg)' },
          '50%': { transform: 'translateY(-14px) rotate(4deg)' },
        },
        pulseDot: {
          '0%,100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(16,185,129,0.5)' },
          '50%': { opacity: '0.7', boxShadow: '0 0 0 6px rgba(16,185,129,0)' },
        },
        bounceDot: {
          '0%': { transform: 'translateY(0)', opacity: '0.4' },
          '100%': { transform: 'translateY(-14px)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
export default config
