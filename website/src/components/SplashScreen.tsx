import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { INTRO_KEY, markIntroDone } from '../lib/intro'
import { BRAND } from '../site'

const letters = BRAND.split('')

export function SplashScreen() {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<'boot' | 'show' | 'done'>('boot')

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
    const id = window.setTimeout(() => setPhase('done'), 1200)
    return () => window.clearTimeout(id)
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
          className="fixed inset-0 z-[500] flex cursor-pointer items-center justify-center bg-base"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={dismiss}
        >
          <div className="text-center">
            <div className="flex justify-center overflow-hidden">
              {letters.map((letter, i) => (
                <motion.span
                  key={`${letter}-${i}`}
                  className="font-display text-5xl font-medium tracking-tight text-sand sm:text-6xl"
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ delay: 0.07 * i, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>
            <motion.span
              className="mx-auto mt-5 block h-px bg-white/70"
              initial={{ width: 0 }}
              animate={{ width: 72 }}
              transition={{ delay: 0.42, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
            <p className="mt-5 text-xs text-sand-dim">Нажмите, чтобы пропустить</p>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
