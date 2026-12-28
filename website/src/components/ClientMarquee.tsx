import { useReducedMotion } from 'framer-motion'
import { caseStudies } from '../data/cases'

const names = caseStudies.map((item) => item.title)

export function ClientMarquee() {
  const reduce = useReducedMotion()
  const row = [...names, ...names]

  return (
    <div className="overflow-hidden border-y border-white/10 py-5" aria-label="Проекты студии">
      <div className={`flex w-max gap-10 ${reduce ? '' : 'marquee-track'}`}>
        {row.map((name, index) => (
          <span key={`${name}-${index}`} className="shrink-0 text-sm text-sand-muted">
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}
