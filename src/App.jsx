import React, { useCallback, useEffect, useRef } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Preloader } from './components/Preloader'
import { Navbar } from './components/Navbar'
import { Footer } from './components/sections/Footer'
import { HomePage } from './pages/HomePage'
import { CaseStudyDetailPage } from './pages/CaseStudyDetailPage'
import { useReducedMotion } from './hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

function AppShell() {
  const lenisRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const rafTick = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(rafTick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(rafTick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion])

  const handleNavigateToSection = useCallback(
    (href) => {
      const targetId = href.replace('#', '')
      const el = document.getElementById(targetId)
      if (!el) return

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(el, { offset: -72 })
      } else {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
      }
    },
    [reducedMotion]
  )

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1221] text-[#F4F6FA]">
      <Preloader />
      <Navbar onNavigateToSection={handleNavigateToSection} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onNavigateToSection={handleNavigateToSection} />} />
          <Route
            path="/case-studies/:slug"
            element={<CaseStudyDetailPage onNavigateToSection={handleNavigateToSection} />}
          />
          <Route path="*" element={<HomePage onNavigateToSection={handleNavigateToSection} />} />
        </Routes>
      </div>
      <Footer onNavigateToSection={handleNavigateToSection} />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
