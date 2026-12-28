import { LayoutGroup, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useScrollSpy, type ScrollSpySection } from '../hooks/useScrollSpy'
import { BRAND, BRAND_TAGLINE } from '../site'
import { ThemeToggle } from './ThemeToggle'

const nav = [
  { href: '#services', label: 'Услуги', id: 'services' as const },
  { href: '#process', label: 'Процесс', id: 'process' as const },
  { href: '#cases', label: 'Кейсы', id: 'cases' as const },
  { href: '#reviews', label: 'Отзывы', id: 'reviews' as const },
  { href: '#contact', label: 'Контакты', id: 'contact' as const },
] satisfies ReadonlyArray<{ href: string; label: string; id: NonNullable<ScrollSpySection> }>

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const activeSection = useScrollSpy()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-base-line bg-base/90 backdrop-blur-md' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-4 py-4 sm:px-8">
        <a href="#main" className="group flex items-center gap-3 rounded-sm" aria-label="GA-DEV — на главную">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-base-line bg-base-lift">
            <img src="/favicon.svg" alt="" className="h-full w-full object-contain p-1" />
          </div>
          <div className="leading-none">
            <span className="font-display text-xl font-semibold tracking-tight text-sand">{BRAND}</span>
            <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.25em] text-sand-dim">
              {BRAND_TAGLINE}
            </span>
          </div>
        </a>

        <LayoutGroup>
          <nav className="hidden items-center gap-8 md:flex lg:gap-10" aria-label="Основная навигация">
            {nav.map((item) => {
              const active = activeSection === item.id
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 font-sans text-sm tracking-wide transition-colors ${
                    active ? 'text-copper-glow' : 'text-sand-muted hover:text-sand'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute -bottom-0.5 left-0 right-0 h-px bg-copper"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              )
            })}
          </nav>
        </LayoutGroup>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a href="#contact" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            Заявка
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 border border-base-line bg-base-lift md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`h-0.5 w-5 bg-sand transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 w-5 bg-sand transition ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-5 bg-sand transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          id="mobile-nav"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="max-h-[min(70vh,calc(100dvh-5rem))] overflow-y-auto border-t border-base-line bg-base md:hidden"
        >
          <nav className="flex flex-col gap-1 px-4 py-6" aria-label="Мобильное меню">
            {nav.map((item) => {
              const active = activeSection === item.id
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`border-b border-base-line py-4 font-sans text-[16px] ${
                    active ? 'text-copper-glow' : 'text-sand'
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              )
            })}
            <a href="#contact" className="btn-primary mt-4" onClick={() => setOpen(false)}>
              Оставить заявку
            </a>
          </nav>
        </motion.div>
      )}
    </motion.header>
  )
}
