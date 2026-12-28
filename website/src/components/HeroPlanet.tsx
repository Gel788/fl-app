import { lazy, Suspense, useEffect, useState } from 'react'

const HeroScene = lazy(() => import('./HeroScene'))

function canRender3d() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  const cores = navigator.hardwareConcurrency || 4
  if (cores <= 2) return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
  } catch {
    return false
  }
}

function PlanetFallback() {
  return (
    <div className="planet-fallback" aria-hidden>
      <div className="planet-core" />
      <div className="planet-ring" />
    </div>
  )
}

export function HeroPlanet() {
  const [mode, setMode] = useState<'wait' | '3d' | 'fallback'>('wait')
  const mobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches

  useEffect(() => {
    const start = () => setMode(canRender3d() ? '3d' : 'fallback')
    const idle = window.requestIdleCallback?.(start, { timeout: 700 })
    const timer = idle ? 0 : window.setTimeout(start, 180)
    return () => {
      if (idle) window.cancelIdleCallback?.(idle)
      if (timer) window.clearTimeout(timer)
    }
  }, [])

  return (
    <div className="relative h-full w-full">
      <div className="aurora aurora-a" aria-hidden />
      <div className="aurora aurora-b" aria-hidden />
      {mode === '3d' ? (
        <Suspense fallback={<PlanetFallback />}>
          <HeroScene mobile={mobile} />
        </Suspense>
      ) : (
        <PlanetFallback />
      )}
    </div>
  )
}
