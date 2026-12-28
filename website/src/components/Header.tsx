import { LayoutGroup, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useScrollSpy, type ScrollSpySection } from '../hooks/useScrollSpy'
import { BRAND } from '../site'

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
      initial={{ y: -8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-white/10 bg-base/80 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-5 sm:px-8">
        <a href="#main" className="font-display text-sm font-medium tracking-tight text-sand" aria-label="GA-DEV — на главную">
          {BRAND}
        </a>

        <LayoutGroup>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Основная навигация">
            {nav.map((item) => {
              const active = activeSection === item.id
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-3 py-1.5 text-sm transition-colors ${
                    active ? 'text-sand' : 'text-sand-muted hover:text-sand'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-white/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              )
            })}
          </nav>
        </LayoutGroup>

        <div className="flex items-center gap-2">
          <a href="#contact" className="btn-primary hidden !h-10 !px-4 sm:inline-flex">
            Заявка
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`h-px w-4 bg-sand transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`h-px w-4 bg-sand transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          id="mobile-nav"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="border-t border-white/10 bg-base md:hidden"
        >
          <nav className="flex flex-col px-5 py-4" aria-label="Мобильное меню">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border-b border-white/10 py-4 text-[16px] text-sand"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href="#contact" className="btn-primary mt-4" onClick={() => setOpen(false)}>
              Оставить заявку
            </a>
          </nav>
        </motion.div>
      )}
    </motion.header>
  )
}
