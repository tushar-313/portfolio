import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { experience } from '@/data/portfolio'
import { mono } from '@/lib/styles'

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="grid gap-8 border-t border-rule py-12 md:gap-10 md:py-16 lg:py-20">
      <Reveal>
        <SectionHeading label="EXPERIENCE" title="Where I’ve contributed." id="experience-title" />
      </Reveal>
      <Reveal delay={80}>
        <ol className="m-0 list-none p-0">
        {experience.map(({ role, organization, dates, contributions }, index) => (
          <li
            key={role}
            className="group border-b border-rule py-6 transition-colors duration-200 ease-out first:pt-0 last:border-b-0 last:pb-0 hover:border-muted/55 md:py-7"
          >
            <div className="grid gap-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] md:items-start md:gap-6 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] lg:gap-8">
              <div className="flex min-w-0 items-start gap-4">
                <span className={`${mono} shrink-0 pt-[3px] tracking-[1.05px] text-accent`} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="grid min-w-0 gap-1">
                  <h3 className="font-manrope text-[19px] leading-[25px] font-semibold tracking-[-0.02em] text-ink">
                    {role}
                  </h3>
                  <p className="font-manrope text-[14.5px] leading-[22px] text-muted">{organization}</p>
                  {dates && <p className={`${mono} pt-1 text-accent`}>{dates}</p>}
                </div>
              </div>
              <ul className="grid min-w-0 max-w-[62ch] gap-2 pl-[34px] font-newsreader text-[16.5px] leading-[1.6] text-muted md:pl-0">
                {contributions.map((contribution) => (
                  <li
                    key={contribution}
                    className="relative pl-4 before:absolute before:top-[11px] before:left-0 before:size-1.5 before:rounded-full before:bg-accent before:content-['']"
                  >
                    {contribution}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      </Reveal>
    </section>
  )
}
