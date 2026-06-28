/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sabadell: {
          blue: '#006DFF',
          dark: '#003B7A',
          soft: '#EAF3FF',
        },
        ink: {
          DEFAULT: '#0F172A',
          muted: '#64748B',
        },
        surface: '#FFFFFF',
        canvas: '#F7F9FC',
        line: '#E2E8F0',
        accent: '#FFD43B',
        success: '#16A34A',
        warning: '#F59E0B',
        danger: '#DC2626',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 1px 3px rgba(15, 23, 42, 0.06)',
        cardhover: '0 4px 12px rgba(15, 23, 42, 0.08)',
        nav: '0 -1px 0 rgba(15, 23, 42, 0.06)',
        device: '0 30px 60px -20px rgba(15, 23, 42, 0.35)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
}
