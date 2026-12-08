import React, { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { MagneticButton } from '../MagneticButton'
import { WebGLErrorBoundary } from '../WebGLErrorBoundary'
import { CtaStarFallback } from '../three/SceneFallbacks'
import { useDeviceTier } from '../../hooks/useDeviceTier'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const CtaStarScene = lazy(() => import('../three/CtaStarScene'))

export function CtaSection({ onNavigateToSection }) {
  const { isMobile, canRenderWebGL } = useDeviceTier()
  const reducedMotion = useReducedMotion()
  const show3D = canRenderWebGL && !isMobile && !reducedMotion

  return (
    <section className="relative py-24 sm:py-28 bg-gradient-to-br from-[#17243D] via-[#111B30] to-[#0B1221] overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark opacity-45 pointer-events-none" />
      <div className="absolute -left-28 top-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full bg-[#5146E5]/25 blur-[140px] pointer-events-none" />
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full bg-[#21C6D8]/20 blur-[140px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="rounded-3xl glass-dark border border-white/15 p-8 sm:p-12 lg:p-14 grid lg:grid-cols-12 gap-8 items-center overflow-hidden shadow-[0_28px_80px_rgba(4,9,20,0.65)]">
          <div className="lg:col-span-7 space-y-6">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full border border-[#21C6D8]/35 bg-[#21C6D8]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#21C6D8]"
            >
              Start Building
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06 }}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight"
            >
              Have an Idea?{' '}
              <span className="brand-gradient-text">Let&apos;s Build It.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 }}
              className="text-base sm:text-lg text-[#91A0B8] max-w-xl leading-relaxed"
            >
              Your next big idea deserves the right technology partner. Let&apos;s turn your vision
              into a powerful digital product.
            </motion.p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton
                as="button"
                type="button"
                onClick={() => onNavigateToSection?.('#contact')}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#5146E5] hover:bg-[#4439d6] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_28px_rgba(81,70,229,0.5)] transition-all cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigateToSection?.('#contact')
                }}
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/5 hover:bg-white/12 px-7 py-3.5 text-sm sm:text-base font-semibold text-white transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#21C6D8]" />
                <span>Talk to Our Team</span>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-[260px] sm:h-[320px] w-full">
            <WebGLErrorBoundary fallback={<CtaStarFallback />}>
              {show3D ? (
                <Suspense fallback={<CtaStarFallback />}>
                  <CtaStarScene />
                </Suspense>
              ) : (
                <CtaStarFallback />
              )}
            </WebGLErrorBoundary>
          </div>
        </div>
      </div>
    </section>
  )
}
