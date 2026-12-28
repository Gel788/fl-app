import { BRAND, CONTACT_EMAIL, SITE_HOST, SITE_URL, TELEGRAM_BOT, TELEGRAM_BOT_URL } from '../site'

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-8 px-5 py-12 sm:flex-row sm:items-start sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-sm font-medium text-sand">{BRAND}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-sand-muted">
            Веб и мобильные продукты. Москва.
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
      <div className="mx-auto max-w-[1120px] px-5 pb-8 text-sm text-sand-dim sm:px-8">© {new Date().getFullYear()} GA-DEV</div>
    </footer>
  )
}
