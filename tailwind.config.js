/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Figtree Variable"', 'Figtree', 'system-ui', 'sans-serif'] },
      // Values live in src/index.css, one set for light and one for dark.
      colors: {
        glass: {
          bg: "rgba(19, 17, 24, 0.8)",
          card: "rgba(30, 27, 38, 0.45)",
          border: "rgba(255, 255, 255, 0.08)",
          primary: "#A084E8",
          secondary: "#8BE8CB",
          textDark: "#E2E0E6",
          textSub: "#918E99",
        },
        canvas: 'var(--canvas)',
        card: 'var(--card)',
        sunken: 'var(--sunken)',
        line: 'var(--line)',
        ink: 'var(--ink)',
        subtle: 'var(--subtle)',
        primary: { DEFAULT: 'var(--primary)', on: 'var(--on-primary)', soft: 'var(--primary-soft)', 'on-soft': 'var(--on-primary-soft)' },
        nav: { DEFAULT: 'var(--nav)', active: 'var(--nav-active)', text: 'var(--nav-text)', label: 'var(--nav-label)' },
        rumour: { DEFAULT: 'var(--rumour)', soft: 'var(--rumour-soft)' },
        deadline: { DEFAULT: 'var(--deadline)', soft: 'var(--deadline-soft)' },
        official: { DEFAULT: 'var(--official)', soft: 'var(--official-soft)' },
        brand: { green: '#0B5D4B', deep: '#083F34', gold: '#F5B83D', maroon: '#7F141C' },
      },
      fontSize: {
        caption: ['13px', '18px'],
        label: ['14px', '20px'],
        body: ['15px', '22px'],
        large: ['17px', '26px'],
        heading: ['20px', '26px'],
        title: ['28px', '34px'],
        display: ['40px', '46px'],
      },
    },
  },
  plugins: [],
};
