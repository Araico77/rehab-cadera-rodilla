/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        abyss: '#0F172A',
        surface: '#1E293B',
        emeraldAccent: '#10B981',
        electricAccent: '#3B82F6'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        'glow-emerald': '0 0 24px -4px rgba(16, 185, 129, 0.4)',
        'glow-blue': '0 0 24px -4px rgba(59, 130, 246, 0.4)',
        'glow-amber': '0 0 24px -4px rgba(245, 158, 11, 0.35)',
        'glow-red': '0 0 24px -4px rgba(239, 68, 68, 0.4)'
      }
    }
  },
  plugins: []
};
