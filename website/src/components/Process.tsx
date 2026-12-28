import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  { n: '01', title: 'Анализ', text: 'Бизнес, ограничения и техническое задание.' },
  { n: '02', title: 'Дизайн', text: 'Прототип и интерфейс до разработки.' },
  { n: '03', title: 'Разработка', text: 'Код, инфраструктура и интеграции.' },
  { n: '04', title: 'Запуск', text: 'Тесты, релиз и сопровождение.' },
]

export function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduce = useReducedMotion()

  return (
    <section id="process" ref={ref} className="relative scroll-mt-24 border-y border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <p className="text-sm text-sand-muted">Процесс</p>
        <h2 className="mt-3 font-display text-display-lg font-medium text-sand">Четыре этапа</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: reduce ? 0 : 0.06 * i, duration: reduce ? 0.01 : 0.4 }}
            >
              <p className="text-sm text-sand-dim">{step.n}</p>
              <h3 className="mt-3 font-display text-lg font-medium text-sand">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-sand-muted">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
