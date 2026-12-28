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
          DEFAULT: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
          dim: 'rgb(var(--color-accent-dim-rgb) / <alpha-value>)',
          glow: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
          dim: 'rgb(var(--color-accent-dim-rgb) / <alpha-value>)',
        },
        sand: {
          DEFAULT: 'rgb(var(--color-sand-rgb) / <alpha-value>)',
          muted: 'rgb(var(--color-sand-muted-rgb) / <alpha-value>)',
          dim: 'rgb(var(--color-sand-dim-rgb) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['"Unbounded"', '"Manrope"', 'system-ui', 'sans-serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        mono: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.55rem, 3.6vw + 0.7rem, 4.35rem)', { lineHeight: '0.98', letterSpacing: '-0.045em' }],
        'display-lg': ['clamp(2rem, 2.4vw + 1rem, 3.25rem)', { lineHeight: '1.08', letterSpacing: '-0.04em' }],
      },
      borderRadius: {
        card: '20px',
      },
      boxShadow: {
        card: '0 0 0 1px rgb(255 255 255 / 0.06), 0 24px 60px -32px rgb(0 0 0 / 0.8)',
        copper: '0 0 0 1px rgb(255 255 255 / 0.08)',
      },
      backgroundImage: {
        noise:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        'grid-fine':
          'linear-gradient(to right, rgb(255 255 255 / 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.045) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
