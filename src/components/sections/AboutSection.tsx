import Art from '@/components/ui/Art'
import SectionHeading from '@/components/ui/SectionHeading'
import { profile } from '@/data/portfolio'
import { split } from '@/lib/styles'

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className={`${split} border-t border-rule py-14 md:py-20 lg:py-24`}>
      <SectionHeading title="A little about me" id="about-title">
        <p className="flex items-center gap-[7px] pt-[3px] font-lora text-[23px] leading-[26px] text-accent italic">
          <Art name="terminal" /> curious by default
        </p>
      </SectionHeading>
      <p className="text-[19px] leading-[30px] text-muted">
        {profile.about}
      </p>
    </section>
  )
}
