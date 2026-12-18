import Art from '@/components/ui/Art'
import PendingLink from '@/components/ui/PendingLink'
import SocialLinks from '@/components/ui/SocialLinks'
import { profile } from '@/data/portfolio'
import { frame, mono } from '@/lib/styles'

export default function Footer() {
  return (
    <footer id="contact" className="bg-footer text-footer-text">
      <div className={`${frame} grid gap-[31px] pt-[46px] pb-[25px]`}>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <div className="grid gap-1.5">
            <p className={`${mono} text-[#f5a28f]`}>07 / CONTACT</p>
            <h2 className="font-lora text-[clamp(38px,5.4vw,54px)] leading-[1.24] tracking-[-0.05em] italic">Let’s work together.</h2>
          </div>
          <div className="grid justify-items-start sm:justify-items-end">
            <PendingLink
              href={profile.email ? `mailto:${profile.email}` : ''}
              label="Professional email"
              className="inline-flex min-h-11 items-center gap-2.5 font-inter-semi text-sm leading-[18px] font-semibold hover:underline"
            >
              Professional email <Art name="emailArrow" />
            </PendingLink>
            <SocialLinks className={`gap-[18px] ${profile.email ? '' : 'sm:-mt-4'}`} />
          </div>
        </div>
        <div className={`${mono} flex flex-wrap justify-between gap-x-4 gap-y-2 border-t border-[#59544b] pt-[31px] text-[#d2c9b9]`}>
          <p className="whitespace-pre-wrap">{`${profile.name.toUpperCase()}  /  SOFTWARE ENGINEER`}</p>
          <p>© {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  )
}
