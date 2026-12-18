export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { bn: ['"Hind Siliguri"', '"Noto Sans Bengali"', 'sans-serif'] },
      colors: {
        brand: { 50: '#f1faf4', 100: '#dcf2e3', 600: '#0f7a4d', 700: '#0b6140', 800: '#084a32' },
        amber2: { 50: '#fff8e6', 500: '#e8a317', 700: '#9a6500' }
      }
    }
  },
  plugins: []
}
