/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fredoka One"', 'cursive'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        pink: { neon: '#E91E8C' },
        cyan: { neon: '#00D4FF' },
        yellow: { neon: '#FFD700' },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        'float-slow': 'float 4s ease-in-out infinite',
        'float-slower': 'float 5s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px #E91E8C40' },
          '50%': { boxShadow: '0 0 40px #E91E8C80, 0 0 60px #00D4FF40' },
        },
      },
    },
  },
  plugins: [],
}
