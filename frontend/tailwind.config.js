/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1B4332',
          light: '#2D6A4F',
          dark: '#112A1F',
        },
        turmeric: {
          DEFAULT: '#D4A373',
          light: '#E6C29F',
          dark: '#B58250',
        },
        sandalwood: {
          DEFAULT: '#FAF7F2',
          dark: '#F1EAE0',
        },
        charcoal: {
          DEFAULT: '#1F2937',
          muted: '#4B5563',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 35px -10px rgba(27, 67, 50, 0.10)',
        card: '0 4px 20px -2px rgba(27, 67, 50, 0.08)',
      },
    },
  },
  plugins: [],
};
