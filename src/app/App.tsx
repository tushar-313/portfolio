import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import AboutSection from '@/components/sections/AboutSection'
import DetailSection from '@/components/sections/DetailSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import HeroSection from '@/components/sections/HeroSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import { detailSections } from '@/data/portfolio'
import { frame } from '@/lib/styles'

export default function App() {
  return (
    <div id="top" className="min-h-dvh bg-paper font-inter text-ink">
      <Header />
      <main className={frame}>
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        {detailSections.map((section, index) => (
          <DetailSection key={section.title} section={section} index={index} />
        ))}
        <AboutSection />
      </main>
      <Footer />
    </div>
  )
}
