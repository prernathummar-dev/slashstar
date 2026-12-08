import React, { useState } from 'react'
import { HeroSection } from '../components/sections/HeroSection'
import { StatsSection } from '../components/sections/StatsSection'
import { AboutSection } from '../components/sections/AboutSection'
import { ServicesSection } from '../components/sections/ServicesSection'
import { IndustriesSection } from '../components/sections/IndustriesSection'
import { WhyChooseSection } from '../components/sections/WhyChooseSection'
import { CaseStudiesSection } from '../components/sections/CaseStudiesSection'
import { TechStackSection } from '../components/sections/TechStackSection'
import { ProcessSection } from '../components/sections/ProcessSection'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'
import { CtaSection } from '../components/sections/CtaSection'
import { ContactSection } from '../components/sections/ContactSection'

export function HomePage({ onNavigateToSection }) {
  const [selectedProjectType, setSelectedProjectType] = useState('AI Development')

  const handleSelectServiceInquiry = (projectType) => {
    setSelectedProjectType(projectType)
    onNavigateToSection?.('#contact')
  }

  return (
    <main>
      <HeroSection onNavigateToSection={onNavigateToSection} />
      <StatsSection />
      <AboutSection />
      <ServicesSection onSelectServiceInquiry={handleSelectServiceInquiry} />
      <IndustriesSection />
      <WhyChooseSection />
      <CaseStudiesSection />
      <TechStackSection />
      <ProcessSection />
      <TestimonialsSection />
      <CtaSection onNavigateToSection={onNavigateToSection} />
      <ContactSection
        selectedProjectType={selectedProjectType}
        onProjectTypeChange={setSelectedProjectType}
      />
    </main>
  )
}
