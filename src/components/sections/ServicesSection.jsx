import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, X } from 'lucide-react'
import { SERVICES } from '../../data/slashStarData'
import { TiltCard } from '../TiltCard'
import { ServiceSpatialIcon } from '../three/ServiceSpatialIcon'

export function ServicesSection({ onSelectServiceInquiry }) {
  const [activeService, setActiveService] = useState(null)

  const handleStartForService = (service) => {
    setActiveService(null)
    onSelectServiceInquiry?.(service.projectTypeValue)
  }

  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#0B1221] via-[#111B30] to-[#17243D] overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full bg-[#5146E5]/14 blur-[140px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#21C6D8]/30 bg-[#17243D]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#21C6D8]">
            Our Capabilities
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Everything You Need to Build What&apos;s Next.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#91A0B8] leading-relaxed">
            Full-spectrum software engineering, product design, and AI integration delivered by
            dedicated multidisciplinary teams.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
            >
              <TiltCard className="h-full">
                <div className="group service-card-glow h-full rounded-3xl glass-dark p-7 flex flex-col justify-between transition-all duration-300 hover:bg-[#17243D]/80 shadow-[0_18px_50px_rgba(4,9,20,0.45)]">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <ServiceSpatialIcon iconKey={service.iconKey} accent={service.accent} />
                      <span className="font-display text-xs font-bold tracking-[0.2em] text-[#91A0B8]/80">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl sm:text-2xl font-bold text-white uppercase tracking-tight">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#91A0B8] leading-relaxed">
                      {service.shortDesc}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-center gap-2.5 text-sm text-[#E2E8F0]">
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: service.accent }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-4 border-t border-white/8">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#21C6D8] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070C17]/80 backdrop-blur-md"
            onClick={() => setActiveService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-[#111B30] border border-white/15 p-7 sm:p-9 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/8 hover:bg-white/15 flex items-center justify-center text-[#91A0B8] hover:text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-4">
                <ServiceSpatialIcon iconKey={activeService.iconKey} accent={activeService.accent} />
                <div>
                  <span className="text-xs font-bold tracking-[0.2em] text-[#21C6D8]">
                    SERVICE {activeService.number}
                  </span>
                  <h3 id="service-modal-title" className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {activeService.title}
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-base text-[#91A0B8] leading-relaxed">
                {activeService.shortDesc}
              </p>

              <div className="mt-6 grid sm:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-white/4 border border-white/8 p-5">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#21C6D8]">
                    Core Capabilities
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {activeService.items.map((item) => (
                      <li key={item} className="text-sm text-white/90 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#5146E5]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-white/4 border border-white/8 p-5">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#21C6D8]">
                    Engineering Deliverables
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeService.deliverables.map((deliv) => (
                      <li key={deliv} className="text-sm text-white/90 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#21C6D8] shrink-0 mt-0.5" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="rounded-xl border border-white/15 px-5 py-2.5 text-sm font-medium text-[#91A0B8] hover:text-white transition cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleStartForService(activeService)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#5146E5] to-[#21C6D8] px-6 py-2.5 text-sm font-semibold text-white shadow-lg hover:opacity-95 transition cursor-pointer"
                >
                  <span>Start a {activeService.title} Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
