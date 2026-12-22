/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        abyss: '#0F172A',
        surface: '#1E293B',
        emeraldAccent: '#059669',
        electricAccent: '#2563EB'
      },
      fontFamily: {
        sans: ['"Roboto Condensed"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Roboto Condensed"', 'system-ui', '-apple-system', 'sans-serif']
      },
      boxShadow: {
        'glow-emerald': '0 6px 20px -4px rgba(5, 150, 105, 0.35)',
        'glow-blue': '0 6px 20px -4px rgba(37, 99, 235, 0.35)',
        'glow-amber': '0 6px 20px -4px rgba(217, 119, 6, 0.3)',
        'glow-red': '0 6px 20px -4px rgba(220, 38, 38, 0.35)'
      }
    }
  },
  plugins: []
};
