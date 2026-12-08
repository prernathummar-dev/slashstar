import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star, ShieldCheck } from 'lucide-react'
import { TESTIMONIALS } from '../../data/slashStarData'

export function TestimonialsSection() {
  const [index, setIndex] = useState(0)

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1))
  }

  const active = TESTIMONIALS[index]

  return (
    <section
      id="testimonials"
      className="relative py-24 sm:py-32 bg-[#F4F6FA] text-[#17243D] overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-light opacity-60 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#5146E5]/10 border border-[#5146E5]/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5146E5]">
            Client Validation
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#17243D]">
            Trusted Partnerships. Meaningful Results.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#586A87]">
            Authentic feedback and verified ratings published across independent B2B engineering
            directories.
          </p>
        </div>

        {/* Animated Slider Card */}
        <div className="mt-12 relative rounded-3xl bg-white border border-[#17243D]/10 p-7 sm:p-11 shadow-[0_24px_60px_rgba(23,36,61,0.08)]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#17243D]/8 pb-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#17243D] px-3.5 py-1.5 text-xs font-semibold text-white">
              <ShieldCheck className="w-3.5 h-3.5 text-[#21C6D8]" />
              <span>{active.platform}</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5 text-amber-500" aria-label={`Rated ${active.rating}`}>
                {[0, 1, 2, 3, 4].map((starIdx) => (
                  <Star key={starIdx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-bold text-[#17243D]">{active.rating}</span>
            </div>
          </div>

          <div className="relative min-h-[190px] flex items-center py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.32 }}
                className="w-full"
              >
                <Quote className="w-9 h-9 text-[#5146E5]/25 mb-4" />
                <blockquote className="font-display text-xl sm:text-2xl font-medium text-[#17243D] leading-relaxed">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>

                <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="font-display text-base font-bold text-[#17243D]">
                      {active.author}
                    </div>
                    <div className="text-xs sm:text-sm text-[#586A87]">{active.designation}</div>
                  </div>
                  <span className="inline-block rounded-xl bg-[#F4F6FA] border border-[#17243D]/8 px-3.5 py-1.5 text-xs font-semibold text-[#5146E5]">
                    {active.focus}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Controls */}
          <div className="mt-4 pt-5 border-t border-[#17243D]/8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`View review ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === index ? 'w-8 bg-[#5146E5]' : 'w-2 bg-[#17243D]/20 hover:bg-[#17243D]/40'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-xl border border-[#17243D]/12 flex items-center justify-center text-[#17243D] hover:bg-[#17243D] hover:text-white transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-xl border border-[#17243D]/12 flex items-center justify-center text-[#17243D] hover:bg-[#17243D] hover:text-white transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
