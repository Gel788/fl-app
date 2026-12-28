import { useState } from 'react'
import { CONTACT_EMAIL, LEAD_ENDPOINT, TELEGRAM_BOT, TELEGRAM_BOT_URL } from '../site'

const projectTypes = [
  { value: 'web', label: 'Веб-сайт' },
  { value: 'mobile', label: 'Мобильное приложение' },
  { value: 'ecommerce', label: 'Интернет-магазин' },
  { value: 'saas', label: 'SaaS платформа' },
  { value: 'crm', label: 'CRM система' },
  { value: 'it-audit', label: 'Аудит IT отдела' },
  { value: 'project-audit', label: 'Аудит проекта' },
  { value: 'other', label: 'Другое' },
]

const budgets = [
  { value: 'under-5k', label: 'До $5,000' },
  { value: '5k-10k', label: '$5,000 – $10,000' },
  { value: '10k-25k', label: '$10,000 – $25,000' },
  { value: '25k-50k', label: '$25,000 – $50,000' },
  { value: 'over-50k', label: 'Свыше $50,000' },
]

const timelines = [
  { value: 'asap', label: 'Как можно скорее' },
  { value: '1-month', label: 'В течение месяца' },
  { value: '2-3-months', label: '2–3 месяца' },
  { value: '3-6-months', label: '3–6 месяцев' },
  { value: 'flexible', label: 'Гибкие сроки' },
]

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') ?? '').trim(),
      telegram: String(data.get('telegram') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      company: String(data.get('company') ?? '').trim(),
      projectType: String(data.get('projectType') ?? '').trim(),
      budget: String(data.get('budget') ?? '').trim(),
      timeline: String(data.get('timeline') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
      privacy: data.get('privacy') === 'on',
    }

    setStatus('sending')
    setError('')
    try {
      const res = await fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string }
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Не удалось отправить заявку')
      }
      setStatus('sent')
      form.reset()
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Ошибка отправки')
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-28 pb-24 pt-10 sm:pb-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <p className="text-sm uppercase tracking-[0.22em] text-[#ff8a54]">Контакты</p>
        <h2 className="mt-4 max-w-5xl font-display text-display-xl font-medium text-sand">Давайте запустим</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="glass-panel rounded-[28px] p-7 sm:p-8">
            <p className="max-w-sm text-sm leading-relaxed text-sand-muted">
              Расскажите об идее — ответим в Telegram в рабочее время.
            </p>
            <div className="mt-8 space-y-3 text-sm text-sand">
              <a href={`mailto:${CONTACT_EMAIL}`} className="block font-medium underline-offset-4 hover:underline">
                {CONTACT_EMAIL}
              </a>
              <a href={TELEGRAM_BOT_URL} className="block font-medium underline-offset-4 hover:underline" target="_blank" rel="noreferrer">
                Telegram {TELEGRAM_BOT}
              </a>
              <p className="text-sand-muted">Москва · отвечаем в течение 2 часов в рабочее время</p>
            </div>
          </div>

          <div className="glass-panel rounded-[28px] p-6 sm:p-8">
            {status === 'sent' ? (
              <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                <p className="font-display text-2xl font-medium text-sand">Заявка отправлена</p>
                <p className="mt-3 max-w-sm text-sm text-sand">Спасибо! Свяжемся с вами в Telegram в течение 2 часов.</p>
                <button type="button" className="btn-ghost mt-8" onClick={() => setStatus('idle')}>
                  Отправить ещё одну
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm text-sand">Имя *</span>
                    <input required name="name" type="text" autoComplete="name" className="field-underline" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-sand">Telegram *</span>
                    <input required name="telegram" type="text" placeholder="@username" className="field-underline" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-sand">Телефон *</span>
                    <input required name="phone" type="tel" autoComplete="tel" className="field-underline" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-sand">Компания *</span>
                    <input required name="company" type="text" autoComplete="organization" className="field-underline" />
                  </label>
                </div>

                <div className="grid gap-6 sm:grid-cols-3">
                  <label className="block">
                    <span className="mb-2 block text-sm text-sand">Тип проекта *</span>
                    <select required name="projectType" className="field-select" defaultValue="">
                      <option value="" disabled>
                        Выберите
                      </option>
                      {projectTypes.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-sand">Бюджет *</span>
                    <select required name="budget" className="field-select" defaultValue="">
                      <option value="" disabled>
                        Выберите
                      </option>
                      {budgets.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-sand">Сроки *</span>
                    <select required name="timeline" className="field-select" defaultValue="">
                      <option value="" disabled>
                        Выберите
                      </option>
                      {timelines.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block text-sm text-sand">О проекте *</span>
                  <textarea required name="message" rows={4} className="field-box" placeholder="Идея, цели и особые требования" />
                </label>

                <label className="flex items-start gap-3 text-sm text-sand">
                  <input required name="privacy" type="checkbox" className="mt-1" />
                  <span>
                    Согласен с{' '}
                    <a href="/privacy.html" className="text-sand underline-offset-2 hover:underline" target="_blank" rel="noreferrer">
                      политикой конфиденциальности
                    </a>
                  </span>
                </label>

                {status === 'error' && <p className="text-sm text-[#ff8a54]">{error}</p>}

                <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
