import { lazy, Suspense, useCallback, useEffect, useState } from 'react'

const MarsScene = lazy(() => import('./MarsScene'))

function canRender3d() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if ((navigator.hardwareConcurrency || 4) <= 2) return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
  } catch {
    return false
  }
}

function MarsFallback({ hidden }: { hidden?: boolean }) {
  return (
    <div className={`mars-fallback ${hidden ? 'mars-fallback-hide' : ''}`} aria-hidden>
      <div className="mars-fallback-stars" />
      <span className="mars-poster mars-fallback-planet">
        <img src="/brand/mars-color.webp" alt="" />
      </span>
    </div>
  )
}

export function SceneRoot() {
  const [mode, setMode] = useState<'wait' | '3d' | 'fallback'>('wait')
  const [sceneReady, setSceneReady] = useState(false)
  const mobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px), (pointer: coarse)').matches
  const effects = typeof window !== 'undefined' && !mobile && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const markReady = useCallback(() => setSceneReady(true), [])

  useEffect(() => {
    const start = () => setMode(canRender3d() ? '3d' : 'fallback')
    const idle = window.requestIdleCallback?.(start, { timeout: 400 })
    const timer = idle ? 0 : window.setTimeout(start, 80)
    return () => {
      if (idle) window.cancelIdleCallback?.(idle)
      if (timer) window.clearTimeout(timer)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      {mode === '3d' && (
        <Suspense fallback={null}>
          <MarsScene mobile={mobile} effects={effects} onReady={markReady} />
        </Suspense>
      )}
      <MarsFallback hidden={mode === '3d' && sceneReady} />
    </div>
  )
}
