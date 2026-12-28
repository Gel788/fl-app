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
    <section id="faq" className="relative scroll-mt-28 py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <p className="text-sm uppercase tracking-[0.22em] text-[#ff8a54]">FAQ</p>
        <h2 className="mt-4 font-display text-display-lg font-medium text-sand">Частые вопросы</h2>
        <div className="glass-panel mt-10 divide-y divide-white/10 rounded-[28px] px-5 sm:px-8">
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
                  <span className="font-display text-[16px] text-sand sm:text-xl">{item.q}</span>
                  <span className="text-[#ff4d1a]">{expanded ? '−' : '+'}</span>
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
