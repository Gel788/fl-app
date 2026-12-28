import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { INTRO_EVENT, introIsDone } from '../lib/intro'
import { Magnetic } from './Magnetic'

const lines = ['Продукты,', 'которые держат', 'нагрузку.']
const cycle = ['сайты', 'CRM', 'приложения', 'кабинеты']

export function Hero() {
  const reduce = useReducedMotion()
  const [ready, setReady] = useState(() => typeof document !== 'undefined' && introIsDone())
  const [word, setWord] = useState(0)

  useEffect(() => {
    if (introIsDone()) setReady(true)
    const onDone = () => setReady(true)
    window.addEventListener(INTRO_EVENT, onDone)
    return () => window.removeEventListener(INTRO_EVENT, onDone)
  }, [])

  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setWord((value) => (value + 1) % cycle.length), 2200)
    return () => window.clearInterval(id)
  }, [reduce])

  return (
    <section id="hero" className="relative flex min-h-[100dvh] items-end overflow-hidden pb-16 pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(7_6_10_/_0.78)_0%,rgb(7_6_10_/_0.35)_42%,transparent_68%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#07060a] to-transparent md:hidden" />
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          className="mb-5 text-sm uppercase tracking-[0.22em] text-[#ff8a54]"
        >
          Студия веб и мобильных продуктов · Москва
        </motion.p>

        <h1 aria-label="Продукты, которые держат нагрузку." className="max-w-[11ch] font-display text-display-xl font-medium text-sand [text-shadow:0_10px_40px_rgb(0_0_0_/_0.55)]">
          {lines.map((line, index) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={reduce ? false : { y: '110%' }}
                animate={ready ? { y: '0%' } : { y: '110%' }}
                transition={{ delay: reduce ? 0 : 0.08 + index * 0.1, duration: reduce ? 0.01 : 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-6 flex items-baseline gap-3 font-display text-2xl text-sand-muted sm:text-4xl">
          <span>Делаем</span>
          <span className="relative inline-flex h-[1.15em] min-w-[9ch] overflow-hidden text-[#ff4d1a]">
            <AnimatePresence mode="wait">
              <motion.span
                key={cycle[word]}
                className="[text-shadow:0_0_24px_rgb(255_77_26_/_0.55)]"
                initial={reduce ? false : { y: '100%' }}
                animate={{ y: '0%' }}
                exit={reduce ? undefined : { y: '-100%' }}
                transition={{ duration: 0.38 }}
              >
                {cycle[word]}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ delay: reduce ? 0 : 0.4, duration: 0.45 }}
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

        <p className="mt-10 text-sm tracking-[0.18em] text-sand-muted">ВЕБ · IOS · ANDROID · CRM</p>
      </div>
    </section>
  )
}
