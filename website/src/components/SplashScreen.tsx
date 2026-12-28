import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { BRAND, BRAND_TAGLINE } from '../site'

export function SplashScreen() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState<boolean | null>(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const skip = new URLSearchParams(window.location.search).get('nosplash') === '1'
    setEnabled(!skip)
  }, [])

  useEffect(() => {
    if (enabled !== true) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [enabled])

  const dismiss = useCallback(() => setVisible(false), [])

  useEffect(() => {
    if (enabled !== true || !visible) return
    const id = window.setTimeout(dismiss, reduce ? 280 : 1400)
    return () => window.clearTimeout(id)
  }, [enabled, visible, reduce, dismiss])

  if (enabled !== true) return null

  return (
    <AnimatePresence mode="wait" onExitComplete={() => setEnabled(false)}>
      {visible && (
        <motion.div
          key="splash"
          role="status"
          aria-label="Загрузка"
          className="fixed inset-0 z-[500] flex items-center justify-center bg-base"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.15 : 0.45 }}
        >
          <img src="/brand/mars.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-base/70" />
          <div className="relative text-center">
            <img src="/favicon.svg" alt="" className="mx-auto h-16 w-16 rounded-2xl" />
            <p className="mt-6 font-display text-4xl font-semibold text-sand">{BRAND}</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.35em] text-copper-glow">{BRAND_TAGLINE}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
