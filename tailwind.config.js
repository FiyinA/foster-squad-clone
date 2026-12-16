/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        avenir: ['"Avenir LT"', 'sans-serif'],
        oswald: ['Oswald', 'sans-serif'],
        opensans: ['"Open Sans"', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        brandblue: '#66cdec',
        branddark: '#3a57a6',
        navy: '#2f5085',
        gold: '#ebc03e',
        caption: '#577083',
      },
    },
  },
  plugins: [],
};
