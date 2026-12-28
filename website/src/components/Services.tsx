import { motion } from 'framer-motion'
import { useState } from 'react'

const items = [
  { title: 'Веб-разработка', desc: 'Лендинги, кабинеты и SaaS на React, Vue и Node.js.', price: 'от $2,000' },
  { title: 'Мобильные приложения', desc: 'iOS и Android: React Native, Flutter и нативная разработка.', price: 'от $3,500' },
  { title: 'Backend и API', desc: 'REST и GraphQL, базы данных, безопасность и интеграции.', price: 'от $1,800' },
  { title: 'UI / UX', desc: 'Исследование, прототипы, дизайн-система и интерфейс.', price: 'от $1,200' },
  { title: 'DevOps и деплой', desc: 'AWS, Docker, Kubernetes, CI/CD и мониторинг.', price: 'от $1,500' },
  { title: 'IT-консалтинг', desc: 'Аудит, архитектура, code review и оптимизация.', price: 'от $150/час' },
]

export function Services() {
  const [active, setActive] = useState(0)

  return (
    <section id="services" className="relative scroll-mt-28 py-24 sm:py-32">
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <p className="pointer-events-none absolute bottom-8 right-0 hidden max-w-[42%] text-right font-display text-[4.2vw] leading-[0.9] text-[#ff4d1a]/20 lg:block">
          {items[active].title}
        </p>
        <p className="text-sm uppercase tracking-[0.22em] text-[#ff8a54]">Услуги</p>
        <h2 className="mt-4 max-w-4xl font-display text-display-lg font-medium text-sand">От идеи до продакшена</h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-sand-muted">Цены — ориентир. Смету считаем после разбора задачи.</p>

        <div className="mt-12 border-t border-white/10">
          {items.map((item, index) => {
            const lit = active === index
            return (
              <motion.article
                key={item.title}
                onMouseEnter={() => setActive(index)}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                className={`grid gap-3 border-b border-white/10 py-6 transition duration-300 md:grid-cols-[120px_1fr_auto] md:items-center ${
                  lit ? 'bg-[linear-gradient(90deg,rgb(255_77_26_/_0.12),transparent_55%)]' : ''
                }`}
              >
                <p className={`font-display text-5xl font-medium sm:text-6xl ${lit ? 'text-[#ff4d1a]' : 'text-white/25'}`}>
                  {String(index + 1).padStart(2, '0')}
                </p>
                <div>
                  <h3 className="font-display text-2xl font-medium text-sand sm:text-3xl">{item.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-sand [text-shadow:0_1px_12px_rgb(0_0_0_/_0.85)]">{item.desc}</p>
                </div>
                <p className="text-sm text-sand-muted">{item.price}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
