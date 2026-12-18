import Art from '@/components/ui/Art'
import PendingLink from '@/components/ui/PendingLink'
import SocialLinks from '@/components/ui/SocialLinks'
import { profile } from '@/data/portfolio'
import { mono } from '@/lib/styles'

export default function HeroSection() {
  return (
    <section aria-labelledby="intro-heading" className="flex flex-col items-start justify-between gap-10 pt-12 pb-12 md:flex-row md:items-center lg:pt-[75px] lg:pb-[68px]">
      <div className="grid min-w-0 justify-items-start gap-[23px]">
        <p className={`${mono} flex items-center gap-[9px] text-accent`}>
          <Art name="dot" /> SOFTWARE ENGINEER / BUILDER
        </p>
        <div>
          <h1 id="intro-heading" className="font-inter-bold text-[clamp(46px,7.35vw,94px)] leading-[0.9681] font-bold tracking-[-0.07234em]">
            {profile.name}
          </h1>
          <p className="max-w-[670px] font-lora text-[clamp(32px,4.4vw,52px)] leading-[1.1731] tracking-[-0.04135em] text-accent italic">
            Building reliable software and scalable backend systems.
          </p>
        </div>
        <p className="max-w-[510px] text-[18px] leading-7 text-muted">
          Software engineering student focused on backend development, full-stack engineering and developer tools.
        </p>
        <div className="flex flex-wrap items-center gap-x-5">
          <PendingLink
            href={profile.resume}
            label="View résumé"
            className="inline-flex min-h-[46px] items-center gap-2.5 rounded-sm bg-ink px-[18px] py-3.5 font-inter-semi text-sm leading-[18px] font-semibold text-white transition-colors duration-150 ease-[cubic-bezier(0,0,0.58,1)] hover:bg-accent focus-visible:bg-accent focus-visible:outline-accent"
          >
            View résumé <Art name="resumeArrow" />
          </PendingLink>
          <SocialLinks className="gap-5" />
        </div>
      </div>
      <figure className="grid shrink-0 justify-items-center gap-[9px] self-center lg:pr-[29px]">
        <div className="relative grid h-[224px] w-[212px] place-items-center border border-rule bg-paper">
          <div className="absolute inset-[7px] bg-rule/25" />
          <div className="relative">
            <Art name="portrait" />
          </div>
        </div>
        <figcaption className="font-lora text-[23px] leading-[26px] text-accent italic">portrait goes here</figcaption>
      </figure>
    </section>
  )
}
