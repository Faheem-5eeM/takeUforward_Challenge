/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // The custom clip-path and animations are handled via the <style> tag in App.jsx
      // but you can add standard theme extensions here if needed.
    },
  },
  plugins: [],
}