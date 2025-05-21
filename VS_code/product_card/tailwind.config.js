/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {},
    colors:{
      pale_orange: '#ffd9a6',
      light_orange: '#fbb03b',
      orange: '#f7931e',
      white: '#ffffff',
      
    },
    fontFamily:{
      sans: ['Josefin Sans','sans-serif'],
      title: ['Playfair Display SC', 'serif'],

    },
    backgroundImage: {
      mobile: "url('background.png')",
      desktop: "url('background.png')",
    },
  },
  plugins: [],
}

