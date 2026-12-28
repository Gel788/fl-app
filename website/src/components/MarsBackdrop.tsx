export function MarsBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_78%_42%,rgba(255,255,255,0.08),transparent_62%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_18%_0%,rgba(255,255,255,0.07),transparent_60%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-base to-transparent" />
    </div>
  )
}
