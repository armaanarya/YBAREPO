import type { Config } from 'tailwindcss'

// Styling lives in styles/globals.css and CSS modules. Tailwind supplies its reset and a few utilities (sr-only).
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: {} },
  plugins: [],
}
export default config
