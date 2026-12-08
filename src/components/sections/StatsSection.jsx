import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { STATS } from '../../data/slashStarData'
import { useReducedMotion } from '../../hooks/useReducedMotion'

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reducedMotion = useReducedMotion()
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (reducedMotion || !inView) return

    let frameId
    const duration = 1400
    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayValue(Math.round(eased * value))
      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [inView, value, reducedMotion])

  const shownValue = reducedMotion ? value : displayValue

  return (
    <span ref={ref} className="tabular-nums">
      {shownValue}
      {suffix}
    </span>
  )
}

export function StatsSection() {
  return (
    <section
      id="achievements"
      className="relative py-16 sm:py-20 bg-[#0B1221] border-y border-white/8"
      aria-label="Company Achievements"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative rounded-2xl glass-dark p-6 sm:p-7 hover:border-[#21C6D8]/40 transition-colors duration-300"
            >
              <div className="absolute top-0 right-0 w-24 h-24 rounded-tr-2xl bg-gradient-to-bl from-[#5146E5]/15 to-transparent pointer-events-none" />
              <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight brand-gradient-text">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <h3 className="mt-2.5 text-base font-semibold text-white">{stat.label}</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#91A0B8] leading-relaxed">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
