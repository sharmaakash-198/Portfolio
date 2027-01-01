/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { die: '#12081f', gold: '#f4c95d' },
      fontFamily: { sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
