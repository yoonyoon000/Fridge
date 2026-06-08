/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Pretendard', 'system-ui', 'sans-serif']
      },
      colors: {
        glass: '#f8fcff',
        mint: {
          50: '#eefdfa',
          100: '#d7f8f1',
          200: '#aef0e4',
          500: '#29b8a6',
          700: '#13766d'
        },
        ice: {
          50: '#f4fbff',
          100: '#e7f6ff',
          200: '#c8eaff',
          500: '#3194d8',
          700: '#17629b'
        }
      },
      boxShadow: {
        soft: '0 18px 50px rgba(31, 90, 122, 0.12)'
      }
    }
  },
  plugins: []
};
