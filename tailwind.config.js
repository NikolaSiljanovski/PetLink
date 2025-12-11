/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "petlink-purple": "#FF6BAA",
        "petlink-lavender": "#C28BF2",
      },
    },
  },
  plugins: [],
};
