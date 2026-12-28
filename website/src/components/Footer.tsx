import { BRAND, CONTACT_EMAIL, SITE_HOST, SITE_URL, TELEGRAM_BOT, TELEGRAM_BOT_URL } from '../site'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 pt-16">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-5 sm:flex-row sm:items-start sm:justify-between sm:px-8">
        <div>
          <p className="text-sm text-sand-muted">Веб и мобильные продукты. Москва.</p>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-sand-dim">
            Текстура Марса: Solar System Scope, CC BY 4.0. Карта высот и нормалей собраны из этой же карты.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-sand-muted">
          <a href={SITE_URL} className="hover:text-sand">
            {SITE_HOST}
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-sand">
            {CONTACT_EMAIL}
          </a>
          <a href={TELEGRAM_BOT_URL} className="hover:text-sand" target="_blank" rel="noreferrer">
            {TELEGRAM_BOT}
          </a>
          <a href="/privacy.html" className="hover:text-sand">
            Политика конфиденциальности
          </a>
        </div>
      </div>
      <p className="mt-10 px-3 font-display text-[18vw] font-medium leading-[0.8] tracking-[-0.06em] text-sand sm:px-6">
        {BRAND}
      </p>
      <div className="px-5 py-6 text-sm text-sand-dim sm:px-8">© {new Date().getFullYear()} GA-DEV</div>
    </footer>
  )
}
