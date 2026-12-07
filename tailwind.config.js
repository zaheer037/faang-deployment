/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./best-*/index.html"],
  // Classes toggled at runtime by inline JS (mobile menu)
  safelist: ["hidden"],
  corePlugins: { preflight: true },
  theme: {
    extend: {
      colors: {
        'faang-primary': '#1A237E',
        'faang-secondary': '#46506A',
        'faang-accent': '#764BA2',
        'faang-bg': '#FCF3C3',
        'faang-light': '#E8F0FA',
        // used by the cyber-security course page
        'cyber-red': '#DC2626',
        'cyber-orange': '#EA580C',
        'cyber-dark': '#1F2937'
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif']
      }
    }
  },
  plugins: []
};
