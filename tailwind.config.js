/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff9fb',
          100: '#fff0f5',
          200: '#ffe0eb',
          300: '#ffc2d9',
          400: '#ff96bd',
          500: '#f5659a',
          600: '#de3b78',
          700: '#b8255b',
          800: '#8a1c45',
          900: '#4a2c38',
        },
        lavender: {
          50: '#fbf8ff',
          100: '#f4edff',
          200: '#e9dcff',
          300: '#d7bffd',
        },
        peach: {
          50: '#fff9f5',
          100: '#ffefe6',
          200: '#ffdecb',
        },
        cream: {
          50: '#fffdf9',
          100: '#fdf7ef',
          200: '#faecd9',
        },
      },
      fontFamily: {
        script: ['"Dancing Script"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        hand: ['"Caveat"', 'cursive'],
        sans: ['"Nunito"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        dreamy: '0 12px 40px -10px rgba(245, 101, 154, 0.22)',
        polaroid: '0 14px 34px -10px rgba(138, 28, 69, 0.18), 0 4px 12px rgba(245, 101, 154, 0.1)',
        card: '0 10px 30px -8px rgba(222, 59, 120, 0.14)',
      },
    },
  },
  plugins: [],
};
