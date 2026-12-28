import { useEffect, useState } from 'react'

export function SceneScrim() {
  const [opacity, setOpacity] = useState(0)

  useEffect(() => {
    const update = () => {
      const hero = document.getElementById('hero')
      const fadeStart = 48
      const fadeEnd = hero ? Math.max(320, hero.offsetHeight * 0.78) : 560
      const next = Math.min(0.58, Math.max(0, (window.scrollY - fadeStart) / (fadeEnd - fadeStart)))
      setOpacity(next)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[1] bg-[#07060a]" style={{ opacity }} aria-hidden />
      <div
        className="pointer-events-none fixed inset-0 z-[1] bg-[linear-gradient(90deg,rgb(7_6_10_/_0.72)_0%,rgb(7_6_10_/_0.28)_46%,transparent_74%)]"
        aria-hidden
      />
    </>
  )
}
