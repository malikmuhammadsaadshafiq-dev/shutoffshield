import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0F172A',
        secondary: '#38BDF8',
      },
      borderRadius: {
        custom: '12px',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}
export default config
