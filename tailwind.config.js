/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        portal: {
          green: '#39FF14',
          'green-dim': '#0a3a0a',
          cyan: '#4FC3F7',
          pink: '#E040FB',
          purple: '#7C4DFF',
          yellow: '#FFD54F',
          orange: '#FF6D00',
        },
        rick: {
          blue: '#4FC3F7',
          green: '#39FF14',
          grey: '#90A4AE',
          yellow: '#FFD54F',
        },
        space: {
          900: '#0a1a0a',
          800: '#0f2a0f',
          700: '#1a3a1a',
        }
      },
      fontFamily: {
        meme: ['Impact', 'Bebas Neue', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'portal-spin': 'portalSpin 8s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'glitch': 'glitch 0.3s ease-in-out',
        'particle': 'particle 3s ease-in-out infinite',
        'shake': 'shake 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'burp': 'rickBurp 4s ease-in-out infinite',
        'schwifty': 'schwifty 0.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        portalSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #39FF14, 0 0 10px #39FF14' },
          '100%': { boxShadow: '0 0 20px #39FF14, 0 0 40px #39FF14' },
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(2px, -2px)' },
          '60%': { transform: 'translate(-1px, -1px)' },
          '80%': { transform: 'translate(1px, 1px)' },
        },
        particle: {
          '0%': { transform: 'translateY(100vh) scale(0)', opacity: 0 },
          '50%': { opacity: 1 },
          '100%': { transform: 'translateY(-100vh) scale(1)', opacity: 0 },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-4px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(4px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        rickBurp: {
          '0%, 90%, 100%': { transform: 'scale(1)' },
          '92%': { transform: 'scale(1.15)' },
          '94%': { transform: 'scale(1)' },
          '96%': { transform: 'scale(1.08)' },
          '98%': { transform: 'scale(1)' },
        },
        schwifty: {
          '0%, 100%': { transform: 'rotate(-3deg) scale(1)' },
          '25%': { transform: 'rotate(3deg) scale(1.05)' },
          '50%': { transform: 'rotate(-4deg) scale(0.97)' },
          '75%': { transform: 'rotate(4deg) scale(1.03)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
