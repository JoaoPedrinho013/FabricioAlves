/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: '#eef8fb',
          100: '#d6eef5',
          500: '#2f8fb2',
          700: '#246d88',
          900: '#153d4d',
        },
        garden: {
          50: '#edf9f1',
          100: '#d5f0df',
          500: '#4ba96d',
          700: '#327a4b',
        },
        ink: '#1a2a33',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(21, 61, 77, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
