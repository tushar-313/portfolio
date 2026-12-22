import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import AboutSection from '@/components/sections/AboutSection'
import AchievementsSection from '@/components/sections/AchievementsSection'
import SkillsSection from '@/components/sections/SkillsSection'
import EducationSection from '@/components/sections/EducationSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import HeroSection from '@/components/sections/HeroSection'
import TechnicalSideSection from '@/components/sections/TechnicalSideSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import { frame } from '@/lib/styles'

export default function App() {
  return (
    <div id="top" className="min-h-dvh bg-paper font-manrope text-ink">
      <Header />
      <main className={frame}>
        <HeroSection />
        <TechnicalSideSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <AchievementsSection />
        <EducationSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  )
}
