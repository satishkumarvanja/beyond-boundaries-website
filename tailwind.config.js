/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#10233F',
          50: '#F0F4F8',
          100: '#D9E2EC',
          200: '#BCCCDC',
          300: '#9FB3C8',
          400: '#627D98',
          500: '#334E68',
          600: '#243B53',
          700: '#1B2E4B',
          800: '#14253F',
          900: '#10233F',
          950: '#0A1728',
        },
        offwhite: {
          DEFAULT: '#F7F6F2',
          paper: '#FBFBF9',
          warm: '#F4F2EB',
          darker: '#EFECE2',
        },
        gold: {
          DEFAULT: '#C7A66A',
          light: '#DFC699',
          muted: '#C7A66A',
          dark: '#9E7E45',
          deep: '#7A6031',
          50: '#FAF6ED',
        },
        charcoal: {
          DEFAULT: '#252A32',
          light: '#3D4450',
          muted: '#636B78',
          subtle: '#8C94A0',
        },
      },
      fontFamily: {
        serif: ['"DM Serif Display"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        'tightest': '-0.035em',
        'tighter': '-0.02em',
        'tight': '-0.01em',
        'wide-editorial': '0.08em',
        'widest-editorial': '0.14em',
      },
      lineHeight: {
        'editorial-tight': '1.08',
        'editorial-snug': '1.18',
      },
      boxShadow: {
        'editorial': '0 4px 20px -2px rgba(16, 35, 63, 0.04), 0 2px 6px -1px rgba(16, 35, 63, 0.02)',
        'editorial-hover': '0 20px 40px -15px rgba(16, 35, 63, 0.08), 0 0 1px 1px rgba(16, 35, 63, 0.03)',
        'editorial-elevated': '0 30px 60px -20px rgba(16, 35, 63, 0.12)',
        'gold-glow': '0 0 25px -5px rgba(199, 166, 106, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
