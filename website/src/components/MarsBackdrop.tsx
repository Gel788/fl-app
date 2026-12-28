import { motion, useReducedMotion } from 'framer-motion'

export function MarsBackdrop({ dense = false }: { dense?: boolean }) {
  const reduce = useReducedMotion()

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <img
        src="/brand/mars.jpg"
        alt=""
        className={`absolute inset-0 h-full w-full object-cover ${dense ? 'opacity-45' : 'opacity-30'} mix-blend-luminosity`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,rgba(212,122,74,0.28),transparent_55%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-base/40 via-base/75 to-base" />
      <div className="absolute inset-0 bg-[length:72px_72px] bg-grid-fine opacity-30" />
      {!reduce && (
        <motion.div
          className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-copper/20 blur-[90px]"
          animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
    </div>
  )
}
