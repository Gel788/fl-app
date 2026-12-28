import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { INTRO_KEY, markIntroDone } from '../lib/intro'
import { BRAND } from '../site'

export function SplashScreen() {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<'boot' | 'show' | 'done'>('boot')
  const [count, setCount] = useState(0)

  useEffect(() => {
    const skipQuery = new URLSearchParams(window.location.search).get('nosplash') === '1'
    let seen = false
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === '1'
    } catch {
      seen = false
    }
    if (skipQuery || seen || reduce) {
      setPhase('done')
      markIntroDone()
      return
    }
    setPhase('show')
    document.body.style.overflow = 'hidden'
    const started = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / 1400)
      setCount(Math.round(t * 100))
      if (t < 1) raf = requestAnimationFrame(tick)
      else setPhase('done')
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduce])

  const dismiss = useCallback(() => setPhase('done'), [])

  useEffect(() => {
    if (phase !== 'done') return
    document.body.style.overflow = ''
    try {
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      /* ignore */
    }
    markIntroDone()
  }, [phase])

  return (
    <AnimatePresence>
      {phase === 'show' && (
        <motion.button
          type="button"
          key="splash"
          aria-label="Пропустить заставку"
          className="fixed inset-0 z-[500] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#07060a]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          onClick={dismiss}
        >
          <span
            className="mars-poster pointer-events-none absolute opacity-90"
            style={{ transform: `scale(${0.78 + count / 320})` }}
          >
            <img src="/brand/mars-color.webp" alt="" />
          </span>
          <p className="relative font-display text-sm tracking-[0.28em] text-[#ff4d1a]">{BRAND}</p>
          <p className="relative mt-6 font-display text-[18vw] font-medium leading-none text-[#f6f1ea] sm:text-[9rem]">
            {String(count).padStart(3, '0')}
          </p>
          <span className="relative mt-8 h-px w-40 overflow-hidden bg-white/10">
            <span className="block h-full bg-[#ff4d1a]" style={{ width: `${count}%` }} />
          </span>
          <p className="relative mt-6 text-xs text-white/45">Нажмите, чтобы войти</p>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
