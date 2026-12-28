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
    <section id="reviews" ref={ref} className="relative scroll-mt-24 border-y border-white/10 py-20 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="max-w-2xl">
          <p className="text-sm text-sand-muted">Результаты</p>
          <h2 className="mt-3 font-display text-display-lg font-medium text-sand">Цифры из материалов кейсов</h2>
        </motion.div>

        <div className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((item, i) => (
            <motion.blockquote
              key={item.project}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: reduce ? 0 : 0.04 * i, duration: reduce ? 0.01 : 0.4 }}
              className="flex h-full flex-col rounded-[20px] border border-white/10 bg-base-card p-6"
            >
              <p className="font-display text-[16px] font-medium text-sand">{item.project}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-sand-muted">{item.quote}</p>
              <footer className="mt-5 text-xs text-sand-dim">{item.source}</footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
