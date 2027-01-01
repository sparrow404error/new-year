/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
          950: '#2e0a4a',
        },
        orchid: '#d946ef',
        blush: '#f9a8d4',
        silvermist: '#e5e7eb',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', '"Allura"', 'cursive'],
      },
      boxShadow: {
        glow: '0 0 30px rgba(192, 132, 252, 0.45), 0 0 60px rgba(147, 51, 234, 0.25)',
        'glow-strong': '0 0 40px rgba(216, 180, 254, 0.65), 0 0 90px rgba(168, 85, 247, 0.45)',
        'glow-pink': '0 0 35px rgba(249, 168, 212, 0.5), 0 0 70px rgba(192, 132, 252, 0.35)',
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        shimmer: 'shimmer 4s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.75', filter: 'drop-shadow(0 0 18px rgba(192,132,252,0.55))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 34px rgba(233,213,255,0.9))' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
};
