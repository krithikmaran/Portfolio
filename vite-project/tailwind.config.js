/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        // Laptop-height desktop windows: tighten dense sections so each still fits one snap screen.
        'md-short': { raw: '(min-width: 768px) and (max-height: 900px)' },
        'md-xshort': { raw: '(min-width: 768px) and (max-height: 740px)' },
      },
    },
  },
  plugins: [],
}
