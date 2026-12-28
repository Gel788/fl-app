import { useState } from 'react'

const items = [
  {
    q: 'Сколько стоит разработка сайта?',
    a: 'Стоимость зависит от сложности, функциональности и дизайна. Простой лендинг — от 50 000 ₽, корпоративный сайт — от 150 000 ₽, интернет-магазин — от 300 000 ₽. Точную стоимость считаем после анализа требований.',
  },
  {
    q: 'Сколько времени занимает разработка?',
    a: 'Лендинг — 1–2 недели, корпоративный сайт — 3–6 недель, интернет-магазин — 6–12 недель, мобильное приложение — 8–16 недель. Сроки зависят от сложности.',
  },
  {
    q: 'Делаете ли вы мобильные приложения?',
    a: 'Да, для iOS и Android: React Native, Flutter и нативная разработка. Можно начать с нуля или портировать веб-версию.',
  },
  {
    q: 'Есть ли поддержка после запуска?',
    a: 'Да. Техническая поддержка, обновления и мониторинг. Гарантийный период — 6 месяцев, дальше — по договору.',
  },
  {
    q: 'Работаете ли вы с существующими проектами?',
    a: 'Да: доработка, редизайн, аудит и оптимизация производительности и UX.',
  },
  {
    q: 'Какие технологии используете?',
    a: 'Frontend: React, Vue.js, TypeScript, Next.js. Backend: Node.js, Python, PHP, Go. Базы: PostgreSQL, MongoDB, Redis. Облака: AWS, Google Cloud, Vercel.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.32em] text-copper">FAQ</p>
        <h2 className="mt-4 font-display text-display-lg font-semibold text-sand">Частые вопросы</h2>
        <div className="mt-10 divide-y divide-base-line border-y border-base-line">
          {items.map((item, i) => {
            const expanded = open === i
            return (
              <div key={item.q}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : i)}
                >
                  <span className="font-display text-lg text-sand sm:text-xl">{item.q}</span>
                  <span className="font-mono text-copper">{expanded ? '−' : '+'}</span>
                </button>
                {expanded && <p className="pb-5 text-sm leading-relaxed text-sand-muted sm:text-[16px]">{item.a}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
