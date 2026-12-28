import { AnimatePresence } from 'framer-motion'
import { useCallback, useMemo, useRef, useState } from 'react'
import { caseFilters, caseStudies, type CaseCategory, type CaseStudy } from '../data/cases'
import { assetUrl } from '../lib/assetUrl'
import { CaseDetailModal } from './CaseDetailModal'

const covers = [
  'from-[#ff4d1a] via-[#7a1d12] to-[#12080c]',
  'from-[#5b63ff] via-[#241848] to-[#07060a]',
  'from-[#ff8a54] via-[#3a1420] to-[#07060a]',
  'from-[#c44bff] via-[#2a1238] to-[#07060a]',
]

function Cover({ c }: { c: CaseStudy }) {
  const [failed, setFailed] = useState(false)
  const generated = failed || c.cover.endsWith('.svg')
  if (generated) {
    return (
      <div className={`flex h-full w-full flex-col justify-end bg-gradient-to-br ${covers[c.title.length % covers.length]} p-6`}>
        <p className="font-display text-3xl font-medium leading-none text-white sm:text-4xl">{c.title}</p>
      </div>
    )
  }
  return (
    <img
      src={assetUrl(c.cover)}
      alt=""
      className="h-full w-full object-cover object-top"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}

function CaseCard({ c, onOpen }: { c: CaseStudy; onOpen: (c: CaseStudy) => void }) {
  const ref = useRef<HTMLButtonElement>(null)
  const phone = /ios|android|mobile/i.test(c.tag)

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onOpen(c)}
      aria-label={`Подробнее: ${c.title}`}
      className="group w-[78vw] shrink-0 snap-start text-left sm:w-[420px]"
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse' || !ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        ref.current.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 7}deg)`
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = ''
      }}
    >
      <div className={`overflow-hidden rounded-[28px] border border-white/10 bg-[#120c12] shadow-[0_0_40px_rgb(255_77_26_/_0.08)] transition duration-300 group-hover:border-[#ff4d1a]/50 ${phone ? 'mx-auto max-w-[280px]' : ''}`}>
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="h-2 w-2 rounded-full bg-[#ff4d1a]" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="ml-2 truncate text-[11px] text-sand-dim">{c.title}</span>
        </div>
        <div className={`relative overflow-hidden bg-black ${phone ? 'aspect-[9/16]' : 'aspect-[16/10]'}`}>
          <Cover c={c} />
        </div>
      </div>
      <p className="mt-4 text-xs uppercase tracking-[0.16em] text-[#ff8a54] [text-shadow:0_2px_16px_rgb(0_0_0_/_0.9)]">{c.tag}</p>
      <h3 className="mt-2 font-display text-2xl font-medium text-sand [text-shadow:0_2px_18px_rgb(0_0_0_/_0.9)]">{c.title}</h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-sand [text-shadow:0_1px_14px_rgb(0_0_0_/_0.9)]">{c.desc}</p>
    </button>
  )
}

export function Cases() {
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null)
  const [filter, setFilter] = useState<CaseCategory>('all')
  const scroller = useRef<HTMLDivElement>(null)

  const openDetail = useCallback((c: CaseStudy) => setActiveCase(c), [])
  const visible = useMemo(
    () => (filter === 'all' ? caseStudies : caseStudies.filter((c) => c.category === filter)),
    [filter],
  )

  const slide = (direction: number) => {
    scroller.current?.scrollBy({ left: direction * 440, behavior: 'smooth' })
  }

  return (
    <section id="cases" className="relative scroll-mt-28 py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.22em] text-[#ff8a54]">Кейсы</p>
            <h2 className="mt-4 font-display text-display-lg font-medium text-sand">Работы студии</h2>
            <p className="mt-4 text-sm leading-relaxed text-sand-muted sm:text-[16px]">
              Стоматология, недвижимость, HoReCa, бьюти и продуктовые системы. Где есть живой сайт — ссылка внутри кейса.
            </p>
          </div>
          <div className="flex shrink-0 gap-2 pb-1">
            <button type="button" className="btn-ghost !h-11 !px-4" onClick={() => slide(-1)} aria-label="Предыдущие кейсы">
              ←
            </button>
            <button type="button" className="btn-ghost !h-11 !px-4" onClick={() => slide(1)} aria-label="Следующие кейсы">
              →
            </button>
          </div>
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
                  active ? 'bg-[#ff4d1a] text-[#140806]' : 'border border-white/10 text-sand-muted hover:text-sand'
                }`}
              >
                {f.label}
              </button>
            )
          })}
        </div>
      </div>

      <div ref={scroller} className="mt-10 flex gap-5 overflow-x-auto px-5 pb-6 sm:px-[max(2rem,calc((100vw-1280px)/2+2rem))]">
        {visible.map((c) => (
          <CaseCard key={c.id} c={c} onOpen={openDetail} />
        ))}
      </div>

      <AnimatePresence>
        {activeCase && <CaseDetailModal key={activeCase.id} caseStudy={activeCase} onClose={() => setActiveCase(null)} />}
      </AnimatePresence>
    </section>
  )
}
