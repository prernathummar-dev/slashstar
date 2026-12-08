import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TECHNOLOGIES, TECH_STACK_CATEGORIES } from '../../data/slashStarData'

export function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState('all')

  const visibleTech =
    activeCategory === 'all'
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter((tech) => tech.category === activeCategory)

  return (
    <section
      id="tech-stack"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#17243D] to-[#0B1221] overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-dark opacity-45 pointer-events-none" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#21C6D8]/12 blur-[140px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#21C6D8]/30 bg-[#17243D]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#21C6D8]">
            Technology Ecosystem
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Powered by the Right Technology.
          </h2>
          <p className="mt-4 text-base text-[#91A0B8]">
            Battle-tested frameworks, cloud infrastructure, Web3 protocols, and modern AI platforms
            we actively engineer with.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {TECH_STACK_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-250 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#5146E5] to-[#21C6D8] text-white shadow-[0_0_24px_rgba(33,198,216,0.35)]'
                    : 'glass-dark text-[#91A0B8] hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Interactive Floating Glass Tech Cards */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleTech.map((tech, idx) => (
              <motion.div
                layout
                key={tech.name}
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3, delay: (idx % 5) * 0.03 }}
                whileHover={{ y: -5 }}
                className="group relative rounded-2xl glass-dark p-5 hover:border-[#21C6D8]/45 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center rounded-lg bg-[#5146E5]/20 border border-[#5146E5]/35 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#21C6D8]">
                    {tech.badge}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-[#21C6D8] transition-colors" />
                </div>

                <h3 className="mt-4 font-display text-base sm:text-lg font-bold text-white">
                  {tech.name}
                </h3>
                <p className="mt-1 text-xs text-[#91A0B8] leading-relaxed">{tech.role}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
