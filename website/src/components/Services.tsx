import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

const items = [
  {
    title: 'Веб-разработка',
    desc: 'Лендинги, кабинеты и SaaS на React, Vue и Node.js. Адаптив, SEO и высокая скорость.',
    price: 'от $2,000',
    num: '01',
  },
  {
    title: 'Мобильные приложения',
    desc: 'iOS и Android: React Native, Flutter и нативная разработка, сторы и пуш-уведомления.',
    price: 'от $3,500',
    num: '02',
  },
  {
    title: 'Backend и API',
    desc: 'REST и GraphQL, микросервисы, базы данных, безопасность и интеграции.',
    price: 'от $1,800',
    num: '03',
  },
  {
    title: 'UI / UX',
    desc: 'Исследование, прототипы, дизайн-система и интерфейс, которым удобно пользоваться.',
    price: 'от $1,200',
    num: '04',
  },
  {
    title: 'DevOps и деплой',
    desc: 'AWS, Docker, Kubernetes, CI/CD и мониторинг продакшена.',
    price: 'от $1,500',
    num: '05',
  },
  {
    title: 'IT-консалтинг',
    desc: 'Аудит, архитектура, code review и оптимизация существующих продуктов.',
    price: 'от $150/час',
    num: '06',
  },
]

export function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const reduce = useReducedMotion()

  return (
    <section id="services" ref={ref} className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="flex flex-col gap-8 border-b border-base-line pb-14 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: reduce ? 0.01 : 0.5 }}
            className="max-w-3xl"
          >
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-copper">Услуги</p>
            <h2 className="mt-4 font-display text-display-lg font-semibold text-sand">
              Полный цикл —
              <span className="block text-sand-muted">от идеи до продакшена</span>
            </h2>
          </motion.div>
          <p className="max-w-sm text-sm leading-relaxed text-sand-muted">
            Цены с портфолио GA-DEV — ориентир. Точную смету считаем после разбора задачи.
          </p>
        </div>

        <div className="mt-10 grid gap-px bg-base-line sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <motion.article
              key={item.num}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: reduce ? 0 : 0.05 * i, duration: reduce ? 0.01 : 0.45 }}
              className="group bg-base p-8 transition-colors duration-300 hover:bg-base-lift"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-copper">{item.num}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-sand-dim">{item.price}</span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold text-sand transition group-hover:text-copper-glow">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-sand-muted">{item.desc}</p>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 text-sm text-sand-dim transition hover:text-copper-glow"
              >
                Обсудить
                <span aria-hidden>→</span>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
