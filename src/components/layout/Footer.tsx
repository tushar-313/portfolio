import Reveal from '@/components/ui/Reveal'
import SocialLinks from '@/components/ui/SocialLinks'
import SocialIcon from '@/components/ui/SocialIcon'
import { profile } from '@/data/portfolio'
import { frame, mono } from '@/lib/styles'

export default function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-heading" className="bg-footer text-footer-text">
      <div className={`${frame} pt-12 pb-8 md:pt-16 md:pb-10`}>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal className="grid min-w-0 justify-items-start gap-6">
            <p className={`${mono} text-[#d2c9b9]`}>CONTACT</p>
            <h2 id="contact-heading" className="max-w-[900px] text-[clamp(32px,5vw,56px)] leading-[1.08] tracking-[-0.045em]">
              <span className="block font-inter-bold font-bold">Let’s make</span>
              <span className="mt-2 block font-lora text-[#f5a28f] italic">something happen.</span>
            </h2>
          </Reveal>
          <Reveal delay={90} className="grid min-w-0 justify-items-start gap-6">
            <p className="max-w-[510px] text-base leading-7 text-[#d2c9b9] md:text-lg md:leading-8">
              A project, an internship opportunity, or a conversation about software—my inbox is open.
            </p>
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Say hello — email ${profile.email}`}
              className="group inline-flex min-h-12 items-center gap-3 rounded-sm bg-paper px-6 py-3 font-inter-semi text-base font-semibold text-ink transition-[background-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#f5a28f] focus-visible:-translate-y-0.5 focus-visible:bg-[#f5a28f] focus-visible:outline-footer-text"
            >
              <SocialIcon name="gmail" />
              Say hello
              <span aria-hidden="true" className="inline-block text-xl motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5">↗</span>
            </a>
            <SocialLinks showIcons className="flex-wrap gap-x-6 gap-y-2 text-[#d2c9b9]" />
          </Reveal>
        </div>
        <div className={`${mono} mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-[#59544b] pt-6 text-[#d2c9b9] md:mt-12`}>
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <a href="#top" className="group inline-flex min-h-11 items-center gap-2 transition-colors duration-200 hover:text-footer-text focus-visible:text-footer-text">
            Back to top
            <span aria-hidden="true" className="inline-block transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
