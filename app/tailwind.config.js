/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3498db",
        secondary: "#BE123C",
      },
      fontFamily: {
        title: ["var(--font-itim)"],
        menu: ["var(--font-montserrat)"],
        body: ["var(--font-body)"],
      },
    },
  },
  plugins: [],
};