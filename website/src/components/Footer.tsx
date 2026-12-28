import { BRAND, BRAND_TAGLINE, CONTACT_EMAIL, SITE_HOST, SITE_URL, TELEGRAM_BOT, TELEGRAM_BOT_URL } from '../site'

export function Footer() {
  return (
    <footer className="border-t border-base-line bg-base">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8">
        <div className="grid gap-12 border-b border-base-line pb-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img src="/favicon.svg" alt="" className="h-11 w-11 rounded-xl border border-base-line" />
              <div>
                <span className="font-display text-xl font-semibold text-sand">{BRAND}</span>
                <p className="font-mono text-[10px] uppercase tracking-widest text-sand-dim">{BRAND_TAGLINE}</p>
              </div>
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-sand-muted">
              Премиум-студия веб и мобильных продуктов. Сложные проекты, современный стек, измеримый результат.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-sand-dim">Навигация</p>
            <nav className="mt-4 flex flex-col gap-3">
              <a href="#services" className="text-sm text-sand transition hover:text-copper-glow">
                Услуги
              </a>
              <a href="#process" className="text-sm text-sand transition hover:text-copper-glow">
                Процесс
              </a>
              <a href="#cases" className="text-sm text-sand transition hover:text-copper-glow">
                Кейсы
              </a>
              <a href="#reviews" className="text-sm text-sand transition hover:text-copper-glow">
                Отзывы
              </a>
              <a href="#contact" className="text-sm text-sand transition hover:text-copper-glow">
                Контакты
              </a>
            </nav>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-sand-dim">Связь</p>
            <a href={SITE_URL} className="mt-4 block text-sm text-copper-glow">
              {SITE_HOST}
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-2 block text-sm text-sand hover:text-copper-glow">
              {CONTACT_EMAIL}
            </a>
            <a href={TELEGRAM_BOT_URL} className="mt-2 block text-sm text-sand hover:text-copper-glow" target="_blank" rel="noreferrer">
              {TELEGRAM_BOT}
            </a>
            <p className="mt-4 text-sm text-sand-muted">Москва · удалённо</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-sand-dim">Документы</p>
            <a href="/privacy.html" className="mt-4 block text-sm text-sand hover:text-copper-glow">
              Политика конфиденциальности
            </a>
          </div>
        </div>
        <div className="flex flex-col items-start justify-between gap-4 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-sand-dim">© {new Date().getFullYear()} GA-DEV</p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-sand-dim/70">fl-app.ru</p>
        </div>
      </div>
    </footer>
  )
}
