/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        portfolio: {
          canvas: 'rgb(var(--portfolio-canvas) / <alpha-value>)',
          surface: 'rgb(var(--portfolio-surface) / <alpha-value>)',
          elevated: 'rgb(var(--portfolio-elevated) / <alpha-value>)',
          border: 'rgb(var(--portfolio-border) / <alpha-value>)',
          text: 'rgb(var(--portfolio-text) / <alpha-value>)',
          secondary: 'rgb(var(--portfolio-secondary) / <alpha-value>)',
          muted: 'rgb(var(--portfolio-muted) / <alpha-value>)',
          accent: 'rgb(var(--portfolio-accent) / <alpha-value>)',
          fill: 'rgb(var(--portfolio-fill) / <alpha-value>)',
          'on-fill': 'rgb(var(--portfolio-on-fill) / <alpha-value>)',
          success: 'rgb(var(--portfolio-success) / <alpha-value>)',
          danger: 'rgb(var(--portfolio-danger) / <alpha-value>)',
        },
        canvas: {
          DEFAULT: 'var(--canvas)',
          subtle: 'var(--canvas-subtle)',
        },
        surface: {
          DEFAULT: 'var(--surface)',
          elevated: 'var(--surface-elevated)',
          border: 'var(--surface-border)',
        },
        brand: {
          primary: '#1558C9',
          secondary: '#D4FF24',
          accent: '#D4FF24',
          glow: 'rgba(21, 88, 201, 0.20)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      boxShadow: {
        portfolio: '0 5px 16px -8px rgb(var(--portfolio-fill) / 0.24)',
        'portfolio-hover': '0 12px 26px -14px rgb(var(--portfolio-fill) / 0.32)',
        'glow-sm': '0 0 20px -5px rgba(21, 88, 201, 0.30)',
        'glow-md': '0 0 35px -5px rgba(21, 88, 201, 0.40)',
        'glow-cyan': '0 0 30px -5px rgba(212, 255, 36, 0.18)',
        'card-dark': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
        'card-light': '0 10px 30px -10px rgba(0, 0, 0, 0.06)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
