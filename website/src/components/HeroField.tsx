import { useEffect, useRef } from 'react'

type Dot = { x: number; y: number; ox: number; oy: number }

export function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches
    const gap = mobile ? 42 : 28
    const pointer = { x: -9999, y: -9999, active: false }
    let dots: Dot[] = []
    let raf = 0
    let running = true
    let width = 0
    let height = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      width = parent.clientWidth
      height = parent.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.6)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = []
      for (let y = gap; y < height; y += gap) {
        for (let x = gap; x < width; x += gap) {
          dots.push({ x, y, ox: x, oy: y })
        }
      }
    }

    const draw = (time: number) => {
      if (!running) return
      ctx.clearRect(0, 0, width, height)
      const t = time * 0.00018
      for (const dot of dots) {
        const wave = reduce ? 0 : Math.sin(dot.ox * 0.012 + t) * Math.cos(dot.oy * 0.01 - t) * 3
        let x = dot.ox
        let y = dot.oy + wave
        let alpha = 0.16
        if (!mobile && pointer.active) {
          const dx = x - pointer.x
          const dy = y - pointer.y
          const dist = Math.hypot(dx, dy)
          if (dist < 160) {
            const force = (1 - dist / 160) * 16
            x += (dx / (dist || 1)) * force
            y += (dy / (dist || 1)) * force
            alpha = 0.16 + (1 - dist / 160) * 0.55
          }
        }
        ctx.fillStyle = `rgba(255,255,255,${alpha})`
        ctx.beginPath()
        ctx.arc(x, y, mobile ? 0.8 : 1.05, 0, Math.PI * 2)
        ctx.fill()
      }
      if (!reduce) raf = window.requestAnimationFrame(draw)
    }

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active = true
    }
    const onLeave = () => {
      pointer.active = false
    }

    resize()
    draw(0)
    const observer = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting
      if (running && !reduce) {
        window.cancelAnimationFrame(raf)
        raf = window.requestAnimationFrame(draw)
      }
    })
    observer.observe(canvas)
    window.addEventListener('resize', resize)
    if (!mobile && !reduce) {
      window.addEventListener('pointermove', onMove, { passive: true })
      canvas.parentElement?.addEventListener('pointerleave', onLeave)
    }

    return () => {
      running = false
      window.cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      canvas.parentElement?.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />
}
