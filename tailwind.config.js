/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // New dark palette
        'dark-bg': '#181C14',
        'dark-surface': '#3C3D37',
        'dark-muted': '#697565',
        'accent': '#ECDFCC',
        // Semantic legacy mappings (updated)
        'dark-blue': '#181C14',
        'gray-custom': '#697565',
      },
    },
  },
  plugins: [],
}