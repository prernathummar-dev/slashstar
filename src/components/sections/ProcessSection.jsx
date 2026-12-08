import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROCESS_STEPS } from '../../data/slashStarData'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function ProcessSection() {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)
  const [activeStep, setActiveStep] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !lineRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#0B1221] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#21C6D8]/30 bg-[#17243D]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#21C6D8]">
              Our Development Process
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              From Idea to Impact.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#91A0B8] max-w-md">
            A structured six-stage lifecycle engineered for clarity, speed, and enterprise-grade
            reliability.
          </p>
        </div>

        {/* Interactive Horizontal Timeline */}
        <div className="relative mt-16">
          {/* Desktop Animated Connecting Line */}
          <div className="hidden lg:block absolute top-7 left-0 right-0 h-[2px] bg-white/10 overflow-hidden">
            <div
              ref={lineRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#5146E5] via-[#21C6D8] to-[#5146E5]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
            {PROCESS_STEPS.map((item, idx) => {
              const isActive = activeStep === idx
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`group text-left relative rounded-2xl p-5 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#21C6D8] ${
                    isActive
                      ? 'bg-[#17243D] border border-[#21C6D8]/50 shadow-[0_14px_40px_rgba(33,198,216,0.16)] -translate-y-1'
                      : 'glass-dark hover:border-white/25'
                  }`}
                >
                  {/* Step Node */}
                  <div className="flex items-center justify-between lg:block">
                    <div
                      className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center font-display text-sm font-bold transition-all duration-300 ${
                        isActive
                          ? 'bg-gradient-to-br from-[#5146E5] to-[#21C6D8] text-white shadow-[0_0_20px_rgba(33,198,216,0.45)]'
                          : 'bg-[#111B30] border border-white/15 text-[#91A0B8] group-hover:text-white'
                      }`}
                    >
                      {item.step}
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#91A0B8] leading-relaxed">
                    {item.description}
                  </p>
                  <p className="mt-3 pt-3 border-t border-white/8 text-[11px] text-[#21C6D8]/90">
                    {item.detail}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
