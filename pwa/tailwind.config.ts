import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#7C6AC4',
        'primary-dark': '#6557A8',
        secondary: '#5B8FA8',
        'accent-warm': '#C4A46A',
        bg: '#1A1B2E',
        surface: '#242538',
        border: '#3A3B52',
        'text-primary': '#E8E9F3',
        'text-secondary': '#9A9BB4',
        success: '#4CAF82',
        error: '#E07070',
        warning: '#E0B870',
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      borderRadius: { xl: '16px', '2xl': '24px' },
    },
  },
  plugins: [],
} satisfies Config
