import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  Briefcase,
  Building2,
  Compass,
  Film,
  GraduationCap,
  HeartPulse,
  Landmark,
  Plane,
  ShoppingBag,
  Trophy,
  Truck,
  Users,
  Zap,
} from 'lucide-react'
import { INDUSTRIES } from '../../data/slashStarData'

const ICON_MAP = {
  HeartPulse,
  Landmark,
  ShoppingBag,
  Building2,
  GraduationCap,
  Trophy,
  Truck,
  Compass,
  Activity,
  Film,
  Users,
  Plane,
  Zap,
  Briefcase,
}

export function IndustriesSection() {
  const [hoveredName, setHoveredName] = useState(null)

  return (
    <section
      id="industries"
      className="relative py-24 sm:py-32 bg-[#F4F6FA] text-[#17243D] overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-light opacity-70 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#5146E5]/10 border border-[#5146E5]/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5146E5]">
              Domain Versatility
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#17243D]">
              Technology for Every Industry.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#586A87] max-w-md">
            Across 12+ global sectors, we translate complex domain compliance, hardware, and
            customer workflows into intuitive digital products.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {INDUSTRIES.map((industry, idx) => {
            const Icon = ICON_MAP[industry.icon] || Briefcase
            const isHovered = hoveredName === industry.name
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.05 }}
                onMouseEnter={() => setHoveredName(industry.name)}
                onMouseLeave={() => setHoveredName(null)}
                className="group relative rounded-2xl bg-white p-5 border border-[#17243D]/8 shadow-[0_8px_24px_rgba(23,36,61,0.04)] hover:border-[#5146E5]/40 hover:shadow-[0_18px_36px_rgba(81,70,229,0.12)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {/* Unique Subtle Accent Beam */}
                <div
                  className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#5146E5] to-[#21C6D8] transition-opacity duration-300 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                <div className="flex items-start justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#17243D] text-[#21C6D8] flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-[#5146E5] group-hover:to-[#21C6D8] group-hover:text-white transition-colors duration-300 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#5146E5] bg-[#5146E5]/8 px-2.5 py-1 rounded-full">
                    {industry.tag}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-[#17243D]">
                  {industry.name}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#586A87] leading-relaxed">
                  {industry.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
