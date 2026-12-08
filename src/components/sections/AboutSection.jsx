import React, { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { ABOUT_PILLARS } from '../../data/slashStarData'
import { WebGLErrorBoundary } from '../WebGLErrorBoundary'
import { AboutArchitectureFallback } from '../three/SceneFallbacks'
import { useDeviceTier } from '../../hooks/useDeviceTier'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const AboutArchitectureScene = lazy(() => import('../three/AboutArchitectureScene'))

export function AboutSection() {
  const { isMobile, canRenderWebGL } = useDeviceTier()
  const reducedMotion = useReducedMotion()
  const showInteractive3D = canRenderWebGL && !isMobile && !reducedMotion

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#F4F6FA] text-[#17243D] overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-light opacity-80 pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Narrative & Three Feature Cards */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
              className="space-y-4"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-[#5146E5]/10 border border-[#5146E5]/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5146E5]">
                About Slash Star
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-[#17243D]">
                Technology That Moves Your Business Forward.
              </h2>
              <p className="text-base sm:text-lg text-[#4A5B78] leading-relaxed max-w-2xl">
                At Slash Star, we combine engineering excellence, thoughtful design, and emerging
                technologies to transform ambitious ideas into meaningful digital experiences. From
                concept to deployment and beyond, we help businesses build solutions designed for
                the future.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              {ABOUT_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group rounded-2xl bg-white p-6 border border-[#17243D]/8 shadow-[0_10px_30px_rgba(23,36,61,0.05)] hover:shadow-[0_18px_40px_rgba(81,70,229,0.12)] hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="inline-block font-display text-xs font-bold tracking-widest text-[#5146E5] bg-[#5146E5]/10 px-2.5 py-1 rounded-md">
                    {pillar.number}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#17243D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#586A87] leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Interactive 3D Digital Architecture Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <div className="relative h-[360px] sm:h-[430px] rounded-3xl bg-gradient-to-br from-[#17243D] via-[#121D34] to-[#0B1221] border border-[#17243D]/15 shadow-[0_24px_60px_rgba(23,36,61,0.18)] overflow-hidden">
              <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#21C6D8]/20 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-[#5146E5]/25 blur-3xl pointer-events-none" />

              <WebGLErrorBoundary fallback={<AboutArchitectureFallback />}>
                {showInteractive3D ? (
                  <Suspense fallback={<AboutArchitectureFallback />}>
                    <AboutArchitectureScene />
                  </Suspense>
                ) : (
                  <AboutArchitectureFallback />
                )}
              </WebGLErrorBoundary>

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                <span className="rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-medium text-white">
                  3D Digital Architecture
                </span>
                {showInteractive3D && (
                  <span className="rounded-full bg-[#21C6D8]/15 border border-[#21C6D8]/30 px-3 py-1 text-[11px] font-medium text-[#21C6D8]">
                    Drag to Rotate
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
