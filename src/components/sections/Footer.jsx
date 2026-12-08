import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Globe } from 'lucide-react'
import { BrandLogo } from '../BrandLogo'
import { COMPANY_INFO, INDUSTRIES, NAV_LINKS, SERVICES } from '../../data/slashStarData'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer({ onNavigateToSection }) {
  const location = useLocation()
  const navigate = useNavigate()

  const handleLinkClick = (e, href) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => onNavigateToSection?.(href), 120)
      return
    }
    onNavigateToSection?.(href)
  }

  return (
    <footer className="relative bg-[#070C17] text-[#91A0B8] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="dark" size="lg" />
            <p className="text-sm leading-relaxed max-w-sm">
              An AI-empowered software development and digital product studio transforming
              ambitious ideas into scalable software for US startups and global enterprises.
            </p>
            <p className="font-display text-sm font-semibold text-white">
              {COMPANY_INFO.footerTagline}
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={COMPANY_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Slash Star on LinkedIn"
                className="w-10 h-10 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center text-white hover:bg-[#5146E5] hover:border-[#5146E5] transition"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
              <a
                href={COMPANY_INFO.socials.behance}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Slash Star on Behance"
                className="w-10 h-10 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center text-xs font-bold text-white hover:bg-[#21C6D8] hover:text-[#0B1221] hover:border-[#21C6D8] transition"
              >
                Bē
              </a>
              <a
                href={COMPANY_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Slash Star on YouTube"
                className="w-10 h-10 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center text-white hover:bg-[#5146E5] hover:border-[#5146E5] transition"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
                </svg>
              </a>
              <a
                href={COMPANY_INFO.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Official Slash Star Website"
                className="w-10 h-10 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center text-white hover:bg-[#21C6D8] hover:text-[#0B1221] hover:border-[#21C6D8] transition"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => handleLinkClick(e, '#services')}
                    className="hover:text-[#21C6D8] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries & Contact */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Key Industries
              </h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {INDUSTRIES.slice(0, 8).map((ind) => (
                  <a
                    key={ind.name}
                    href="#industries"
                    onClick={(e) => handleLinkClick(e, '#industries')}
                    className="rounded-lg bg-white/5 border border-white/8 px-2.5 py-1 text-xs hover:border-[#21C6D8]/40 hover:text-white transition"
                  >
                    {ind.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="text-white font-semibold">Global Offices</div>
              <div>Groton, CT (USA) • {COMPANY_INFO.offices[0].phone}</div>
              <div>Surat, GJ (India) • {COMPANY_INFO.offices[1].phone}</div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-1 text-[#21C6D8] hover:underline pt-1"
              >
                <span>{COMPANY_INFO.email}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#91A0B8]/80">
          <p>
            &copy; {CURRENT_YEAR} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>{COMPANY_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
