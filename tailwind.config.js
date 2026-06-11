/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#D4442E',
          dark: '#B83A26',
        },
        secondary: {
          DEFAULT: '#1A5F4A',
        },
        accent: {
          DEFAULT: '#E8833A',
        },
        cream: {
          DEFAULT: '#FAF7F2',
        },
        surface: {
          DEFAULT: '#F0EBE3',
        },
        text: {
          DEFAULT: '#2C2420',
          muted: '#7A6F66',
        },
        border: {
          DEFAULT: '#E0D5C7',
        },
      },
      fontFamily: {
        heading: ['Cormorant Garamond', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 20px rgba(44, 36, 32, 0.06)',
      },
    },
  },
  plugins: [],
}
