import { motion, useReducedMotion } from 'framer-motion'
import { MarsBackdrop } from './MarsBackdrop'

export function Hero() {
  const reduce = useReducedMotion()

  const line = {
    hidden: { opacity: 0, y: reduce ? 0 : 28 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: reduce ? 0 : 0.06 * i,
        duration: reduce ? 0.01 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  }

  return (
    <section id="hero" className="relative min-h-[100dvh] overflow-hidden pt-24 sm:pt-28">
      <MarsBackdrop dense />

      <div className="relative mx-auto grid max-w-[1400px] gap-14 px-4 pb-24 pt-10 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:pb-28">
        <div>
          <motion.p
            custom={0}
            initial="hidden"
            animate="show"
            variants={line}
            className="mb-8 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.32em] text-copper-glow"
          >
            <span className="h-px w-8 bg-copper" />
            Москва · веб и мобильные продукты
          </motion.p>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="show"
            variants={line}
            className="max-w-4xl font-display text-display-xl font-semibold text-sand"
          >
            Премиальная разработка,
            <span className="block text-sand-muted">которая держит нагрузку и характер бренда</span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={line}
            className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-sand-muted sm:text-xl"
          >
            GA-DEV — студия веб и мобильных продуктов. Сайты, CRM, кабинеты и приложения с упором на архитектуру,
            скорость и спокойный UX.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="show"
            variants={line}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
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
            variants={line}
            className="mt-16 grid grid-cols-3 gap-4 border-t border-base-line/80 pt-8 sm:gap-8"
          >
            {[
              { k: '10+', v: 'лет опыта' },
              { k: '40+', v: 'проектов' },
              { k: 'Web+', v: 'iOS и Android' },
            ].map((row) => (
              <div key={row.v}>
                <dt className="font-display text-2xl font-semibold tabular-nums text-sand sm:text-3xl">{row.k}</dt>
                <dd className="mt-1 font-mono text-[10px] uppercase tracking-wider text-sand-dim sm:text-xs">{row.v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.aside
          initial={{ opacity: 0, y: reduce ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : 0.28, duration: reduce ? 0.01 : 0.7 }}
          className="border border-base-line bg-base-card/80 p-6 shadow-copper backdrop-blur-md sm:p-8"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-copper">Почему GA-DEV</p>
          <ul className="mt-6 space-y-5">
            {[
              { t: 'Фокус на результат', d: 'Каждый проект собираем вокруг бизнес-цели, а не вокруг набора экранов.' },
              { t: 'Скорость без хаоса', d: 'Современный стек и короткий цикл: от ТЗ до продакшена с понятными этапами.' },
              { t: 'Премиальный UX', d: 'Интерфейсы, которые выглядят дорого и остаются удобными каждый день.' },
              { t: 'Поддержка после релиза', d: 'Сопровождение, мониторинг и развитие продукта после запуска.' },
            ].map((item) => (
              <li key={item.t} className="border-l border-copper/40 pl-4">
                <p className="font-display text-lg text-sand">{item.t}</p>
                <p className="mt-1 text-sm leading-relaxed text-sand-muted">{item.d}</p>
              </li>
            ))}
          </ul>
        </motion.aside>
      </div>
    </section>
  )
}
