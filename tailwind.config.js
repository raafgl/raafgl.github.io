// Tailwind build config. After adding new classes, rebuild src/tailwind.css:
//   npx tailwindcss@3.4.17 -i src/tailwind.input.css -o src/tailwind.css --minify
module.exports = {
  content: ['./index.html', './src/*.js'],
  theme: {
    extend: {
      colors: {
        brand: {
          surface: '#191919',
          'surface-card': '#242424',
          orange: '#D93300',
          'orange-hover': '#BF2D00',
          'orange-light': '#FCFCE8',
          text: '#FCFCE8',
          'text-muted': '#A3A395'
        }
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'sans-serif']
      }
    }
  }
};
