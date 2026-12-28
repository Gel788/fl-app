import { motion, useReducedMotion } from 'framer-motion'
import { MarsBackdrop } from './MarsBackdrop'

export function Hero() {
  const reduce = useReducedMotion()
  const rise = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: reduce ? 0 : 0.05 * i, duration: reduce ? 0.01 : 0.55, ease: [0.22, 1, 0.36, 1] },
    }),
  }

  return (
    <section id="hero" className="relative overflow-hidden pt-28 sm:pt-32">
      <MarsBackdrop />
      <div className="relative mx-auto max-w-[1120px] px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <motion.p
          custom={0}
          initial="hidden"
          animate="show"
          variants={rise}
          className="mb-6 text-sm text-sand-muted"
        >
          Студия веб и мобильных продуктов · Москва
        </motion.p>
        <motion.h1
          custom={1}
          initial="hidden"
          animate="show"
          variants={rise}
          className="max-w-4xl font-display text-display-xl font-medium text-sand"
        >
          Продукты, которые держат нагрузку и выглядят точно.
        </motion.h1>
        <motion.p
          custom={2}
          initial="hidden"
          animate="show"
          variants={rise}
          className="mt-6 max-w-xl text-[16px] leading-relaxed text-sand-muted sm:text-lg"
        >
          GA-DEV проектирует сайты, CRM, кабинеты и приложения. Архитектура, скорость и спокойный интерфейс.
        </motion.p>
        <motion.div custom={3} initial="hidden" animate="show" variants={rise} className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="btn-primary">
            Обсудить проект
          </a>
          <a href="#cases" className="btn-ghost">
            Смотреть кейсы
          </a>
        </motion.div>
        <motion.dl
          custom={4}
          initial="hidden"
          animate="show"
          variants={rise}
          className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8"
        >
          {[
            { k: '10+', v: 'лет опыта' },
            { k: '40+', v: 'проектов' },
            { k: 'Web+', v: 'iOS и Android' },
          ].map((row) => (
            <div key={row.v}>
              <dt className="font-display text-2xl font-medium text-sand">{row.k}</dt>
              <dd className="mt-1 text-sm text-sand-dim">{row.v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
