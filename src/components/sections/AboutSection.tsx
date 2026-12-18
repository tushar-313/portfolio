import Art from '@/components/ui/Art'
import SectionHeading from '@/components/ui/SectionHeading'
import { split } from '@/lib/styles'

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className={`${split} border-t border-rule pt-[31px] pb-[70px]`}>
      <SectionHeading label="06 / ABOUT" title="A little about me" id="about-title">
        <p className="flex items-center gap-[7px] pt-[3px] font-lora text-[23px] leading-[26px] text-accent italic">
          <Art name="terminal" /> curious by default
        </p>
      </SectionHeading>
      <p className="text-[19px] leading-[30px] text-muted">
        I’m interested in what happens behind the interface: how data moves, how systems stay reliable, and how good tools make building easier. I like turning what I learn into software that solves practical problems.
      </p>
    </section>
  )
}
