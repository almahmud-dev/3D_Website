/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0f0a06',
        bg2: '#1a0f07',
        card: '#1a0e07',
        accent: '#ff6b00',
        accent2: '#ffb347',
        accent3: '#c8440a',
        warm: '#3d1a00',
        cream: '#f5ede0',
        muted: '#8a6a50',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['"Space Mono"', 'monospace'],
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
}
