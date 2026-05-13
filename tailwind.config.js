/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        // Sesuai palette dari Figma
        primary: {
          50: '#EAE9FD',
          100: '#D5D3FB',
          200: '#A7A2FF',
          300: '#7A78FF',
          400: '#5D57FF',
          500: '#433D8B',
          600: '#3529AE',
          700: '#2E236C',
          800: '#1F1957',
          900: '#17153B',
        },
      },
      backgroundImage: {
        'gradient-figma': 'linear-gradient(135deg, #17153B 0%, #2E236C 50%, #433D8B 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}