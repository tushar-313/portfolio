import Art from '@/components/ui/Art'
import { profile } from '@/data/portfolio'
import { frame } from '@/lib/styles'

export default function Header() {
  return (
    <header className={frame}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 border-b border-rule py-2.5 sm:py-3">
        <a href="#top" className="flex min-h-11 items-center gap-2.5 font-inter-bold text-[17px] leading-[21px] font-bold tracking-[-0.45px]">
          <Art name="monogram" />
          {profile.name}
        </a>
        <nav aria-label="Main navigation" className="flex gap-3.5 text-sm leading-[18px] sm:gap-[33px]">
          <a href="#work" className="inline-flex min-h-11 items-center font-inter-medium font-medium hover:underline">
            Work
          </a>
          <a href="#about" className="inline-flex min-h-11 items-center font-inter-medium font-medium hover:underline">
            About
          </a>
          <a href="#contact" className="inline-flex min-h-11 items-center gap-2.5 font-inter-semi font-semibold text-accent hover:underline">
            Contact <Art name="contactArrow" />
          </a>
        </nav>
      </div>
    </header>
  )
}
