/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#d8552a',
          deep: '#993b1c',
        },
        ink: {
          DEFAULT: '#171b1a',
          soft: '#1f2624',
          muted: '#3d4543',
        },
      },
      fontFamily: {
        sans: ['Geoform', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        leaf: '1.5rem 0 1.5rem 0',
        'leaf-md': '1.25rem 0 1.25rem 0',
        'leaf-sm': '0.75rem 0 0.75rem 0',
      },
      transitionTimingFunction: {
        fluid: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
