import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { education } from '@/data/portfolio'
import { mono } from '@/lib/styles'

export default function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-title" className="grid gap-8 border-t border-rule py-14 md:gap-10 md:py-20 lg:py-24">
      <Reveal>
        <SectionHeading label="EDUCATION" title="The foundation." id="education-title" />
      </Reveal>
      <div className="grid gap-5 lg:grid-cols-2">
        {education.map((entry, index) => (
          <Reveal key={entry.institution} delay={60 + index * 80} className="flex min-w-0">
            <article className="flex w-full min-w-0 flex-col rounded-xl border border-rule p-6 font-manrope transition-[transform,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-muted/50 focus-within:border-muted/50 md:p-8">
              <div className={`${mono} flex flex-wrap items-center justify-between gap-3 text-muted`}>
                <p>{entry.level}</p>
                {'period' in entry && <p>{entry.period}</p>}
              </div>
              <h3 className="mt-7 max-w-[400px] font-manrope text-2xl leading-8 font-semibold tracking-[-0.025em]">
                {entry.institution}
              </h3>
              <p className="mt-3 max-w-[360px] font-newsreader text-[17px] leading-[1.55] text-muted">{entry.qualification}</p>
              <div className="mt-auto pt-8">
                <div className="flex flex-wrap items-end justify-between gap-5 border-t border-rule pt-5">
                  <p className="text-sm leading-6 text-muted">{entry.location}</p>
                  <dl className="flex flex-wrap items-baseline gap-2 leading-6 text-muted">
                    <dt className={mono}>{entry.resultLabel}</dt>
                    <dd className="font-manrope text-sm font-semibold text-ink">{entry.result}</dd>
                  </dl>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
