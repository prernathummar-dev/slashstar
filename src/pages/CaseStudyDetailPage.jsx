import React, { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { CASE_STUDIES } from '../data/slashStarData'

export function CaseStudyDetailPage({ onNavigateToSection }) {
  const { slug } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  const study = CASE_STUDIES.find((item) => item.slug === slug)

  if (!study) {
    return (
      <main className="min-h-screen bg-[#0B1221] text-white flex flex-col items-center justify-center px-6 text-center pt-24">
        <h1 className="font-display text-3xl sm:text-4xl font-bold">Case Study Not Found</h1>
        <p className="mt-3 text-[#91A0B8]">
          The requested portfolio item could not be located.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#5146E5] px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
      </main>
    )
  }

  const handleStartSimilar = () => {
    navigate('/')
    setTimeout(() => onNavigateToSection?.('#contact'), 120)
  }

  return (
    <main className="min-h-screen bg-[#0B1221] text-[#F4F6FA] pt-28 pb-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10 space-y-10">
        <Link
          to="/"
          onClick={(e) => {
            e.preventDefault()
            navigate('/')
            setTimeout(() => onNavigateToSection?.('#case-studies'), 120)
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#21C6D8] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Case Studies</span>
        </Link>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#5146E5]/20 border border-[#5146E5]/40 px-3.5 py-1 text-xs font-semibold text-[#21C6D8]">
              {study.category}
            </span>
            <span
              className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                study.isConceptDemo
                  ? 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                  : 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
              }`}
            >
              {study.badge}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            {study.title}
          </h1>
          <p className="text-sm font-medium text-[#91A0B8]">{study.client}</p>
          <p className="text-base sm:text-lg text-[#E2E8F0] leading-relaxed max-w-3xl">
            {study.summary}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl glass-dark p-7 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#21C6D8]">The Challenge</h2>
            <p className="text-sm sm:text-base text-[#91A0B8] leading-relaxed">
              {study.challenge}
            </p>
          </div>
          <div className="rounded-3xl glass-dark p-7 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#21C6D8]">Engineering Approach</h2>
            <p className="text-sm sm:text-base text-[#91A0B8] leading-relaxed">
              {study.solution}
            </p>
          </div>
        </div>

        <div className="rounded-3xl glass-dark p-7 sm:p-9 space-y-6">
          <h2 className="font-display text-xl font-bold text-white">Architecture Highlights</h2>
          <ul className="space-y-3">
            {study.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3 text-sm sm:text-base text-[#E2E8F0]">
                <CheckCircle2 className="w-5 h-5 text-[#21C6D8] shrink-0 mt-0.5" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-white/10">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#91A0B8] mb-3">
              Technology Stack
            </div>
            <div className="flex flex-wrap gap-2">
              {study.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl bg-white/8 border border-white/12 px-3.5 py-1.5 text-xs font-semibold text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-r from-[#17243D] to-[#111B30] border border-white/12 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              Planning a Similar Initiative?
            </h3>
            <p className="mt-1 text-sm text-[#91A0B8]">
              Connect with our engineering team to map out architecture, timeline, and scope.
            </p>
          </div>
          <button
            type="button"
            onClick={handleStartSimilar}
            className="inline-flex items-center gap-2 rounded-xl bg-[#5146E5] hover:bg-[#4439d6] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition cursor-pointer shrink-0"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  )
}
