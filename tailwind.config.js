/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210deg 20% 98%)',
        text: 'hsl(210deg 20% 15%)',
        accent: 'hsl(180deg 70% 50%)',
        border: 'hsl(210deg 20% 85%)',
        primary: 'hsl(210deg 40% 35%)',
        surface: 'hsl(0deg 0% 100%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      boxShadow: {
        'md': '0 8px 24px hsla(0, 0%, 0%, 0.12)',
        'card': '0 4px 6px hsla(0, 0%, 0%, 0.1)',
      },
      spacing: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
    },
  },
  plugins: [],
}