import PendingLink from '@/components/ui/PendingLink'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import SocialIcon from '@/components/ui/SocialIcon'
import { technicalSide } from '@/data/portfolio'

export default function TechnicalSideSection() {
  return (
    <section id="technical-side" aria-labelledby="technical-side-title" className="grid gap-8 border-t border-rule py-14 md:gap-10 md:py-20 lg:py-24">
      <Reveal>
        <SectionHeading label="TECHNICAL INTERESTS" title="The Technical Side" id="technical-side-title" />
      </Reveal>
      <Reveal delay={80} className="grid justify-items-start gap-5">
        <p className="w-full max-w-[1100px] font-newsreader text-[17px] leading-[1.65] text-muted md:text-[18px]">
          {technicalSide.description}
        </p>
        <ul aria-label="Developer and competitive programming profiles" className="flex flex-wrap items-center gap-3">
          {technicalSide.profiles.map(({ platform, label, href }) => (
            <li key={platform}>
              <PendingLink
                href={href}
                label={`${label} profile`}
                className={`inline-flex size-11 items-center justify-center rounded-sm text-muted transition-[color,transform,opacity] duration-200 ease-out hover:-translate-y-0.5 hover:text-accent hover:opacity-100 focus-visible:-translate-y-0.5 focus-visible:text-accent focus-visible:opacity-100 ${href ? 'opacity-90' : 'opacity-45'}`}
              >
                <SocialIcon name={platform} />
              </PendingLink>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
