/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cv-void': '#0a0e1a',
        'cv-surface': '#0e1320',
        'cv-card': '#141928',
        'cv-card-high': '#1a1f2f',
        'cv-card-highest': '#202537',
        'cv-border': '#444756',
        'cv-cyan': '#6dddff',
        'cv-cyan-dim': '#00c3eb',
        'cv-purple': '#af88ff',
        'cv-purple-dim': '#8a4cfc',
        'cv-text': '#e2e4f6',
        'cv-muted': '#a7aabb',
        'neon-blue': '#00d4ff',
        'neon-green': '#39ff14',
        'dark-bg': '#0a0e1a',
        'dark-card': '#141928',
        'dark-border': '#444756',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'Space Grotesk', 'monospace'],
      },
      backgroundImage: {
        'cv-gradient': 'linear-gradient(135deg, #6dddff, #af88ff)',
        'cv-gradient-btn': 'linear-gradient(135deg, #00d4ff, #7c3aed)',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'typing': 'typing 3.5s steps(40, end)',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #6dddff, 0 0 10px #6dddff' },
          '100%': { boxShadow: '0 0 15px #6dddff, 0 0 30px #6dddff, 0 0 45px #6dddff' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      boxShadow: {
        'cv-glow': '0 0 20px rgba(109, 221, 255, 0.3)',
        'cv-glow-lg': '0 0 40px rgba(109, 221, 255, 0.4)',
        'cv-purple-glow': '0 0 20px rgba(175, 136, 255, 0.3)',
      }
    },
  },
  plugins: [],
}