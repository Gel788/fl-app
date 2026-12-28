import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { useCallback, useMemo, useRef, useState } from 'react'
import { caseFilters, caseStudies, type CaseCategory, type CaseStudy } from '../data/cases'
import { assetUrl } from '../lib/assetUrl'
import { CaseDetailModal } from './CaseDetailModal'

function Cover({ c, eager }: { c: CaseStudy; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className="flex h-full w-full items-end bg-base-lift p-6">
        <p className="font-display text-2xl text-sand">{c.title}</p>
      </div>
    )
  }
  return (
    <img
      src={assetUrl(c.cover)}
      alt=""
      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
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
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: reduce ? 0 : 0.03 * index, duration: reduce ? 0.01 : 0.45 }}
      onClick={() => onOpenDetail(c)}
      aria-label={`Подробнее: ${c.title}`}
      className="group flex w-full flex-col overflow-hidden border border-base-line bg-base p-0 text-left transition hover:border-copper/40 hover:shadow-copper"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-base-lift">
        <Cover c={c} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base via-base/15 to-transparent" />
        {c.logo && (
          <img
            src={assetUrl(c.logo)}
            alt=""
            className="pointer-events-none absolute left-4 top-4 h-8 max-w-[140px] object-contain object-left drop-shadow-md"
            loading="lazy"
          />
        )}
        <span className="pointer-events-none absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.28em] text-copper-glow">
          {c.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-semibold text-sand">{c.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-sand-muted">{c.desc}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm text-sand-dim group-hover:text-copper-glow">
          Подробнее
          <span aria-hidden>↗</span>
        </span>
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
    <section id="cases" ref={ref} className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-copper">Кейсы</p>
            <h2 className="mt-5 font-display text-display-lg font-semibold text-sand">
              Работы студии
              <span className="block text-sand-muted">стоматология, HoReCa, бьюти, маркет и продукты</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm text-sand-muted sm:text-[16px]">
              Описания собраны по материалам портфолио и публичным репозиториям. Где есть живой сайт — стоит ссылка.
            </p>
          </motion.div>
          <a href="#contact" className="btn-ghost w-fit">
            Запросить оценку
          </a>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Фильтр кейсов">
          {caseFilters.map((f) => {
            const active = filter === f.id
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`border px-4 py-2 text-sm transition ${
                  active
                    ? 'border-copper bg-copper text-fg'
                    : 'border-base-line text-sand-muted hover:border-copper/40 hover:text-sand'
                }`}
              >
                {f.label}
              </button>
            )
          })}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((c, i) => (
            <CaseCard
              key={c.id}
              c={c}
              index={i}
              inView={inView}
              reduce={reduce}
              onOpenDetail={openDetail}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeCase && (
          <CaseDetailModal key={activeCase.id} caseStudy={activeCase} onClose={() => setActiveCase(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
