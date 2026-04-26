/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
      },
      colors: {
        purple: {
          vivek: '#7b2fff',
        },
        cyan: {
          vivek: '#00c3ff',
        },
        bg: '#0b0b1e',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(3deg)' },
        },
        pulse2: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.6)' },
        },
        gradShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        fadeInDown: {
          from: { opacity: '0', transform: 'translateY(-16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        dividerMorph: {
          '0%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
          '40%': { transform: 'scale(1.3) rotate(15deg)', opacity: '0.6' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        ballBounce: {
          '0%': { right: '-40px', transform: 'translateY(-50%) scale(1)', opacity: '1' },
          '9%': { right: '8vw', transform: 'translateY(calc(-50% - 52px)) scale(0.95)' },
          '18%': { right: '18vw', transform: 'translateY(-50%) scale(1.05)' },
          '28%': { right: '29vw', transform: 'translateY(calc(-50% - 66px)) scale(0.9)' },
          '38%': { right: '38vw', transform: 'translateY(-50%) scale(1.08)' },
          '48%': { right: '44vw', transform: 'translateY(calc(-50% - 42px)) scale(0.93)' },
          '57%': { right: '48vw', transform: 'translateY(-50%) scale(1.05)' },
          '66%': { right: '50vw', transform: 'translateY(calc(-50% - 25px)) scale(0.96)' },
          '74%': { right: '51vw', transform: 'translateY(-50%) scale(1.02)' },
          '82%': { right: '51.5vw', transform: 'translateY(calc(-50% - 12px)) scale(0.98)' },
          '88%': { right: '51.8vw', transform: 'translateY(-50%) scale(1.0)', opacity: '1' },
          '94%': { right: '51.8vw', transform: 'translateY(-50%) scale(1.8)', opacity: '0.6' },
          '100%': { right: '51.8vw', transform: 'translateY(-50%) scale(0.05)', opacity: '0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulse2: 'pulse2 2s infinite',
        gradShift: 'gradShift 4s ease infinite',
        fadeInDown: 'fadeInDown 0.6s cubic-bezier(0.4,0,0.2,1) both',
        dividerMorph: 'dividerMorph 0.45s cubic-bezier(0.4,0,0.2,1) forwards',
        ballBounce: 'ballBounce 1.35s cubic-bezier(0.4,0,0.4,1) forwards',
      },
      backgroundSize: {
        '200': '200%',
      },
    },
  },
  plugins: [],
}
