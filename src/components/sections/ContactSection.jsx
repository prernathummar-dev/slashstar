import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  ExternalLink,
} from 'lucide-react'
import {
  BUDGET_RANGES,
  COMPANY_INFO,
  PROJECT_TYPES,
} from '../../data/slashStarData'
import { MagneticButton } from '../MagneticButton'

const INITIAL_FORM = {
  fullName: '',
  email: '',
  companyName: '',
  budget: '$30,000 – $75,000',
  description: '',
}

export function ContactSection({ selectedProjectType, onProjectTypeChange }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [referenceId, setReferenceId] = useState('')

  const activeProjectType = PROJECT_TYPES.includes(selectedProjectType)
    ? selectedProjectType
    : 'AI Development'

  const validate = () => {
    const nextErrors = {}
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.'
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid business email address.'
    }
    if (!form.companyName.trim()) {
      nextErrors.companyName = 'Please enter your company or organization name.'
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      nextErrors.description =
        'Please share a brief overview of your project goals (at least 15 characters).'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (field) => (e) => {
    const value = e.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    try {
      await new Promise((resolve) => setTimeout(resolve, 650))
      const refCode = `SS-${Math.floor(100000 + Math.random() * 900000)}`
      setReferenceId(refCode)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Project Inquiry (${activeProjectType}) — ${form.companyName || form.fullName}`
  )}&body=${encodeURIComponent(
    `Name: ${form.fullName}\nEmail: ${form.email}\nCompany: ${form.companyName}\nProject Type: ${activeProjectType}\nEstimated Budget: ${form.budget}\n\nProject Overview:\n${form.description}`
  )}`

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-[#0B1221] overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-dark opacity-45 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Office Details & Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#21C6D8]/30 bg-[#17243D]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#21C6D8]">
                Contact Us
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Let&apos;s Create Something Extraordinary.
              </h2>
              <p className="mt-4 text-base text-[#91A0B8] leading-relaxed">
                Tell us about your product roadmap, AI initiative, or engineering challenge. Our
                US and India leadership teams respond within one business day.
              </p>
            </div>

            {/* Direct Email Card */}
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="group flex items-center gap-4 rounded-2xl glass-dark p-5 hover:border-[#21C6D8]/45 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5146E5] to-[#21C6D8] flex items-center justify-center text-white shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#91A0B8]">
                  Direct Email
                </div>
                <div className="font-display text-lg font-bold text-white group-hover:text-[#21C6D8] transition-colors">
                  {COMPANY_INFO.email}
                </div>
              </div>
            </a>

            {/* Global Offices */}
            <div className="space-y-4">
              {COMPANY_INFO.offices.map((office) => (
                <div
                  key={office.city}
                  className="rounded-2xl glass-dark p-6 space-y-3 border border-white/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#21C6D8]">
                      {office.region}
                    </span>
                    <span className="text-[11px] font-mono text-[#91A0B8]">
                      {office.timezone}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">{office.city}</h3>
                  <div className="flex items-start gap-2.5 text-sm text-[#91A0B8]">
                    <MapPin className="w-4 h-4 text-[#5146E5] shrink-0 mt-0.5" />
                    <span>{office.address}</span>
                  </div>
                  <a
                    href={office.telHref}
                    className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#21C6D8] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#21C6D8]" />
                    <span>{office.phone}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Right Project Inquiry Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              className="rounded-3xl glass-dark border border-white/15 p-7 sm:p-10 shadow-[0_24px_70px_rgba(4,9,20,0.55)]"
            >
              {status === 'success' ? (
                <div className="py-10 text-center space-y-5">
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <span className="inline-block font-mono text-xs uppercase tracking-widest text-[#21C6D8]">
                      Inquiry Logged • Ref {referenceId}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      Thank You, {form.fullName}!
                    </h3>
                    <p className="text-sm sm:text-base text-[#91A0B8] max-w-md mx-auto leading-relaxed">
                      Your <span className="text-white font-medium">{activeProjectType}</span>{' '}
                      inquiry for <span className="text-white font-medium">{form.companyName}</span>{' '}
                      has been prepared and validated.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#5146E5] to-[#21C6D8] px-6 py-3 text-sm font-semibold text-white shadow-lg hover:opacity-95 transition"
                    >
                      <span>Send via Email App</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM)
                        setStatus('idle')
                      }}
                      className="rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-white hover:bg-white/8 transition cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-[#91A0B8] mb-2">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={handleChange('fullName')}
                        placeholder="Alex Morgan"
                        className={`w-full rounded-xl bg-[#0B1221]/85 border px-4 py-3 text-sm text-white placeholder:text-[#91A0B8]/50 focus:outline-none focus:ring-2 focus:ring-[#21C6D8] transition ${
                          errors.fullName ? 'border-rose-400' : 'border-white/12'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#91A0B8] mb-2">
                        Business Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        placeholder="alex@company.com"
                        className={`w-full rounded-xl bg-[#0B1221]/85 border px-4 py-3 text-sm text-white placeholder:text-[#91A0B8]/50 focus:outline-none focus:ring-2 focus:ring-[#21C6D8] transition ${
                          errors.email ? 'border-rose-400' : 'border-white/12'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="companyName" className="block text-xs font-semibold uppercase tracking-wider text-[#91A0B8] mb-2">
                        Company Name *
                      </label>
                      <input
                        id="companyName"
                        type="text"
                        value={form.companyName}
                        onChange={handleChange('companyName')}
                        placeholder="Acme Technologies Inc."
                        className={`w-full rounded-xl bg-[#0B1221]/85 border px-4 py-3 text-sm text-white placeholder:text-[#91A0B8]/50 focus:outline-none focus:ring-2 focus:ring-[#21C6D8] transition ${
                          errors.companyName ? 'border-rose-400' : 'border-white/12'
                        }`}
                      />
                      {errors.companyName && (
                        <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.companyName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="projectType" className="block text-xs font-semibold uppercase tracking-wider text-[#91A0B8] mb-2">
                        Project Type
                      </label>
                      <select
                        id="projectType"
                        value={activeProjectType}
                        onChange={(e) => onProjectTypeChange?.(e.target.value)}
                        className="w-full rounded-xl bg-[#0B1221]/85 border border-white/12 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#21C6D8] transition"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type} className="bg-[#111B30] text-white">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-xs font-semibold uppercase tracking-wider text-[#91A0B8] mb-2">
                      Estimated Budget
                    </label>
                    <select
                      id="budget"
                      value={form.budget}
                      onChange={handleChange('budget')}
                      className="w-full rounded-xl bg-[#0B1221]/85 border border-white/12 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#21C6D8] transition"
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range} className="bg-[#111B30] text-white">
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="description" className="block text-xs font-semibold uppercase tracking-wider text-[#91A0B8] mb-2">
                      Project Description *
                    </label>
                    <textarea
                      id="description"
                      rows={4}
                      value={form.description}
                      onChange={handleChange('description')}
                      placeholder="Share your goals, target launch timeline, key features, or AI/cloud integration requirements..."
                      className={`w-full rounded-xl bg-[#0B1221]/85 border px-4 py-3 text-sm text-white placeholder:text-[#91A0B8]/50 focus:outline-none focus:ring-2 focus:ring-[#21C6D8] transition resize-none ${
                        errors.description ? 'border-rose-400' : 'border-white/12'
                      }`}
                    />
                    {errors.description && (
                      <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.description}</span>
                      </p>
                    )}
                  </div>

                  {status === 'error' && (
                    <div className="rounded-xl bg-rose-500/15 border border-rose-400/35 px-4 py-3 text-sm text-rose-300 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>
                        Unable to process submission automatically. Please email{' '}
                        <a href={`mailto:${COMPANY_INFO.email}`} className="underline text-white">
                          {COMPANY_INFO.email}
                        </a>{' '}
                        directly.
                      </span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <span className="text-xs text-[#91A0B8]">
                      NDA available upon request • Direct US &amp; India engineering access
                    </span>

                    <MagneticButton
                      as="button"
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#5146E5] to-[#21C6D8] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(81,70,229,0.4)] hover:opacity-95 disabled:opacity-60 transition cursor-pointer"
                    >
                      <span>
                        {status === 'submitting' ? 'Submitting Inquiry...' : 'Submit Project Inquiry'}
                      </span>
                      <Send className="w-4 h-4" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
