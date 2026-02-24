/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#2563eb',
        positive: '#16a34a',
        alert: '#dc2626'
      },
      boxShadow: {
        card: '0 12px 30px -12px rgba(15, 23, 42, 0.18)'
      }
    }
  },
  plugins: []
};