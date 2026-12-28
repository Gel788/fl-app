import { useReducedMotion } from 'framer-motion'

export function GiantMarquee({ text }: { text: string }) {
  const reduce = useReducedMotion()
  const row = `${text}   ·   `.repeat(4)
  return (
    <div className="overflow-hidden border-y border-[#ff4d1a]/20 py-3" aria-hidden>
      <div className={`flex w-max ${reduce ? '' : 'marquee-track'}`}>
        <p className="marquee-giant whitespace-nowrap">{row}</p>
        <p className="marquee-giant whitespace-nowrap">{row}</p>
      </div>
    </div>
  )
}
