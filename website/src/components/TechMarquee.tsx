const tech = ['TypeScript', 'React', 'React Native', 'Node', 'PostgreSQL', 'AWS', 'Figma', 'Swift', 'Kotlin']

export function TechMarquee() {
  return (
    <div className="border-y border-white/10">
      <div className="mx-auto flex max-w-[1120px] flex-wrap gap-x-6 gap-y-2 px-5 py-5 sm:px-8">
        {tech.map((t) => (
          <span key={t} className="text-sm text-sand-dim">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
