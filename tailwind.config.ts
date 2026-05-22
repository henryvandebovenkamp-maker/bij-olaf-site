import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './modules/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fdfbf8',
          100: '#faf7f2',
          200: '#f5ede0',
          300: '#eddbc8',
        },
        blush: {
          DEFAULT: '#ffe0e0',
          dark: '#f5c8c8',
          light: '#fff0f0',
        },
        lemon: {
          DEFAULT: '#ffffe0',
          dark: '#f0f0c0',
        },
        sand: {
          DEFAULT: '#e0e0c0',
          dark: '#c8c8a8',
          light: '#ededda',
        },
        sage: {
          DEFAULT: '#a0a080',
          light: '#c0c0a0',
          dark: '#808060',
          deeper: '#606045',
        },
        warm: {
          50: '#fdf8f3',
          100: '#f8efe3',
          200: '#ead8c0',
          300: '#d4b896',
          400: '#b8916a',
          500: '#8b6545',
          600: '#6d4e32',
          700: '#5c3d28',
          800: '#3d2810',
          900: '#1e1208',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.9s ease-out forwards',
        'fade-in': 'fadeIn 1.2s ease-out forwards',
        'fade-left': 'fadeLeft 0.9s ease-out forwards',
        'fade-right': 'fadeRight 0.9s ease-out forwards',
        'scale-in': 'scaleIn 0.8s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeLeft: {
          '0%': { opacity: '0', transform: 'translateX(-24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeRight: {
          '0%': { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.94)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
