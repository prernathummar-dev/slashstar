import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { BrandLogo } from './BrandLogo'
import { MagneticButton } from './MagneticButton'
import { NAV_LINKS } from '../data/slashStarData'

export function Navbar({ onNavigateToSection }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (location.pathname !== '/') return
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.05 }
    )
    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [location.pathname])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        onNavigateToSection?.(href)
      }, 120)
      return
    }
    onNavigateToSection?.(href)
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-10 pt-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto mx-auto max-w-7xl rounded-2xl transition-all duration-500 ${
          scrolled
            ? 'bg-[#17243D]/85 backdrop-blur-xl border border-white/12 shadow-[0_14px_40px_rgba(6,12,26,0.45)] py-3 px-5 sm:px-6'
            : 'bg-transparent border border-transparent py-3.5 px-4 sm:px-5'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#21C6D8] rounded-lg"
            aria-label="Slash Star Home"
          >
            <BrandLogo variant="dark" size="md" />
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === '/' && activeSection === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#91A0B8] hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#5146E5] to-[#21C6D8]"
                    />
                  )}
                </a>
              )
            })}
          </div>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <MagneticButton
              as="a"
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#5146E5] hover:bg-[#4439d6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(81,70,229,0.45)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(33,198,216,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#21C6D8]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/8 border border-white/12 text-white hover:bg-white/14 transition"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto lg:hidden mx-auto max-w-7xl mt-2 rounded-2xl bg-[#111B30]/95 backdrop-blur-2xl border border-white/12 p-5 shadow-2xl"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium text-[#F4F6FA] hover:bg-white/8 transition"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#21C6D8]" />
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5146E5] to-[#21C6D8] px-5 py-3 text-sm font-semibold text-white"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
