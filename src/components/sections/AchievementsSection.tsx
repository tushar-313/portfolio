import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { achievementGroups } from '@/data/portfolio'
import { mono } from '@/lib/styles'

export default function AchievementsSection() {
  let entryIndex = 0

  return (
    <section id="achievements" aria-labelledby="achievements-title" className="grid gap-8 border-t border-rule py-12 md:gap-10 md:py-16 lg:py-20">
      <Reveal>
        <SectionHeading label="ACHIEVEMENTS" title="Milestones along the way." id="achievements-title" />
      </Reveal>
      <div className="grid gap-9 md:gap-10">
        {achievementGroups.map(({ label, items }, groupIndex) => (
          <Reveal key={label} delay={80 + groupIndex * 70} className="grid gap-4">
            <h3 className={`${mono} border-b border-rule pb-2.5 text-muted`}>{label}</h3>
            <ol className="m-0 list-none divide-y divide-rule p-0">
              {items.map(({ title, highlight, detail }) => {
                entryIndex += 1
                const number = String(entryIndex).padStart(2, '0')

                return (
                  <li
                    key={title}
                    className="grid grid-cols-[28px_minmax(0,1fr)] items-start gap-x-4 gap-y-1 py-4 first:pt-0 last:pb-0 md:grid-cols-[32px_minmax(0,320px)_minmax(0,1fr)] md:gap-x-6 lg:grid-cols-[32px_minmax(0,360px)_minmax(0,1fr)] lg:gap-x-8"
                  >
                    <span className={`${mono} pt-[3px] tracking-[1.05px] text-accent`} aria-hidden="true">
                      {number}
                    </span>
                    <h4 className="min-w-0 font-manrope text-[17px] leading-[24px] font-semibold tracking-[-0.015em] text-ink sm:text-[18px]">
                      {title}
                    </h4>
                    <div className="col-start-2 grid min-w-0 gap-0.5 md:col-start-auto">
                      <p className="font-manrope text-[16.5px] leading-[23px] font-medium text-accent">
                        {highlight}
                      </p>
                      {detail && (
                        <p className="max-w-[62ch] font-newsreader text-[16px] leading-[1.58] text-muted">
                          {detail}
                        </p>
                      )}
                    </div>
                  </li>
                )
              })}
            </ol>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
