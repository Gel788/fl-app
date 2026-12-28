import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  { n: '01', title: 'Анализ и планирование', text: 'Бизнес, конкуренты, ограничения и техническое задание.' },
  { n: '02', title: 'Дизайн и прототип', text: 'Wireframes, UI и интерактивный прототип до разработки.' },
  { n: '03', title: 'Разработка', text: 'Чистый код, инфраструктура и интеграции с внешними системами.' },
  { n: '04', title: 'Запуск и поддержка', text: 'Тесты, оптимизация, релиз и сопровождение после выхода.' },
]

export function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduce = useReducedMotion()

  return (
    <section id="process" ref={ref} className="relative scroll-mt-24 border-y border-base-line bg-base-lift py-24 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-14 max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.32em] text-copper">Процесс</p>
          <h2 className="mt-4 font-display text-display-lg font-semibold text-sand">Четыре этапа до запуска</h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: reduce ? 0 : 0.08 * i, duration: reduce ? 0.01 : 0.45 }}
              className="border-t border-copper/30 pt-6"
            >
              <p className="font-mono text-xs text-copper">{step.n}</p>
              <h3 className="mt-4 font-display text-xl font-semibold text-sand">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-sand-muted">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
