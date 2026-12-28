import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

const items = [
  { title: 'Веб-разработка', desc: 'Лендинги, кабинеты и SaaS на React, Vue и Node.js.', price: 'от $2,000' },
  { title: 'Мобильные приложения', desc: 'iOS и Android: React Native, Flutter и нативная разработка.', price: 'от $3,500' },
  { title: 'Backend и API', desc: 'REST и GraphQL, базы данных, безопасность и интеграции.', price: 'от $1,800' },
  { title: 'UI / UX', desc: 'Исследование, прототипы, дизайн-система и интерфейс.', price: 'от $1,200' },
  { title: 'DevOps и деплой', desc: 'AWS, Docker, Kubernetes, CI/CD и мониторинг.', price: 'от $1,500' },
  { title: 'IT-консалтинг', desc: 'Аудит, архитектура, code review и оптимизация.', price: 'от $150/час' },
]

export function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduce = useReducedMotion()

  return (
    <section id="services" ref={ref} className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-sand-muted">Услуги</p>
            <h2 className="mt-3 font-display text-display-lg font-medium text-sand">От идеи до продакшена</h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-sand-muted">Цены — ориентир. Смету считаем после разбора задачи.</p>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: reduce ? 0 : 0.04 * i, duration: reduce ? 0.01 : 0.4 }}
              className="rounded-[20px] border border-white/10 bg-base-card p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-lg font-medium text-sand">{item.title}</h3>
                <span className="shrink-0 text-xs text-sand-dim">{item.price}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-sand-muted">{item.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
