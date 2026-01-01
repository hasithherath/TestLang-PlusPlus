
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#1a1a2e",
          secondary: "#16213e",
        },
        primary: {
          start: "#667eea",
          end: "#764ba2",
        },
        accent: {
          cyan: "#00d9ff",
          green: "#00ff88",
          red: "#ff3860",
        },
        text: {
          primary: "#ffffff",
          secondary: "#a0a0a0",
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
