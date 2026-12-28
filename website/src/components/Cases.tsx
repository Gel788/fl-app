import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { useCallback, useMemo, useRef, useState } from 'react'
import { caseFilters, caseStudies, type CaseCategory, type CaseStudy } from '../data/cases'
import { assetUrl } from '../lib/assetUrl'
import { CaseDetailModal } from './CaseDetailModal'

const tones = [
  'from-zinc-800 via-zinc-900 to-black',
  'from-neutral-800 via-stone-900 to-black',
  'from-slate-800 via-zinc-900 to-black',
  'from-zinc-700 via-neutral-900 to-black',
]

function Cover({ c, eager }: { c: CaseStudy; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  const typographic = failed || c.cover.endsWith('.svg')
  if (typographic) {
    const tone = tones[c.title.length % tones.length]
    return (
      <div className={`flex h-full w-full flex-col justify-end bg-gradient-to-br ${tone} p-6`}>
        <p className="font-display text-2xl font-medium leading-tight text-white">{c.title}</p>
      </div>
    )
  }
  return (
    <img
      src={assetUrl(c.cover)}
      alt=""
      className="h-full w-full object-cover object-top transition duration-500 ease-out group-hover:scale-[1.03]"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}

function CaseCard({
  c,
  index,
  inView,
  reduce,
  onOpenDetail,
}: {
  c: CaseStudy
  index: number
  inView: boolean
  reduce: boolean | null
  onOpenDetail: (c: CaseStudy) => void
}) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: reduce ? 0 : Math.min(index, 8) * 0.03, duration: reduce ? 0.01 : 0.4 }}
      onClick={() => onOpenDetail(c)}
      aria-label={`Подробнее: ${c.title}`}
      className="group flex w-full flex-col overflow-hidden rounded-[20px] border border-white/10 bg-base-card text-left transition duration-300 hover:border-white/20"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-base-lift">
        <Cover c={c} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs text-sand-dim">{c.tag}</p>
        {!c.cover.endsWith('.svg') && <h3 className="mt-2 text-lg font-semibold text-sand">{c.title}</h3>}
        {c.cover.endsWith('.svg') && <h3 className="sr-only">{c.title}</h3>}
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-sand-muted">{c.desc}</p>
      </div>
    </motion.button>
  )
}

export function Cases() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduce = useReducedMotion()
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null)
  const [filter, setFilter] = useState<CaseCategory>('all')

  const openDetail = useCallback((c: CaseStudy) => {
    setActiveCase(c)
  }, [])

  const visible = useMemo(
    () => (filter === 'all' ? caseStudies : caseStudies.filter((c) => c.category === filter)),
    [filter],
  )

  return (
    <section id="cases" ref={ref} className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm text-sand-muted">Кейсы</p>
          <h2 className="mt-3 font-display text-display-lg font-medium text-sand">Работы студии</h2>
          <p className="mt-4 text-sm leading-relaxed text-sand-muted sm:text-[16px]">
            Стоматология, недвижимость, HoReCa, бьюти и продуктовые системы. Где есть живой сайт — ссылка внутри кейса.
          </p>
        </div>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Фильтр кейсов">
          {caseFilters.map((f) => {
            const active = filter === f.id
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${
                  active ? 'bg-white text-fg' : 'border border-white/10 text-sand-muted hover:text-sand'
                }`}
              >
                {f.label}
              </button>
            )
          })}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((c, i) => (
            <CaseCard key={c.id} c={c} index={i} inView={inView} reduce={reduce} onOpenDetail={openDetail} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeCase && <CaseDetailModal key={activeCase.id} caseStudy={activeCase} onClose={() => setActiveCase(null)} />}
      </AnimatePresence>
    </section>
  )
}
