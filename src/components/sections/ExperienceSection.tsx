import SectionHeading from '@/components/ui/SectionHeading'
import { experience } from '@/data/portfolio'
import { mono, split } from '@/lib/styles'

export default function ExperienceSection() {
  return (
    <section aria-labelledby="experience-title" className={`${split} border-t border-rule pt-[27px] pb-12`}>
      <SectionHeading label="02 / EXPERIENCE" title="Experience" id="experience-title" />
      <ol className="divide-y divide-rule">
        {experience.map(([role, organization], index) => (
          <li key={role} className="flex items-start gap-[18px] py-2.5 first:pt-0 last:pb-0">
            <span className={`${mono} pt-[3px] tracking-[1.05px] text-accent`} aria-hidden="true">
              0{index + 1}
            </span>
            <div className="grid gap-px">
              <h3 className="font-inter-semi text-[19px] leading-[25px] font-semibold tracking-[-0.35px]">{role}</h3>
              <p className="text-[15px] leading-[21px] text-muted">{organization}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
