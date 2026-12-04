/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        navbar: '#0d1117',
        accent: '#0fb8a9',
        primary: '#0fb8a9',
        'primary-light': '#e6faf9',
        checkout: '#f97316',
        page: '#f0f2f5',
        heading: '#0f172a',
        body: '#64748b',
        'input-soft': '#f0f5ff',
      },
    },
  },
  plugins: [],
};
