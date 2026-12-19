import Art from '@/components/ui/Art'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { profile } from '@/data/portfolio'

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="grid gap-8 border-t border-rule py-14 md:grid-cols-[minmax(0,1fr)_45.335%] md:gap-12 md:py-20 lg:gap-16 lg:py-24">
      <Reveal>
        <SectionHeading label="PERSONAL" title="Beyond the build." id="about-title">
          <p className="flex items-center gap-[7px] pt-[3px] font-lora text-[23px] leading-[26px] text-accent italic">
            <Art name="terminal" /> always up for a challenge
          </p>
        </SectionHeading>
      </Reveal>
      <Reveal delay={80}>
        <p className="max-w-[720px] text-[19px] leading-[30px] text-muted">
          {profile.about}
        </p>
      </Reveal>
    </section>
  )
}
