import React from 'react'
import { motion } from 'framer-motion'
import { Award, Clock, Cpu, MessageSquareCheck, ShieldCheck, Sliders } from 'lucide-react'
import { WHY_CHOOSE_ITEMS } from '../../data/slashStarData'

const ICON_MAP = {
  Award,
  Sliders,
  MessageSquareCheck,
  Cpu,
  ShieldCheck,
  Clock,
}

export function WhyChooseSection() {
  return (
    <section className="relative py-24 sm:py-32 bg-[#0B1221] overflow-hidden">
      <div className="absolute -left-24 top-1/3 w-96 h-96 rounded-full bg-[#5146E5]/15 blur-[130px] pointer-events-none" />
      <div className="absolute -right-24 bottom-1/4 w-96 h-96 rounded-full bg-[#21C6D8]/12 blur-[130px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#21C6D8]">
            Why Choose Slash Star
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            More Than Developers.{' '}
            <span className="brand-gradient-text">Your Technology Partners.</span>
          </h2>
          <p className="mt-4 text-base text-[#91A0B8]">
            Built for US startups, SaaS innovators, and enterprise teams seeking predictable
            execution without vendor friction.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Award
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="group relative rounded-3xl glass-dark p-7 hover:border-[#21C6D8]/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#5146E5]/25 to-[#21C6D8]/20 border border-white/15 flex items-center justify-center text-[#21C6D8] group-hover:scale-105 group-hover:text-white group-hover:from-[#5146E5] group-hover:to-[#21C6D8] transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[11px] tracking-widest text-[#91A0B8]/70">
                    {item.code}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#91A0B8] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
