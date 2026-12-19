import SectionHeading from '@/components/ui/SectionHeading'
import { skills } from '@/data/portfolio'

export default function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="grid gap-8 border-t border-rule py-14 md:gap-10 md:py-20 lg:py-24">
      <SectionHeading label="TECHNICAL SKILLS" title="Tools of the trade." id="skills-title" />
      <dl className="divide-y divide-rule">
        {skills.map(({ category, items }) => (
          <div key={category} className="grid gap-2 py-5 first:pt-0 last:pb-0">
            <dt className="font-inter-semi text-lg leading-7 font-semibold">{category}</dt>
            <dd className="max-w-[720px] text-base leading-7 text-muted">{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
