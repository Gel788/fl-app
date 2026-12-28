import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { INTRO_EVENT, introIsDone } from '../lib/intro'
import { CountUp } from './CountUp'
import { HeroField } from './HeroField'
import { Magnetic } from './Magnetic'
import { MarsBackdrop } from './MarsBackdrop'

const lines = [
  ['Продукты,', 'которые'],
  ['держат', 'нагрузку', 'и'],
  ['выглядят', 'точно.'],
]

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
      className="relative min-h-[100dvh] overflow-hidden pt-24"
      onPointerMove={(event) => {
        if (reduce || event.pointerType !== 'mouse') return
        const rect = event.currentTarget.getBoundingClientRect()
        px.set(((event.clientX - rect.left) / rect.width - 0.5) * 16)
        py.set(((event.clientY - rect.top) / rect.height - 0.5) * 12)
      }}
      onPointerLeave={() => {
        px.set(0)
        py.set(0)
      }}
    >
      <MarsBackdrop />
      <HeroField />
      <motion.div
        style={reduce ? undefined : { x, y }}
        className="relative mx-auto flex min-h-[calc(100dvh-6rem)] max-w-[1120px] flex-col justify-end px-5 pb-10 pt-8 sm:px-8 sm:pb-12"
      >
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: reduce ? 0.01 : 0.45 }}
          className="mb-6 text-sm text-sand-muted"
        >
          Студия веб и мобильных продуктов · Москва
        </motion.p>

        <h1 aria-label="Продукты, которые держат нагрузку и выглядят точно." className="max-w-5xl font-display text-display-xl font-medium text-sand">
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

        <motion.dl
          initial={reduce ? false : { opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: reduce ? 0 : 0.7, duration: reduce ? 0.01 : 0.45 }}
          className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8"
        >
          <div>
            <dt className="font-display text-2xl font-medium text-sand">
              <CountUp value={10} suffix="+" />
            </dt>
            <dd className="mt-1 text-sm text-sand-dim">лет опыта</dd>
          </div>
          <div>
            <dt className="font-display text-2xl font-medium text-sand">
              <CountUp value={40} suffix="+" />
            </dt>
            <dd className="mt-1 text-sm text-sand-dim">проектов</dd>
          </div>
          <div>
            <dt className="font-display text-2xl font-medium text-sand">Web+</dt>
            <dd className="mt-1 text-sm text-sand-dim">iOS и Android</dd>
          </div>
        </motion.dl>
      </motion.div>
    </section>
  )
}
