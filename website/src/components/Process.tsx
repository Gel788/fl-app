import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  { n: '01', title: 'Анализ', text: 'Бизнес, ограничения и техническое задание.' },
  { n: '02', title: 'Дизайн', text: 'Прототип и интерфейс до разработки.' },
  { n: '03', title: 'Разработка', text: 'Код, инфраструктура и интеграции.' },
  { n: '04', title: 'Запуск', text: 'Тесты, релиз и сопровождение.' },
]

export function Process() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.4'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 24 })

  return (
    <section id="process" ref={ref} className="relative scroll-mt-28 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="text-sm uppercase tracking-[0.22em] text-[#ff8a54]">Процесс</p>
          <h2 className="mt-4 font-display text-display-lg font-medium text-sand">Четыре этапа</h2>
        </div>
        <div className="relative pl-8">
          <div className="absolute bottom-0 left-0 top-0 w-[2px] bg-white/10" />
          <motion.div
            className="absolute left-0 top-0 w-[2px] origin-top bg-[#ff4d1a] shadow-[0_0_18px_#ff4d1a]"
            style={{ scaleY, height: '100%' }}
          />
          <div className="space-y-16">
            {steps.map((step) => (
              <article key={step.n}>
                <p className="font-display text-sm text-[#ff8a54]">{step.n}</p>
                <h3 className="mt-2 font-display text-3xl font-medium text-sand">{step.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-sand-muted">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
