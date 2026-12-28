/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: 'rgb(var(--color-base-rgb) / <alpha-value>)',
          lift: 'rgb(var(--color-base-lift-rgb) / <alpha-value>)',
          card: 'rgb(var(--color-base-card-rgb) / <alpha-value>)',
          line: 'rgb(var(--color-base-line-rgb) / <alpha-value>)',
        },
        fg: {
          DEFAULT: 'rgb(var(--color-fg-rgb) / <alpha-value>)',
        },
        copper: {
          DEFAULT: 'rgb(var(--color-copper-rgb) / <alpha-value>)',
          dim: 'rgb(var(--color-copper-dim-rgb) / <alpha-value>)',
          glow: 'rgb(var(--color-copper-glow-rgb) / <alpha-value>)',
        },
        sand: {
          DEFAULT: 'rgb(var(--color-sand-rgb) / <alpha-value>)',
          muted: 'rgb(var(--color-sand-muted-rgb) / <alpha-value>)',
          dim: 'rgb(var(--color-sand-dim-rgb) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(2.8rem, 6.4vw + 1rem, 6.1rem)', { lineHeight: '0.94', letterSpacing: '-0.035em' }],
        'display-lg': ['clamp(2.05rem, 3.1vw + 1rem, 3.4rem)', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
      },
      backgroundImage: {
        noise:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        'grid-fine':
          'linear-gradient(to right, rgb(var(--grid-line-rgb) / 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--grid-line-rgb) / 0.1) 1px, transparent 1px)',
      },
      boxShadow: {
        copper: '0 0 0 1px rgb(var(--color-copper-rgb) / 0.18), 0 30px 80px -32px rgb(0 0 0 / 0.75)',
      },
    },
  },
  plugins: [],
}
