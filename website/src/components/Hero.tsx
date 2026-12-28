import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { INTRO_EVENT, introIsDone } from '../lib/intro'
import { HeroField } from './HeroField'
import { HeroPlanet } from './HeroPlanet'
import { Magnetic } from './Magnetic'
import { MarsBackdrop } from './MarsBackdrop'

const lines = [
  ['Продукты,', 'которые'],
  ['держат', 'нагрузку', 'и'],
  ['выглядят', 'точно.'],
]

const facts = ['Веб', 'iOS', 'Android', 'CRM']

export function Hero() {
  const reduce = useReducedMotion()
  const [ready, setReady] = useState(() => typeof document !== 'undefined' && introIsDone())
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(px, { stiffness: 80, damping: 20 })
  const y = useSpring(py, { stiffness: 80, damping: 20 })

  useEffect(() => {
    if (introIsDone()) setReady(true)
    const onDone = () => setReady(true)
    window.addEventListener(INTRO_EVENT, onDone)
    return () => window.removeEventListener(INTRO_EVENT, onDone)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] overflow-hidden pt-28"
      onPointerMove={(event) => {
        if (reduce || event.pointerType !== 'mouse') return
        const rect = event.currentTarget.getBoundingClientRect()
        px.set(((event.clientX - rect.left) / rect.width - 0.5) * 12)
        py.set(((event.clientY - rect.top) / rect.height - 0.5) * 8)
      }}
      onPointerLeave={() => {
        px.set(0)
        py.set(0)
      }}
    >
      <MarsBackdrop />
      <HeroField />
      <div className="pointer-events-none absolute right-[-22%] top-[5.6rem] z-0 h-[168px] w-[168px] opacity-90 sm:right-[-6%] sm:top-28 sm:h-[280px] sm:w-[280px] lg:right-[-1%] lg:top-1/2 lg:h-[500px] lg:w-[500px] lg:-translate-y-[46%] lg:opacity-100">
        <HeroPlanet />
      </div>
      <motion.div
        style={reduce ? undefined : { x, y }}
        className="relative z-10 mx-auto flex min-h-[calc(100dvh-7rem)] max-w-[1180px] flex-col justify-end px-5 pb-12 pt-10 sm:px-8"
      >
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: reduce ? 0.01 : 0.45 }}
          className="mb-6 text-sm text-sand-muted"
        >
          Студия веб и мобильных продуктов · Москва
        </motion.p>

        <h1
          aria-label="Продукты, которые держат нагрузку и выглядят точно."
          className="max-w-none font-display text-display-xl font-medium text-sand lg:max-w-[46rem]"
        >
          {lines.map((line, lineIndex) => (
            <span key={line.join(' ')} className="block overflow-hidden pb-1">
              {line.map((word, wordIndex) => (
                <span key={word} className="mr-[0.28em] inline-block overflow-hidden align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={reduce ? false : { y: '110%' }}
                    animate={ready ? { y: '0%' } : { y: '110%' }}
                    transition={{
                      delay: reduce ? 0 : 0.08 + lineIndex * 0.12 + wordIndex * 0.05,
                      duration: reduce ? 0.01 : 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ delay: reduce ? 0 : 0.45, duration: reduce ? 0.01 : 0.5 }}
          className="mt-6 max-w-xl text-[16px] leading-relaxed text-sand-muted sm:text-lg"
        >
          GA-DEV проектирует сайты, CRM, кабинеты и приложения. Архитектура, скорость и спокойный интерфейс.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ delay: reduce ? 0 : 0.55, duration: reduce ? 0.01 : 0.5 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Magnetic>
            <a href="#contact" className="btn-primary">
              Обсудить проект
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#cases" className="btn-ghost">
              Смотреть кейсы
            </a>
          </Magnetic>
        </motion.div>

        <motion.ul
          initial={reduce ? false : { opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: reduce ? 0 : 0.7, duration: reduce ? 0.01 : 0.45 }}
          className="mt-8 flex max-w-xl flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-5 text-sm text-sand-muted"
        >
          {facts.map((fact, index) => (
            <li key={fact} className="flex items-center gap-3">
              {index > 0 && <span className="text-sand-dim" aria-hidden>·</span>}
              <span>{fact}</span>
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  )
}
