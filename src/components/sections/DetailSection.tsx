import SectionHeading from '@/components/ui/SectionHeading'
import { split } from '@/lib/styles'
import type { DetailSectionData } from '@/types/portfolio'

interface DetailSectionProps {
  section: DetailSectionData
  index: number
}

export default function DetailSection({ section, index }: DetailSectionProps) {
  const { title, label, rows } = section

  return (
    <section aria-labelledby={`details-${index}`} className={`${split} border-t border-rule pt-[27px] pb-12`}>
      <SectionHeading label={label} title={title} id={`details-${index}`} />
      <dl className="divide-y divide-rule">
        {rows.map(([term, definition]) => (
          <div key={term} className="grid grid-cols-[minmax(0,42.33%)_minmax(0,1fr)] items-center gap-3 py-2.5 first:pt-0 last:pb-0 lg:gap-[18px]">
            <dt className="font-inter-semi text-[15px] leading-[21px] font-semibold">{term}</dt>
            <dd className="text-sm leading-5 text-muted">{definition}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
