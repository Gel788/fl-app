export type CaseMetric = { label: string; value: string }

export type CaseCategory =
  | 'all'
  | 'realty'
  | 'dental'
  | 'construction'
  | 'crm'
  | 'horeca'
  | 'beauty'
  | 'market'
  | 'product'

export type CaseDetail = {
  lead?: string
  summary: string
  role?: string
  challenges?: string[]
  solution?: string[]
  stack?: string[]
  metrics?: CaseMetric[]
}

export type CaseStudy = {
  id: string
  tag: string
  category: Exclude<CaseCategory, 'all'>
  title: string
  desc: string
  cover: string
  logo?: string
  gallery: string[]
  accent: string
  featured?: boolean
  href?: string
  repo?: string
  detail?: CaseDetail
}

const base = '/cases'

export const caseFilters: { id: CaseCategory; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'realty', label: 'Недвижимость' },
  { id: 'dental', label: 'Стоматология' },
  { id: 'construction', label: 'Стройка' },
  { id: 'crm', label: 'CRM' },
  { id: 'horeca', label: 'Еда / HoReCa' },
  { id: 'beauty', label: 'Бьюти' },
  { id: 'market', label: 'Маркет / платформы' },
  { id: 'product', label: 'Продукты' },
]

export const caseStudies: CaseStudy[] = [
  {
    id: 'action360',
    tag: 'CRM · ERP',
    category: 'crm',
    title: 'Action 360',
    desc: 'CRM/ERP: продажи, контроль сотрудников, документооборот и аналитика в реальном времени.',
    cover: `${base}/Action360/cover.png`,
    logo: `${base}/Action360/logo.png`,
    gallery: [],
    accent: 'from-amber-500/20 to-transparent',
    featured: true,
    href: 'https://action-360-crm.vercel.app',
    repo: 'https://github.com/Gel788/action-360-crm',
    detail: {
      lead: 'Комплексная платформа автоматизации бизнес-процессов Action 360.',
      summary:
        'Система управления продажами, сотрудниками и электронным документооборотом. В репозитории — дашборд, клиенты, сделки, задачи, HR и документы на React и TypeScript.',
      role: 'Продукт, интерфейс, CRM-модули',
      solution: [
        'CRM: клиентская база, воронка, задачи и история взаимодействий.',
        'HR: сотрудники, рабочее время и производительность.',
        'Документооборот и аналитика с дашбордами.',
      ],
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'React Router', 'Recharts'],
    },
  },
  {
    id: 'meri-estate',
    tag: 'Недвижимость · PropTech',
    category: 'realty',
    title: 'Meri Estate / Meri Movs',
    desc: 'Один проект агентства недвижимости: сайт merimovs.ru, каталог, фильтры, карта и iOS-приложение Meri Movs.',
    cover: `${base}/Merimovs/cover.png`,
    gallery: [`${base}/Merimovs/screen-2.png`, `${base}/Merimovs/screen-3.png`],
    accent: 'from-sky-500/20 to-transparent',
    featured: true,
    repo: 'https://github.com/Gel788/meri-estate',
    detail: {
      lead: 'Meri Estate и Meri Movs — один контур недвижимости, без отдельного дубля.',
      summary:
        'В портфолио есть сайт и мобильные клиенты merimovs.ru: каталог, поиск, заявки и связь с брокером. Публичный репозиторий meri-estate описывает поиск недвижимости с фильтрами, картой и калькулятором ипотеки; README — iOS-приложение Meri Movs: продажа и аренда, избранное, карточка объекта, связь с агентом.',
      role: 'Продукт, UI/UX, веб, мобильное приложение',
      stack: ['React', 'React Native', 'SwiftUI', 'MapKit', 'TypeScript'],
    },
  },
  {
    id: 'amadent',
    tag: 'Стоматология · CRM',
    category: 'dental',
    title: 'Amadent / Амадент М360',
    desc: 'CRM для медцентра и стоматологии: записи, медкарты, финансы и аналитика. В материалах владельца проект также фигурирует как Amadentwallet.',
    cover: `${base}/Амадент М/1uhuGO.jpg`,
    logo: `${base}/AmadentM/logo-amadent.svg`,
    gallery: [
      `${base}/Амадент М/photo.png`,
      `${base}/Амадент М/1uhuGO.jpg`,
      `${base}/Амадент М/crm-zadachi-i-zvonki(1).jpeg`,
    ],
    accent: 'from-rose-500/15 to-transparent',
    detail: {
      summary:
        'Специализированная CRM под расписание врачей, медкарты и финансы. Учтены конфиденциальность данных и сценарии регистратуры и администрации.',
      stack: ['React', 'Node.js', 'PostgreSQL', 'GraphQL', 'TypeScript', 'Docker', 'AWS'],
      metrics: [
        { label: 'Записи', value: '+50%' },
        { label: 'Эффективность', value: '+35%' },
      ],
    },
  },
  {
    id: 'dentasmart',
    tag: 'Стоматология · CRM',
    category: 'dental',
    title: 'DentaSmart Pro',
    desc: 'CRM для стоматологических клиник: пациенты, расписание, планы лечения, финансы и склад.',
    cover: `${base}/DentaSmart/cover.svg`,
    gallery: [],
    accent: 'from-teal-500/15 to-transparent',
    repo: 'https://github.com/Gel788/dentasmart-pro',
    detail: {
      lead: 'Мультифилиальная CRM с ролями владельца, врача и ресепшена.',
      summary:
        'Репозиторий описывает CRM «Седракович Дент» / DentaSmart Pro: веб-приложение с мультифилиальностью, RBAC и модулями пациентов, клиники, финансов, склада, лаборатории, маркетинга и аналитики. Публичный homepage в карточке репозитория не указан.',
      stack: ['Next.js 15', 'NestJS 11', 'PostgreSQL', 'Prisma', 'TypeScript', 'Tailwind CSS'],
      solution: [
        'Пациенты, расписание и филиалы.',
        'Планы лечения, финансы, склад и лаборатория.',
        'Виджет онлайн-записи и роли доступа.',
      ],
    },
  },
  {
    id: 'ama-medical',
    tag: 'Медицина',
    category: 'dental',
    title: 'Медицинский центр Ама',
    desc: 'Сайт медцентра: услуги, врачи, запись на приём, кабинет пациента и оплата.',
    cover: `${base}/AmaMedical/cover.svg`,
    gallery: [],
    accent: 'from-cyan-500/15 to-transparent',
    repo: 'https://github.com/Gel788/ama-medical-center',
    detail: {
      summary:
        'Веб-приложение медицинского центра «Ама»: информация о клинике и услугах, список врачей, личный кабинет пациента, запись на приём, история посещений и оплата услуг.',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    },
  },
  {
    id: 'mls-holding',
    tag: 'Стройка · холдинг',
    category: 'construction',
    title: 'МЛС-Строй',
    desc: 'Корпоративный сайт холдинга: производство камня и аренда спецтехники.',
    cover: `${base}/MlsHolding/cover.svg`,
    gallery: [],
    accent: 'from-stone-400/20 to-transparent',
    href: 'https://mls-holding.vercel.app',
    repo: 'https://github.com/Gel788/mls-holding',
    detail: {
      lead: 'Единая витрина группы компаний МЛС-Строй.',
      summary:
        'Корпоративный лендинг холдинга с переходами на mls-shop.ru (производство и продажа камня) и mls-rent.ru (аренда спецтехники). На сайте — направления бизнеса, контакты и география работы.',
      stack: ['HTML', 'CSS', 'JavaScript'],
    },
  },
  {
    id: 'mls-stroy',
    tag: 'Стройка · спецтехника',
    category: 'construction',
    title: 'МЛС-СТРОЙ · аренда',
    desc: 'Премиальный сайт аренды спецтехники в Москве и МО: парк, подача, заявка.',
    cover: `${base}/MlsStroy/cover.svg`,
    gallery: [],
    accent: 'from-yellow-600/20 to-transparent',
    href: 'https://mls-stroy-website.vercel.app',
    repo: 'https://github.com/Gel788/mls-stroy-website',
    detail: {
      summary:
        'Сайт аренды спецтехники МЛС-СТРОЙ для Москвы и Московской области. В описании репозитория: React, Vite и Framer Motion. На витрине — экскаваторы, погрузчики, катки и тягачи.',
      stack: ['React', 'Vite', 'Framer Motion'],
    },
  },
  {
    id: 'eva-stroy',
    tag: 'Стройка · спецтехника',
    category: 'construction',
    title: 'Ева Строй',
    desc: 'Аренда спецтехники: экскаваторы, катки, погрузчики и тягачи с выездом на объект.',
    cover: `${base}/EvaStroy/cover.png`,
    gallery: [],
    accent: 'from-amber-700/20 to-transparent',
    href: 'https://eva-stroy-rent.vercel.app',
    repo: 'https://github.com/Gel788/eva-stroy-rent',
    detail: {
      summary:
        'Живой сайт «Ева Строй | Аренда спецтехники»: подбор комплекта под объект, техника с экипажем, каталог катков, погрузчиков, экскаваторов и коммерческого транспорта.',
    },
  },
  {
    id: 'asatryan',
    tag: 'Стройка · отделка',
    category: 'construction',
    title: 'ИП Асатрян',
    desc: 'Сайт отделочных работ полного цикла: квартиры, дома, офисы, школы и детские сады.',
    cover: `${base}/Asatryan/cover.svg`,
    gallery: [],
    accent: 'from-stone-500/15 to-transparent',
    href: 'https://asatryan-remont.vercel.app',
    repo: 'https://github.com/Gel788/asatryan-remont',
    detail: {
      summary:
        'Сайт ИП Асатрян — отделочные работы полного цикла. На сайте: услуги по квартирам, коммерции и социальным объектам, договор, замер и смета.',
      stack: ['React', 'TypeScript', 'Vite'],
    },
  },
  {
    id: 'stroimdom',
    tag: 'Стройка · двери',
    category: 'construction',
    title: 'A-1 StroimDom',
    desc: 'Каталог премиальных дверей: скрытые системы, шпон, стекло, монтаж и сервис.',
    cover: `${base}/StroimDom/cover.png`,
    gallery: [],
    accent: 'from-neutral-400/15 to-transparent',
    href: 'https://a-1-stroim-dom2.vercel.app',
    repo: 'https://github.com/Gel788/A-1-StroimDom2',
    detail: {
      summary:
        'Сайт A-1 StroimDom: каталог дверей, скрытые системы, акустика, терморазрыв, этапы замера, производства и монтажа. Публичный homepage репозитория открывается.',
    },
  },
  {
    id: 'brutal-wood',
    tag: 'Автоматизация объявлений',
    category: 'construction',
    title: 'Brutal Wood',
    desc: 'Система управления объявлениями: каталог, фото, категории и расписание публикаций.',
    cover: `${base}/BrutalWood/cover.svg`,
    gallery: [],
    accent: 'from-amber-900/25 to-transparent',
    repo: 'https://github.com/Gel788/brutal-wood',
    detail: {
      summary:
        'Репозиторий Brutal Wood — Avito Auto Poster. README описывает систему управления объявлениями: список, добавление, редактирование, категории, фотографии и расписание публикаций. Отдельного homepage нет.',
      stack: ['Python'],
    },
  },
  {
    id: 'kickoff',
    tag: 'CRM · спорт',
    category: 'crm',
    title: 'Kickoff',
    desc: 'Операционная платформа футбольных лиг: матчдень, реестр, протокол и API.',
    cover: `${base}/Kickoff/cover.svg`,
    gallery: [],
    accent: 'from-emerald-500/15 to-transparent',
    repo: 'https://github.com/Gel788/kickoff-crm',
    detail: {
      summary:
        'Kickoff — операционная платформа футбольных лиг. В README: лендинг, кабинет лиги, матчдень, роли судьи, тренера, делегата и врача, PDF заявок и протоколов, API v1.',
      stack: ['TypeScript', 'Next.js'],
    },
  },
  {
    id: 'prodayu-more',
    tag: 'Travel · HoReCa',
    category: 'horeca',
    title: 'Продаю море',
    repo: 'https://github.com/Gel788/prozayumore',
    desc: 'Туристическая платформа: веб, мобильное приложение и ЭДО между клиентом и туроператором.',
    cover: `${base}/ПродаюМоре/prodayu-cover.png`,
    logo: `${base}/ПродаюМоре/logo-prodayu-more.svg`,
    gallery: [`${base}/ПродаюМоре/prodayu-screen-2.png`],
    accent: 'from-cyan-500/20 to-transparent',
    detail: {
      lead: 'Комплексная экосистема бронирования и документооборота для туроператора.',
      summary:
        'Веб, мобильные клиенты и контур ЭДО: каталог, оплаты, договоры и ваучеры. Публичный репозиторий prozayumore описывает iOS-приложение Tour Finder на SwiftUI: поиск туров, избранное, кабинет и карточка тура.',
      role: 'Продукт, дизайн-система, веб, мобайл, бэкенд, интеграции',
      stack: ['React', 'React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
      metrics: [
        { label: 'Онлайн-брони', value: '+150%' },
        { label: 'Документы', value: '−80% время' },
        { label: 'Конверсия', value: '+65%' },
      ],
    },
  },
  {
    id: 'webench',
    tag: 'B2B · Analytics',
    category: 'product',
    title: 'WeBench',
    desc: 'Платформа бенчмаркинга и аналитики операционных данных для промышленности (DE).',
    cover: `${base}/WeBench/4.png`,
    logo: `${base}/WeBench/logo-webench.svg`,
    gallery: [`${base}/WeBench/2.png`, `${base}/WeBench/3.png`],
    accent: 'from-violet-500/20 to-transparent',
    detail: {
      summary:
        'Подписочная B2B-платформа для сравнения KPI между компаниями: профили, каталог сервисов, дашборды и тикет-система поддержки. Локализация EN/DE.',
      stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    },
  },
  {
    id: 'astech',
    tag: 'Automotive',
    category: 'product',
    title: 'Astech',
    desc: 'Облачная платформа для диагностики ТС: VIN, ИИ-отчёты, LPR и интеграции.',
    cover: `${base}/Astech/image_1.png`,
    logo: `${base}/Astech/logo-astech.svg`,
    gallery: [`${base}/Astech/image_2.png`, `${base}/Astech/image_3.png`],
    accent: 'from-amber-500/20 to-transparent',
    detail: {
      summary:
        'Микросервисная платформа: VIN-декодер, отчёты диагностики с ИИ, LPR и админка. Интеграции с внешними базами и биллингом.',
      stack: ['TypeScript', 'Node.js', 'AWS', 'Kubernetes', 'Stripe', 'Pusher'],
    },
  },
  {
    id: 'womansy',
    tag: 'Health · Femtech',
    category: 'product',
    title: 'Womansy',
    desc: 'Мобильный трекер женского здоровья: цикл, контент и забота о самочувствии.',
    cover: `${base}/Womansy/18.jpg`,
    logo: `${base}/Womansy/logo-womansy.svg`,
    gallery: [`${base}/Womansy/19.jpg`],
    accent: 'from-pink-500/15 to-transparent',
    detail: {
      summary:
        'Мобильное приложение с трекингом цикла, контентом и приватностью данных. Уделили внимание UX быстрых вводов и спокойной визуальной подаче.',
      stack: ['React Native', 'TypeScript'],
    },
  },
  {
    id: 'lighteams',
    tag: 'HR · B2B',
    category: 'product',
    title: 'LighTeams',
    desc: 'Платформа для проектов и HR: задачи, онбординг, тайм-трекер и база знаний.',
    cover: `${base}/LighTeams/image_2_lighteams.png`,
    logo: `${base}/LighTeams/logo-lighteams.svg`,
    gallery: [
      `${base}/LighTeams/Liquid_Konvertiert.svg_4__0.jpg`,
      `${base}/LighTeams/Liquid_Konvertiert.svg_14.png`,
    ],
    accent: 'from-sky-500/15 to-transparent',
    detail: {
      summary:
        'Внутренний инструмент вырос в B2B-продукт: проекты, HR-заявки, тайм-трекер, база знаний и лента новостей — с гибкими доступами.',
      stack: ['React', 'React Native', 'TypeScript'],
    },
  },
  {
    id: 'alfa-bank',
    tag: 'Fintech',
    category: 'product',
    title: 'Альфа-Банк',
    desc: 'Участие в релизе 1.2 мобильного приложения: интерфейс, стабильность и платёжные сценарии.',
    cover: `${base}/Alfa/Mobilnoe-prilozhenie-Alfa-Bank.jpg`,
    logo: `${base}/Alfa/logo-alfabank.svg`,
    gallery: [`${base}/Alfa/21a34196a4b99b150407e529af4ae217.jpg`],
    accent: 'from-red-500/20 to-transparent',
    detail: {
      lead: 'Релиз 1.2: стабильность и UX мобильного банка.',
      summary:
        'Участие в релизе 1.2 мобильного приложения Альфа-Банка. Обновлены экраны и навигация, оптимизирована отрисовка, улучшены шрифты, переходы и жесты.',
      role: 'Мобильная разработка · UI/UX',
      stack: ['React Native', 'TypeScript', 'Redux Toolkit', 'Reanimated'],
      metrics: [
        { label: 'Краши по релизу', value: '−42%' },
        { label: 'Платёж / перевод', value: '−18% время' },
      ],
    },
  },
  {
    id: 'fora-bank',
    tag: 'Fintech',
    category: 'product',
    title: 'Фора Банк',
    desc: 'Мобильный банк: платежи, карты и стабильный UX под высокой нагрузкой.',
    cover: `${base}/ForaBank/fora5-17032020.png`,
    logo: `${base}/ForaBank/logo.svg`,
    gallery: [`${base}/ForaBank/3V2ljQEqjMVQ2ZAJKqYyFSp5U7fixWt2.jpg`],
    accent: 'from-teal-500/25 to-transparent',
    detail: {
      lead: 'Ключевые сценарии мобильного банка: скорость, доступность и предсказуемость интерфейса.',
      summary:
        'Усилили мобильное приложение Фора Банка: платёжные потоки и экраны карт, меньше лишних шагов в частых операциях, стабильнее анимации и навигация.',
      role: 'Мобильная разработка · UI/UX · перформанс',
      stack: ['React Native', 'TypeScript', 'Redux Toolkit', 'Reanimated'],
    },
  },
  {
    id: 'edo',
    tag: 'Gov · ЭДО',
    category: 'product',
    title: 'Госуслуги ЭДО',
    desc: 'Модуль электронного документооборота: подписи, маршруты, аудит и наблюдаемость.',
    cover: `${base}/Gosuslugi/220.jpg`,
    logo: `${base}/Gosuslugi/logo-edo.svg`,
    gallery: [],
    accent: 'from-emerald-500/15 to-transparent',
    detail: {
      summary:
        'Модуль ЭДО в экосистеме Госуслуг: формирование, подписание и валидация документов, маршрутизация по ролям, уведомления, аудит и идемпотентность операций.',
      stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Kafka', 'OpenAPI'],
      metrics: [{ label: 'Согласования', value: '−29% время' }],
    },
  },
  {
    id: 'dent-giloyan',
    tag: 'Стоматология',
    category: 'dental',
    title: 'Dent Giloyan',
    desc: 'Стоматологический проект из списка работ студии. Публичного репозитория с описанием нет — кейс оставлен по названию и направлению.',
    cover: `${base}/DentGiloyan/cover.svg`,
    gallery: [],
    accent: 'from-rose-400/15 to-transparent',
    detail: {
      summary:
        'Проект в направлении стоматологии. Отдельного публичного описания, стека и живой ссылки в открытых источниках нет, поэтому кейс ограничен названием и направлением.',
    },
  },
  {
    id: 'zaven-smile',
    tag: 'Стоматология',
    category: 'dental',
    title: 'ZavenSmile',
    desc: 'План улыбки: кабинет врача и ссылка пациенту. Рядом в материалах владельца — zaven-smile-plan и zaven-wallet.',
    cover: `${base}/ZavenSmile/cover.svg`,
    gallery: [],
    accent: 'from-teal-400/15 to-transparent',
    detail: {
      summary:
        'Репозиторий zaven-smile-plan описывает MVP: кабинет врача, ссылка пациенту, инструкция, опрос, фото и PDF. Отдельные пункты zaven-wallet в открытых источниках не раскрыты — в кейс не добавлялись вымышленные функции кошелька.',
      stack: ['Next.js'],
    },
  },
  {
    id: 'zaven-sedrakovich',
    tag: 'Стоматология',
    category: 'dental',
    title: 'Zavensedrakovich.ru',
    desc: 'Сайт стоматологического направления. Репозиторий закрытый, публичный homepage сейчас не открывается.',
    cover: `${base}/ZavenSedrakovich/cover.svg`,
    gallery: [],
    accent: 'from-cyan-400/15 to-transparent',
    detail: {
      summary:
        'В списке работ владельца есть Zavensedrakovich.ru. Одноимённый репозиторий существует, но закрыт; заявленный homepage zavensedrakovichru.vercel.app на момент сборки кейса отвечал 404. Описание ограничено названием и направлением.',
    },
  },
  {
    id: 'salon-crm',
    tag: 'CRM · салон',
    category: 'crm',
    title: 'CRM салона',
    desc: 'CRM для салона: журнал, клиенты и касса. Публичный контур AM Beauty SaaS.',
    cover: `${base}/SalonCrm/cover.png`,
    gallery: [],
    accent: 'from-fuchsia-400/15 to-transparent',
    href: 'https://am-beauty-saas.vercel.app',
    repo: 'https://github.com/Gel788/am-beauty-saas',
    detail: {
      summary:
        'Публичный сайт am-beauty-saas открывается как вход в студию: журнал, клиенты и касса салона. Это отдельный кейс от витрины AM Beauty.',
      stack: ['TypeScript'],
    },
  },
  {
    id: 'profi-crm',
    tag: 'CRM',
    category: 'crm',
    title: 'Profi CRM',
    desc: 'CRM продаж: контакты, лиды, сделки, задачи и коммуникации.',
    cover: `${base}/ProfiCrm/cover.svg`,
    gallery: [],
    accent: 'from-amber-400/15 to-transparent',
    detail: {
      summary:
        'Репозиторий ania-profi-crm описывает рабочую CRM: контакты, лиды, конвертация в сделку, стадии, задачи, email и звонки, KPI на дашборде. Публичного homepage нет.',
      stack: ['NestJS', 'Next.js', 'Prisma', 'TypeScript'],
    },
  },
  {
    id: 'the-byk',
    tag: 'HoReCa',
    category: 'horeca',
    title: 'The Бык',
    desc: 'Доставка еды и админ-контур сети: рестораны, меню, заказы и бронирования.',
    cover: `${base}/TheByk/cover.png`,
    gallery: [],
    accent: 'from-orange-500/20 to-transparent',
    href: 'https://byk-food-delivery.vercel.app',
    repo: 'https://github.com/Gel788/byk-food-delivery',
    detail: {
      summary:
        'Публичный репозиторий byk-food-delivery: веб-приложение заказа еды, рестораны, меню, корзина, кабинет и бронирование. byk-full-project описывает админ-панель сети THE БЫК, THE ПИВО, MOSCA и THE ГРУЗИЯ.',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    },
  },
  {
    id: 'the-pivo',
    tag: 'HoReCa',
    category: 'horeca',
    title: 'The Pivo',
    desc: 'Админ-панель сети ресторанов The Pivo: меню, заказы, бронирования и аналитика.',
    cover: `${base}/ThePivo/cover.svg`,
    gallery: [],
    accent: 'from-yellow-600/15 to-transparent',
    repo: 'https://github.com/Gel788/the-pivo-admin',
    detail: {
      summary:
        'Публичный репозиторий the-pivo-admin: административная панель сети The Pivo — аналитика, меню, заказы, рестораны, пользователи и бронирования. Живой homepage сейчас показывает только тестовый статус соединения.',
      stack: ['React', 'TypeScript', 'Material-UI', 'Redux Toolkit'],
    },
  },
  {
    id: 'nas-horeca',
    tag: 'HoReCa',
    category: 'horeca',
    title: 'НАС HoReCa',
    desc: 'Сайт проекта НАС: аудит заведения, школа персонала и открытие под ключ.',
    cover: `${base}/NasHoreca/cover.png`,
    gallery: [],
    accent: 'from-stone-400/15 to-transparent',
    href: 'https://nas-horeca.vercel.app',
    detail: {
      summary:
        'Публичный сайт nas-horeca.vercel.app описывает НАС как практику для HoReCa: аудит, обучение персонала и запуск заведения. Репозитории nas-horeca и nas-horeca-web закрытые; в кейс взято только то, что видно на живом сайте.',
    },
  },
  {
    id: 'am-beauty',
    tag: 'Бьюти · e-commerce',
    category: 'beauty',
    title: 'AM Beauty',
    desc: 'Витрина премиальной косметики: каталог формул, карточки средств и корзина.',
    cover: `${base}/AmBeauty/cover.png`,
    gallery: [],
    accent: 'from-pink-400/15 to-transparent',
    href: 'https://am-beauty-three.vercel.app',
    repo: 'https://github.com/Gel788/am-beauty',
    detail: {
      summary:
        'Публичный репозиторий am-beauty и сайт AM Beauty — премиальная косметика. На витрине каталог средств, состав и карточки продуктов. В списке владельца проект также назван am-beauty-look.',
      stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    },
  },
  {
    id: 'luna-bianca',
    tag: 'Бьюти · dental cosmetic',
    category: 'beauty',
    title: 'Luna Bianca',
    desc: 'Интерактивный прототип Dental & Cosmetic: UI kit и мобильные экраны.',
    cover: `${base}/LunaBianca/cover.png`,
    gallery: [],
    accent: 'from-violet-300/15 to-transparent',
    href: 'https://luna-bianca-app.vercel.app',
    repo: 'https://github.com/Gel788/luna-bianca-app',
    detail: {
      summary:
        'Публичный сайт luna-bianca-app: Luna Bianca, Dental & Cosmetic, интерактивный прототип и UI kit. Репозиторий на Next.js и TypeScript, отдельного README нет.',
      stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    },
  },
  {
    id: 'jc-market',
    tag: 'Маркетплейс',
    category: 'market',
    title: 'JC Market',
    desc: 'Маркетплейс-направление из списка работ студии. Публичного репозитория с этим именем нет.',
    cover: `${base}/JcMarket/cover.svg`,
    gallery: [],
    accent: 'from-sky-400/15 to-transparent',
    detail: {
      summary:
        'Проект в группе маркетплейсов и платформ. Открытого репозитория JC MARKET с описанием и стеком нет, поэтому кейс ограничен названием и направлением.',
    },
  },
  {
    id: 'joycity-hub',
    tag: 'Маркетплейс',
    category: 'market',
    title: 'JOYCITY Hub',
    desc: 'Хабы поддержки селлеров Wildberries: каталог, заявка селлера и модерация.',
    cover: `${base}/JoycityHub/cover.png`,
    gallery: [],
    accent: 'from-indigo-400/15 to-transparent',
    href: 'https://joycity-hub.vercel.app',
    repo: 'https://github.com/Gel788/joycity-hub',
    detail: {
      summary:
        'Публичный README: кураторский хаб поддержки селлеров Wildberries. Покупки на WB, заявки проходят ручную модерацию. Потоки покупателя, селлера и админа.',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    },
  },
  {
    id: 'joycity',
    tag: 'Платформа',
    category: 'market',
    title: 'JoyCity / Джой плейс',
    desc: 'Цифровая платформа группы JoyCity: хаб направлений, кабинет и мини-CRM.',
    cover: `${base}/Joycity/cover.svg`,
    gallery: [],
    accent: 'from-blue-400/15 to-transparent',
    detail: {
      summary:
        'Репозиторий joycity-platform описывает единую платформу группы JoyCity: хаб, направления, личный кабинет и мини-CRM вместо нескольких отдельных сайтов. Публичного homepage нет.',
      stack: ['Next.js', 'React', 'TypeScript'],
    },
  },
  {
    id: 'furniture-stile',
    tag: 'Мебель · e-commerce',
    category: 'product',
    title: 'Furniture Style',
    desc: 'Каталог премиальной мебели из дуба: коллекции, карточки и шоурум.',
    cover: `${base}/Furniture/cover.svg`,
    gallery: [],
    accent: 'from-amber-700/20 to-transparent',
    href: 'https://furniture-stile.vercel.app',
    detail: {
      summary:
        'Публичный сайт furniture-stile.vercel.app: Furniture Style, каталог мебели по комнатам, карточки моделей и контакты шоурума. Репозиторий закрытый; GitHub-описание: premium furniture store.',
    },
  },
  {
    id: 'sagamon-ae',
    tag: 'E-commerce',
    category: 'product',
    title: 'Sagamon AE',
    desc: 'Витрина музыкальных инструментов в Дубае: гитары, пианино, ударные и аксессуары.',
    cover: `${base}/SagamonAe/cover.png`,
    gallery: [],
    accent: 'from-yellow-500/15 to-transparent',
    href: 'https://sagamon-ae.vercel.app',
    detail: {
      summary:
        'Публичный сайт sagamon-ae.vercel.app: магазин инструментов в Дубае с каталогом по категориям и ценами в дирхамах. Репозиторий закрытый; GitHub-описание: Dubai instrument floor store.',
    },
  },
  {
    id: 'armschool',
    tag: 'Образование',
    category: 'product',
    title: 'Армскул',
    desc: 'Образовательный проект из списка работ студии. Публичного репозитория нет.',
    cover: `${base}/Armschool/cover.svg`,
    gallery: [],
    accent: 'from-red-400/15 to-transparent',
    detail: {
      summary: 'Кейс добавлен по названию и направлению. Открытых фактов о продукте, стеке и ссылке нет.',
    },
  },
  {
    id: 'voiny-hrista',
    tag: 'Проект',
    category: 'product',
    title: 'Воины Христа',
    desc: 'Проект из списка работ студии. Публичного репозитория и описания нет.',
    cover: `${base}/Voiny/cover.svg`,
    gallery: [],
    accent: 'from-amber-300/15 to-transparent',
    detail: {
      summary: 'Кейс добавлен по названию из списка владельца. Открытых фактов о продукте нет.',
    },
  },
  {
    id: 'zavarin',
    tag: 'E-commerce · ювелирный дом',
    category: 'product',
    title: 'Заварин',
    desc: 'Сайт ювелирного дома: каталог православных изделий, кабинет и корзина.',
    cover: `${base}/Zavarin/cover.png`,
    gallery: [],
    accent: 'from-yellow-700/20 to-transparent',
    href: 'https://albetr.vercel.app',
    repo: 'https://github.com/Gel788/Zavarin',
    detail: {
      summary:
        'Публичный репозиторий Zavarin и сайт Ювелирного дома ЗАВАРИН: каталог крестов, икон, колец и других изделий, кабинет, избранное и корзина.',
      stack: ['HTML', 'CSS', 'JavaScript'],
    },
  },
  {
    id: 'napike',
    tag: 'Медиафутбол',
    category: 'product',
    title: 'Лига НаПике',
    desc: 'Лендинг Николая Осипова: Медиалига и турнир «НаПике».',
    cover: `${base}/Napike/cover.png`,
    gallery: [],
    accent: 'from-green-500/15 to-transparent',
    href: 'https://nikolay-osipov-landing.vercel.app',
    repo: 'https://github.com/Gel788/nikolay-osipov-landing',
    detail: {
      summary:
        'Публичный сайт nikolay-osipov-landing: страница Николая Осипова о Медийной футбольной лиге и турнире «НаПике». В подвале указана разработка FL App. Репозиторий публичный, README — шаблон Vite.',
      stack: ['React', 'TypeScript', 'Vite'],
    },
  },
]
