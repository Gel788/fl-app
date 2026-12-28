import { BRAND } from '../site'

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#main" className="group flex items-center gap-2.5" aria-label="GA-DEV — на главную">
      <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-[12px] border border-[#ff4d1a]/40 bg-[linear-gradient(180deg,rgba(255,77,26,0.28),rgba(255,255,255,0.03))] shadow-[0_0_18px_rgb(255_77_26_/_0.25)] transition duration-300 group-hover:-rotate-6 group-hover:border-[#ff4d1a]">
        <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden>
          <path
            d="M17.4 9.2c-4.7 0-8.1 3.3-8.1 8.2 0 5 3.4 8.2 8.2 8.2 2.7 0 4.9-1 6.3-2.8v-4.4h-6.1v2.3h3.4v1.1c-.7.9-1.9 1.4-3.4 1.4-2.8 0-4.7-2-4.7-5.7 0-3.6 1.9-5.7 4.6-5.7 1.7 0 3 .7 3.8 2l2.2-1.4c-1.3-2-3.5-3.2-6.2-3.2Z"
            fill="#fafafa"
          />
          <path d="M24.2 28.4h2.5l1.1-3.1h4.3l1.1 3.1h2.6l-4.6-12.6h-2.4l-4.6 12.6Zm4.3-5.3 1.5-4.3 1.5 4.3h-3Z" fill="#fafafa" />
        </svg>
      </span>
      <span
        className={`font-display font-medium tracking-tight text-sand transition duration-300 group-hover:tracking-[0.06em] ${
          compact ? 'text-[13px]' : 'text-sm'
        }`}
      >
        {BRAND}
      </span>
    </a>
  )
}
