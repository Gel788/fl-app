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
  return (
    <section id="reviews" className="relative scroll-mt-28 py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <p className="text-sm uppercase tracking-[0.22em] text-[#ff8a54]">Результаты</p>
        <h2 className="mt-4 max-w-3xl font-display text-display-lg font-medium text-sand">Цифры из материалов кейсов</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((item) => (
            <blockquote key={item.project} className="glass-panel flex h-full flex-col rounded-[24px] p-6">
              <p className="font-display text-lg font-medium text-sand">{item.project}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-sand-muted">{item.quote}</p>
              <footer className="mt-5 text-xs text-sand-dim">{item.source}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
