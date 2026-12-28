import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

const outcomes = [
  {
    project: 'WeBench',
    quote:
      'В первые полгода пользования системой были собраны данные от более чем тысячи компаний. Сервис используют более 300 компаний по модели подписки.',
    source: 'Описание кейса WeBench',
  },
  {
    project: 'Амадент М',
    quote:
      'CRM для медцентра и стоматологии: записи, медкарты и аналитика. В материалах кейса зафиксирован рост записей на 50% и эффективности врачей на 35%.',
    source: 'Описание кейса Амадент М',
  },
  {
    project: 'Action 360',
    quote:
      'Платформа закрывает продажи, контроль сотрудников и электронный документооборот. В описании кейса — рост эффективности продаж на 40%.',
    source: 'Описание кейса Action 360',
  },
  {
    project: 'Продаю море',
    quote:
      'Веб, мобильное приложение и ЭДО между клиентом и туроператором. В материалах проекта: +150% онлайн-бронирований и −80% времени на документы.',
    source: 'Описание кейса Продаю море',
  },
  {
    project: 'Альфа-Банк 1.2',
    quote:
      'Участие в релизе мобильного приложения: навигация, отрисовка и UX. В заметках по релизу — снижение крашей на 42% и ускорение платежных сценариев на 18%.',
    source: 'Заметки по релизу Альфа-Банк',
  },
  {
    project: 'Госуслуги ЭДО',
    quote:
      'Модуль электронного документооборота: подписи, маршруты и аудит. В описании кейса — сокращение времени согласования на 29%.',
    source: 'Описание кейса ЭДО',
  },
]

export function Reviews() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduce = useReducedMotion()

  return (
    <section id="reviews" ref={ref} className="relative scroll-mt-24 border-y border-base-line bg-base-lift py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.32em] text-copper">Отзывы</p>
          <h2 className="mt-4 font-display text-display-lg font-semibold text-sand">
            Результаты проектов
            <span className="block text-sand-muted">по материалам кейсов, без выдуманных цитат</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {outcomes.map((item, i) => (
            <motion.blockquote
              key={item.project}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: reduce ? 0 : 0.05 * i, duration: reduce ? 0.01 : 0.4 }}
              className="flex h-full flex-col border border-base-line bg-base p-6"
            >
              <p className="font-display text-xl text-copper-glow">{item.project}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-sand-muted">{item.quote}</p>
              <footer className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-sand-dim">
                {item.source}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
