/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        baton: {
          primary: '#5B4FE9',
          secondary: '#7B6FF0',
          accent: '#FF6B35',
          bg: '#F4F3FF',
        },
      },
    },
  },
  plugins: [],
}


