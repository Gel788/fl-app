import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useScrollSpy, type ScrollSpySection } from '../hooks/useScrollSpy'
import { CONTACT_EMAIL, TELEGRAM_BOT, TELEGRAM_BOT_URL } from '../site'
import { BrandMark } from './BrandMark'

const nav = [
  { href: '#services', label: 'Услуги', id: 'services' as const },
  { href: '#process', label: 'Процесс', id: 'process' as const },
  { href: '#cases', label: 'Кейсы', id: 'cases' as const },
  { href: '#reviews', label: 'Отзывы', id: 'reviews' as const },
  { href: '#contact', label: 'Контакты', id: 'contact' as const },
] satisfies ReadonlyArray<{ href: string; label: string; id: NonNullable<ScrollSpySection> }>

function RollLabel({ label }: { label: string }) {
  return (
    <span className="roll-label">
      <span>{label}</span>
      <span aria-hidden>{label}</span>
    </span>
  )
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
      <path
        fill="currentColor"
        d="M20.7 4.3 3.9 10.8c-1.1.4-1.1 1.1-.2 1.4l4.3 1.3 1.7 5.1c.2.6.1.8.7.8.5 0 .7-.2 1-.5l2.3-2.2 4.4 3.3c.8.4 1.4.2 1.6-.8l2.9-13.6c.3-1.2-.4-1.7-1.9-1.3Zm-2.5 3.2-8.3 7.5-.3 3.3-1.4-4.4 10-6.4Z"
      />
    </svg>
  )
}

export function Header() {
  const reduce = useReducedMotion()
  const [compact, setCompact] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const activeSection = useScrollSpy()
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setCompact(y > 28)
      if (open || y < 48) setHidden(false)
      else if (y > lastY.current + 8) setHidden(true)
      else if (y < lastY.current - 8) setHidden(false)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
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

  const pill = hovered ?? activeSection

  return (
    <>
      <motion.header
        initial={reduce ? false : { y: -18, opacity: 0 }}
        animate={{ y: hidden && !open ? -120 : 0, opacity: 1 }}
        transition={{ duration: reduce ? 0.01 : 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      >
        <div
          className={`glass-pill pointer-events-auto mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-3 transition-[height,padding] duration-300 sm:px-4 ${
            compact ? 'h-[58px]' : 'h-[68px]'
          }`}
        >
          <BrandMark compact={compact} />

          <LayoutGroup>
            <nav
              className="hidden items-center lg:flex"
              aria-label="Основная навигация"
              onMouseLeave={() => setHovered(null)}
            >
              {nav.map((item) => {
                const lit = pill === item.id
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`relative rounded-full px-3.5 py-2 text-[13px] transition-colors ${
                      activeSection === item.id ? 'text-sand' : 'text-sand-muted hover:text-sand'
                    }`}
                    onMouseEnter={() => setHovered(item.id)}
                  >
                    {lit && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-white/10"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <RollLabel label={item.label} />
                  </a>
                )
              })}
            </nav>
          </LayoutGroup>

          <div className="flex items-center gap-2">
            <p className="mr-1 hidden items-center gap-2 text-[12px] text-sand-muted xl:flex">
              <span className="status-dot" aria-hidden />
              Принимаем проекты
            </p>
            <a
              href={TELEGRAM_BOT_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={`Telegram ${TELEGRAM_BOT}`}
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/10 text-sand transition hover:border-white/30 hover:bg-white/5 sm:inline-flex"
            >
              <TelegramIcon />
            </a>
            <a href="#contact" className="header-cta hidden sm:inline-flex">
              <span>Заявка</span>
              <span aria-hidden>→</span>
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
              className="relative grid h-10 w-10 place-items-center rounded-full border border-white/10 lg:hidden"
              onClick={() => setOpen((value) => !value)}
            >
              <span className={`absolute h-px w-4 bg-sand transition duration-300 ${open ? 'rotate-45' : '-translate-y-[3.5px]'}`} />
              <span className={`absolute h-px w-4 bg-sand transition duration-300 ${open ? '-rotate-45' : 'translate-y-[3.5px]'}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.28 }}
            className="fixed inset-0 z-40 bg-base/95 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex h-full flex-col px-6 pb-8 pt-28" aria-label="Мобильное меню">
              <div className="flex flex-1 flex-col justify-center gap-2">
                {nav.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduce ? 0 : 0.06 * index, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-[2.4rem] font-medium leading-none tracking-tight text-sand"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </motion.a>
                ))}
              </div>
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduce ? 0 : 0.28, duration: 0.35 }}
                className="flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-sand-muted"
              >
                <p className="flex items-center gap-2 text-sand">
                  <span className="status-dot" aria-hidden />
                  Принимаем проекты
                </p>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-sand">
                  {CONTACT_EMAIL}
                </a>
                <a href={TELEGRAM_BOT_URL} target="_blank" rel="noreferrer" className="hover:text-sand">
                  {TELEGRAM_BOT}
                </a>
                <a href="#contact" className="header-cta mt-2 w-full justify-center" onClick={() => setOpen(false)}>
                  <span>Оставить заявку</span>
                  <span aria-hidden>→</span>
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
