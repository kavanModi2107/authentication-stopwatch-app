/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Core surfaces — deep charcoal/navy, not pure black
        base: {
          950: '#080B14',
          900: '#0B1220',
          800: '#111827',
          700: '#1A2332',
        },
        // Signature accent gradient: cyan -> violet (precision / motion)
        accent: {
          cyan: '#22D3EE',
          violet: '#A78BFA',
        },
        // Functional colors for stopwatch controls
        go: '#34D399',
        stop: '#F87171',
        warn: '#FBBF24',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        glow: '0 0 40px -10px rgba(34, 211, 238, 0.5)',
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg, #22D3EE 0%, #A78BFA 100%)',
        'grad-radial-hero': 'radial-gradient(ellipse at top, rgba(34,211,238,0.15), transparent 60%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'tick': 'tick 1s steps(1) infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        tick: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
      },
    },
  },
  plugins: [],
};
