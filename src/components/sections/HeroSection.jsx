import React, { Suspense, lazy, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react'
import { MagneticButton } from '../MagneticButton'
import { WebGLErrorBoundary } from '../WebGLErrorBoundary'
import { HeroSceneFallback } from '../three/SceneFallbacks'
import { useDeviceTier } from '../../hooks/useDeviceTier'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const HeroScene = lazy(() => import('../three/HeroScene'))

export function HeroSection({ onNavigateToSection }) {
  const { isMobile, canRenderWebGL } = useDeviceTier()
  const reducedMotion = useReducedMotion()
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const progress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1)
      setScrollProgress(progress)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const showInteractive3D = canRenderWebGL && !isMobile && !reducedMotion

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-gradient-to-b from-[#17243D] via-[#111B30] to-[#0B1221]"
    >
      {/* Ambient Radial Lighting & Grid */}
      <div className="absolute inset-0 bg-grid-dark opacity-70 pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-[#5146E5]/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[560px] h-[560px] rounded-full bg-[#21C6D8]/15 blur-[140px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 space-y-7">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#21C6D8]/30 bg-[#17243D]/70 px-4 py-1.5 text-xs font-medium tracking-wide text-[#21C6D8] backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Building What&apos;s Next • US &amp; Global Engineering</span>
          </motion.div>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] xl:text-[4rem] font-bold tracking-tight leading-[1.06] text-white"
          >
            AI-POWERED INNOVATION.
            <br />
            <span className="brand-gradient-text">BUILT FOR WHAT&apos;S NEXT.</span>
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="text-base sm:text-lg text-[#91A0B8] max-w-xl leading-relaxed"
          >
            We design and develop intelligent digital products that help businesses innovate
            faster, operate smarter, and scale with confidence.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <MagneticButton
              as="button"
              type="button"
              onClick={() => onNavigateToSection?.('#contact')}
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#5146E5] hover:bg-[#4439d6] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_32px_rgba(81,70,229,0.5)] hover:shadow-[0_0_38px_rgba(33,198,216,0.45)] transition-all duration-300 cursor-pointer"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              as="button"
              type="button"
              onClick={() => onNavigateToSection?.('#services')}
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/18 bg-white/5 hover:bg-white/10 px-7 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-all duration-300 cursor-pointer"
            >
              <span>Explore Our Expertise</span>
            </MagneticButton>
          </motion.div>

          {/* Subtle Trust Strip */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="pt-4 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 text-xs sm:text-sm text-[#91A0B8]"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#21C6D8]" />
              <span>US Office: Groton, CT</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#5146E5]" />
              <span>Engineering Hub: Surat, India</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>5.0 ★ Clutch Rated</span>
            </div>
          </motion.div>
        </div>

        {/* Right 3D Centerpiece Column */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12 }}
          className="lg:col-span-6 relative h-[360px] sm:h-[440px] lg:h-[560px] w-full"
        >
          <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#5146E5]/25 via-[#21C6D8]/20 to-transparent blur-3xl pointer-events-none" />
          <WebGLErrorBoundary fallback={<HeroSceneFallback />}>
            {showInteractive3D ? (
              <Suspense fallback={<HeroSceneFallback />}>
                <HeroScene scrollProgress={scrollProgress} />
              </Suspense>
            ) : (
              <HeroSceneFallback />
            )}
          </WebGLErrorBoundary>

          {/* Floating Telemetry Pill */}
          <div className="hidden sm:flex items-center gap-3 absolute bottom-6 right-4 lg:right-6 glass-dark rounded-2xl px-4 py-2.5 text-xs text-[#F4F6FA] shadow-xl">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#21C6D8] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#21C6D8]" />
            </span>
            <span className="font-medium">Interactive Neural Core • Move Cursor</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Hint */}
      <button
        type="button"
        onClick={() => onNavigateToSection?.('#achievements')}
        aria-label="Scroll to company achievements"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-1 text-xs text-[#91A0B8] hover:text-white transition cursor-pointer"
      >
        <span className="uppercase tracking-[0.22em] text-[10px]">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-[#21C6D8]" />
      </button>
    </section>
  )
}
