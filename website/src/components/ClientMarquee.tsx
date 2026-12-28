import { useReducedMotion } from 'framer-motion'
import { caseStudies } from '../data/cases'

const names = caseStudies.map((item) => item.title)

export function ClientMarquee() {
  const reduce = useReducedMotion()
  const row = [...names, ...names]

  return (
    <div className="overflow-hidden py-6" aria-label="Проекты студии">
      <div className={`flex w-max gap-10 ${reduce ? '' : 'marquee-track'}`}>
        {row.map((name, index) => (
          <span key={`${name}-${index}`} className="shrink-0 font-display text-2xl text-sand/70 sm:text-3xl">
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}
