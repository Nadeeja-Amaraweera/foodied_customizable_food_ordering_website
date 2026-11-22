/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#0F1710',
          bg: '#0F1710',
          secondary: '#162319',
          card: '#162319',
          surface: '#162319',
          elevated: '#1D2E21',
          accent: '#A3E635',
          accentHover: '#BEF264',
          cream: '#F7F4EB',
          sage: 'rgba(240, 245, 240, 0.75)',
          amber: '#F59E0B',
          text: '#F7F4EB',
          textSecondary: '#D6D3D1',
          textMuted: '#A8A29E',
          border: 'rgba(255, 255, 255, 0.10)',
          borderHover: 'rgba(255, 255, 255, 0.20)',
          glow: 'rgba(163, 230, 53, 0.15)',
        },
        primary: {
          DEFAULT: '#8BC849',
          hover: '#A0D65B',
          light: '#293728',
          50: '#F4F9EE',
          100: '#E8F3DC',
          500: '#8BC849',
          600: '#7CB342',
          700: '#689F38',
        },
        secondary: {
          DEFAULT: '#A0D65B',
          hover: '#8BC849',
          light: '#202F1D',
        },
        accent: {
          DEFAULT: '#8BC849',
          hover: '#A0D65B',
          light: '#293728',
        },
        admin: {
          dark: '#141E13',
          darkNavy: '#1B2819',
          darkCard: '#202F1D',
          light: '#293728',
          pageBg: '#1B2819',
          card: '#202F1D',
          border: 'rgba(255, 255, 255, 0.12)',
          textDark: '#FFFFFF',
          textMuted: '#929D91',
          success: '#8BC849',
          warning: '#FFB703',
          danger: '#EF476F',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft-sm': '0 2px 8px -2px rgba(0, 0, 0, 0.3), 0 1px 4px -1px rgba(0, 0, 0, 0.2)',
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.4), 0 2px 6px -1px rgba(0, 0, 0, 0.3)',
        'soft-lg': '0 10px 30px -5px rgba(0, 0, 0, 0.5), 0 4px 12px -2px rgba(0, 0, 0, 0.4)',
        'glow-primary': '0 4px 24px -2px rgba(139, 200, 73, 0.25)',
        'glow-green': '0 4px 24px -2px rgba(139, 200, 73, 0.35)',
        'forest-card': '0 10px 30px -5px rgba(0, 0, 0, 0.35)',
      },
      borderRadius: {
        'xl': '14px',
        '2xl': '16px',
        '3xl': '20px',
        '4xl': '24px',
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: []
};
