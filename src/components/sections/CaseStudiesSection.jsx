import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Layers, Smartphone, Cpu, Palette, Shield } from 'lucide-react'
import { CASE_STUDIES, CASE_STUDY_CATEGORIES } from '../../data/slashStarData'
import { TiltCard } from '../TiltCard'

function DeviceMockupPreview({ study }) {
  const isCyan = study.visualTheme === 'cyan'
  const accentFrom = isCyan ? '#21C6D8' : '#5146E5'
  const accentTo = isCyan ? '#5146E5' : '#21C6D8'

  if (study.mockupType === 'mobile') {
    return (
      <div className="relative h-64 w-full rounded-2xl bg-gradient-to-br from-[#0B1221] via-[#17243D] to-[#111B30] p-5 flex items-center justify-center overflow-hidden border border-white/10">
        <div
          className="absolute w-48 h-48 rounded-full blur-3xl opacity-35"
          style={{ background: `radial-gradient(circle, ${accentFrom}, transparent 70%)` }}
        />
        {/* 3D Tilted Phone Frame */}
        <div className="relative w-36 h-52 rounded-[26px] border-2 border-white/25 bg-[#0D1628] p-2.5 shadow-[0_24px_45px_rgba(0,0,0,0.6)] transform -rotate-6 group-hover:rotate-0 group-hover:scale-105 transition-all duration-500">
          <div className="mx-auto w-12 h-1.5 rounded-full bg-white/20 mb-2.5" />
          <div
            className="h-20 rounded-xl p-2.5 flex flex-col justify-between"
            style={{ background: `linear-gradient(135deg, ${accentFrom}, ${accentTo})` }}
          >
            <Smartphone className="w-4 h-4 text-white" />
            <div className="space-y-1">
              <div className="w-16 h-1.5 rounded-full bg-white/80" />
              <div className="w-10 h-1 rounded-full bg-white/50" />
            </div>
          </div>
          <div className="mt-2.5 space-y-2">
            <div className="h-6 rounded-lg bg-white/8 border border-white/10" />
            <div className="h-6 rounded-lg bg-white/8 border border-white/10" />
            <div className="h-6 rounded-lg bg-[#21C6D8]/20 border border-[#21C6D8]/35" />
          </div>
        </div>
      </div>
    )
  }

  const Icon =
    study.mockupType === 'ai'
      ? Cpu
      : study.mockupType === 'design'
        ? Palette
        : study.mockupType === 'blockchain'
          ? Shield
          : Layers

  return (
    <div className="relative h-64 w-full rounded-2xl bg-gradient-to-br from-[#0B1221] via-[#17243D] to-[#111B30] p-5 flex items-center justify-center overflow-hidden border border-white/10">
      <div
        className="absolute -right-8 -top-8 w-52 h-52 rounded-full blur-3xl opacity-35"
        style={{ background: `radial-gradient(circle, ${accentFrom}, transparent 70%)` }}
      />
      {/* 3D Floating Browser / Workspace Mockup */}
      <div className="relative w-full max-w-[310px] rounded-2xl border border-white/20 bg-[#0D1628]/95 p-3.5 shadow-[0_24px_50px_rgba(0,0,0,0.65)] transform rotate-1 group-hover:rotate-0 group-hover:scale-[1.03] transition-all duration-500">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400/80" />
            <span className="w-2 h-2 rounded-full bg-amber-400/80" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-[10px] font-mono text-[#91A0B8]">{study.category}</span>
        </div>

        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-4 space-y-2">
            <div className="h-14 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center">
              <Icon className="w-5 h-5 text-[#21C6D8]" />
            </div>
            <div className="h-4 rounded bg-white/8" />
            <div className="h-4 rounded bg-white/6" />
          </div>
          <div className="col-span-8 space-y-2">
            <div
              className="h-16 rounded-xl p-2.5 flex flex-col justify-between"
              style={{
                background: `linear-gradient(135deg, ${accentFrom}33, ${accentTo}33)`,
                border: '1px solid rgba(255,255,255,0.14)',
              }}
            >
              <div className="w-24 h-2 rounded-full bg-white/80" />
              <div className="w-36 h-1.5 rounded-full bg-[#21C6D8]/70" />
              <div className="flex gap-1.5 pt-1">
                <span className="w-8 h-2 rounded-full bg-[#5146E5]" />
                <span className="w-10 h-2 rounded-full bg-white/25" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-9 rounded-lg bg-white/6 border border-white/8" />
              <div className="h-9 rounded-lg bg-white/6 border border-white/8" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function CaseStudiesSection() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredStudies =
    selectedCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.category === selectedCategory)

  return (
    <section
      id="case-studies"
      className="relative py-24 sm:py-32 bg-[#F4F6FA] text-[#17243D] overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-light opacity-70 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#5146E5]/10 border border-[#5146E5]/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5146E5]">
              Case Studies &amp; Work
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#17243D]">
              Turning Bold Ideas Into Digital Reality.
            </h2>
          </div>

          <p className="text-sm text-[#586A87] max-w-md">
            Showcasing verified client engagements alongside clearly labeled R&amp;D concept
            demonstrations across AI, product design, and Web3.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter case studies">
          {CASE_STUDY_CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-250 cursor-pointer ${
                  active
                    ? 'bg-[#17243D] text-white shadow-md'
                    : 'bg-white text-[#4A5B78] border border-[#17243D]/10 hover:border-[#5146E5]/40 hover:text-[#17243D]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Interactive Case Study Cards */}
        <motion.div layout className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredStudies.map((study) => (
              <motion.article
                layout
                key={study.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <TiltCard className="h-full" maxTilt={5}>
                  <div className="group h-full rounded-3xl bg-white border border-[#17243D]/8 p-5 shadow-[0_14px_38px_rgba(23,36,61,0.06)] hover:shadow-[0_24px_54px_rgba(81,70,229,0.14)] transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <DeviceMockupPreview study={study} />

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#5146E5]">
                          {study.category}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            study.isConceptDemo
                              ? 'bg-amber-500/12 text-amber-800 border border-amber-500/25'
                              : 'bg-emerald-500/12 text-emerald-800 border border-emerald-500/25'
                          }`}
                        >
                          {study.badge}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-[#17243D] leading-snug">
                        {study.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#586A87]">{study.client}</p>
                      <p className="mt-3 text-sm text-[#4A5B78] leading-relaxed">
                        {study.tagline}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {study.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg bg-[#F4F6FA] border border-[#17243D]/8 px-2.5 py-1 text-[11px] font-medium text-[#17243D]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#17243D]/8">
                      <Link
                        to={`/case-studies/${study.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#5146E5] hover:text-[#17243D] transition-colors"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
