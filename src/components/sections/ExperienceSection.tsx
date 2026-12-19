import SectionHeading from '@/components/ui/SectionHeading'
import { experience } from '@/data/portfolio'
import { mono, split } from '@/lib/styles'

export default function ExperienceSection() {
  return (
    <section aria-labelledby="experience-title" className={`${split} border-t border-rule py-14 md:py-20 lg:py-24`}>
      <SectionHeading title="Experience" id="experience-title" />
      <ol className="divide-y divide-rule">
        {experience.map(({ role, organization, dates, contributions }, index) => (
          <li key={role} className="flex items-start gap-[18px] py-5 first:pt-0 last:pb-0">
            <span className={`${mono} pt-[3px] tracking-[1.05px] text-accent`} aria-hidden="true">
              0{index + 1}
            </span>
            <div className="grid gap-2">
              <h3 className="font-inter-semi text-[19px] leading-[25px] font-semibold tracking-[-0.35px]">{role}</h3>
              <p className="text-[15px] leading-[21px] text-muted">{organization}</p>
              <p className={`${mono} text-accent`}>{dates}</p>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
                {contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
