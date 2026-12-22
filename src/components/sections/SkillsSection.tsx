import EngineeringOrbit from '@/components/sections/EngineeringOrbit'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { skills } from '@/data/portfolio'

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="grid gap-10 border-t border-rule py-10 md:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] md:items-center md:gap-8 md:py-14 lg:grid-cols-[minmax(0,53fr)_minmax(0,47fr)] lg:gap-12 lg:py-16 xl:gap-16"
    >
      <Reveal className="grid gap-6 md:gap-7">
        <SectionHeading label="TECHNICAL SKILLS" title="Tools of the trade." id="skills-title" />
        <ol className="m-0 list-none divide-y divide-rule p-0">
          {skills.map(({ category, items }, index) => (
            <li key={category} className="grid grid-cols-[44px_minmax(0,1fr)] items-center gap-4 py-3.5 first:pt-0 last:pb-0 sm:grid-cols-[52px_minmax(0,1fr)] sm:gap-5">
              <span aria-hidden="true" className="font-plex text-[24px] leading-none font-medium tracking-[-0.02em] text-accent sm:text-[28px]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="grid gap-1 border-l border-rule pl-4 sm:pl-5">
                <h3 className="font-manrope text-[17px] leading-6 font-semibold text-ink sm:text-[18px]">
                  {category}
                </h3>
                <p className="font-newsreader text-[16px] leading-[1.55] text-muted">
                  {items.join(', ')}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
      <Reveal delay={100}>
        <EngineeringOrbit />
      </Reveal>
    </section>
  )
}
