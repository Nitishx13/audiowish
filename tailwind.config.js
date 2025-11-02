/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'love-pink': '#FF6B9D',
        'love-purple': '#C44569',
        'love-light': '#FFC7D8',
      },
      backgroundImage: {
        'love-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'love-gradient-2': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'love-gradient-3': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      }
    },
  },
  plugins: [],
}
