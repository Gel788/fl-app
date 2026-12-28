import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef, useState } from 'react'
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
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduce = useReducedMotion()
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
    <section id="contact" ref={ref} className="relative scroll-mt-24 pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: reduce ? 0.01 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden border border-base-line bg-base-card"
        >
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="border-b border-base-line bg-copper p-8 sm:p-12 lg:border-b-0 lg:border-r">
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-fg/70">Контакты</p>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.05] text-fg sm:text-5xl">
                Готовы начать
                <br />
                проект?
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-fg/80">
                Расскажите об идее — ответим в Telegram в рабочее время.
              </p>
              <div className="mt-10 space-y-3 text-sm text-fg">
                <a href={`mailto:${CONTACT_EMAIL}`} className="block font-medium underline-offset-4 hover:underline">
                  {CONTACT_EMAIL}
                </a>
                <a href={TELEGRAM_BOT_URL} className="block font-medium underline-offset-4 hover:underline" target="_blank" rel="noreferrer">
                  Telegram {TELEGRAM_BOT}
                </a>
                <p>Москва · отвечаем в течение 2 часов в рабочее время</p>
              </div>
            </div>

            <div className="p-6 sm:p-10 lg:p-12">
              {status === 'sent' ? (
                <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                  <p className="font-display text-3xl text-sand">Заявка отправлена</p>
                  <p className="mt-3 max-w-sm text-sm text-sand-muted">
                    Спасибо! Свяжемся с вами в Telegram в течение 2 часов.
                  </p>
                  <button type="button" className="btn-ghost mt-8" onClick={() => setStatus('idle')}>
                    Отправить ещё одну
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-sand-dim">Имя *</span>
                      <input required name="name" type="text" autoComplete="name" className="field-underline" />
                    </label>
                    <label className="block">
                      <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-sand-dim">Telegram *</span>
                      <input required name="telegram" type="text" placeholder="@username" className="field-underline" />
                    </label>
                    <label className="block">
                      <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-sand-dim">Телефон *</span>
                      <input required name="phone" type="tel" autoComplete="tel" className="field-underline" />
                    </label>
                    <label className="block">
                      <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-sand-dim">Компания *</span>
                      <input required name="company" type="text" autoComplete="organization" className="field-underline" />
                    </label>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-3">
                    <label className="block">
                      <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-sand-dim">Тип проекта *</span>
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
                      <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-sand-dim">Бюджет *</span>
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
                      <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-sand-dim">Сроки *</span>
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
                    <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-sand-dim">О проекте *</span>
                    <textarea
                      required
                      name="message"
                      rows={4}
                      className="field-box"
                      placeholder="Идея, цели и особые требования"
                    />
                  </label>

                  <label className="flex items-start gap-3 text-sm text-sand-muted">
                    <input required name="privacy" type="checkbox" className="mt-1" />
                    <span>
                      Согласен с{' '}
                      <a href="/privacy.html" className="text-copper-glow underline-offset-2 hover:underline" target="_blank" rel="noreferrer">
                        политикой конфиденциальности
                      </a>
                    </span>
                  </label>

                  {status === 'error' && <p className="text-sm text-copper-glow">{error}</p>}

                  <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
