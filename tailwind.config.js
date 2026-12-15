/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0B1619',
          card: '#112226',
          elevated: '#162C31',
          hover: '#1A343A'
        },
        accent: {
          teal: '#2DD4BF',
          amber: '#D97706'
        },
        border: {
          subtle: '#1E3A40'
        }
      }
    }
  },
  plugins: []
};
