import type { CSSProperties } from 'react'
import PortraitSwitcher from '@/components/ui/PortraitSwitcher'
import { portraits } from '@/data/portraits'
import Art from '@/components/ui/Art'
import PendingLink from '@/components/ui/PendingLink'
import SocialIcon from '@/components/ui/SocialIcon'
import { profile } from '@/data/portfolio'
import { mono } from '@/lib/styles'

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties

export default function HeroSection() {
  return (
    <section aria-labelledby="intro-heading" className="flex flex-col items-start justify-between gap-8 py-12 md:flex-row md:items-center md:gap-12 md:py-20 lg:py-28">
      <div className="grid min-w-0 justify-items-start gap-7">
        <p className={`${mono} hero-enter flex items-center gap-[9px] text-accent`} style={delay(0)}>
          <Art name="dot" /> SOFTWARE ENGINEER & BUILDER
        </p>
        <div className="hero-text-enter">
          <h1 id="intro-heading" className="font-inter-bold text-[clamp(46px,7.35vw,94px)] leading-[0.9681] font-bold tracking-[-0.07234em]">
            {profile.name}
          </h1>
          <p className="mt-3 max-w-[670px] font-lora text-[clamp(28px,3.6vw,44px)] leading-[1.2] tracking-[-0.03em] text-accent italic">
            {profile.tagline}
          </p>
        </div>
        <p className="hero-text-enter max-w-[510px] text-[18px] leading-7 text-muted">
          {profile.description}
        </p>
        <div className="hero-enter flex flex-wrap items-center gap-x-5 gap-y-3" style={delay(120)}>
          <PendingLink
            href={profile.resume}
            label="View résumé"
            className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-sm bg-ink px-[18px] py-3.5 font-inter-semi text-sm leading-[18px] font-semibold text-white transition-[background-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:bg-accent focus-visible:-translate-y-0.5 focus-visible:bg-accent focus-visible:outline-accent active:translate-y-0 active:scale-[0.985]"
          >
            View résumé
            <span className="inline-flex transition-transform duration-200 ease-out group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px]">
              <Art name="resumeArrow" />
            </span>
          </PendingLink>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View my LinkedIn profile"
            title="LinkedIn"
            className="inline-flex size-11 items-center justify-center rounded-sm text-muted transition-[color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:text-accent focus-visible:-translate-y-0.5 focus-visible:text-accent"
          >
            <SocialIcon name="linkedin" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label={`Email ${profile.email}`}
            title={profile.email}
            className="inline-flex size-11 items-center justify-center rounded-sm text-muted transition-[color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:text-accent focus-visible:-translate-y-0.5 focus-visible:text-accent"
          >
            <SocialIcon name="gmail" />
          </a>
        </div>
      </div>
      <div className="hero-portrait-enter w-[min(260px,100%)] shrink-0 self-center md:w-auto lg:mr-8" style={delay(100)}>
        <PortraitSwitcher portraits={portraits} />
      </div>
    </section>
  )
}
