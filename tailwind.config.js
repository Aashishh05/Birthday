/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F6E9D3',
        ink: '#1B1B1B',
        pink: '#D96B82',
        softpink: '#F4B8C0',
        blush: '#F3D5D6',
        lavender: '#CFC3E3',
        purple: '#A894D1',
        mustard: '#D9A55F',
        ring: '#5B3A20',
        leaf: '#8A9A5B',
      },
      fontFamily: {
        display: ['"Kaushan Script"', 'cursive'],
        hand: ['"Caveat"', '"Gaegu"', 'cursive'],
      },
      boxShadow: {
        page: '0 8px 30px rgba(60,40,20,0.18), 0 2px 6px rgba(60,40,20,0.10)',
        polaroid: '0 3px 8px rgba(0,0,0,0.18)',
        sticker: '0 2px 4px rgba(0,0,0,0.15)',
      },
    },
  },
  plugins: [],
}
