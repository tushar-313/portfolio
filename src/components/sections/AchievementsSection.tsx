import SectionHeading from '@/components/ui/SectionHeading'
import { achievements } from '@/data/portfolio'

export default function AchievementsSection() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="grid gap-8 border-t border-rule py-14 md:gap-10 md:py-20 lg:py-24">
      <SectionHeading label="ACHIEVEMENTS" title="Milestones along the way." id="achievements-title" />
      <ul className="divide-y divide-rule">
        {achievements.map(({ title, description }) => (
          <li key={title} className="grid gap-2 py-5 first:pt-0 last:pb-0">
            <h3 className="font-inter-semi text-lg leading-7 font-semibold">{title}</h3>
            <p className="max-w-[720px] text-base leading-7 text-muted">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
