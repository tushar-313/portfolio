import ProjectLinks from '@/components/sections/ProjectLinks'
import Reveal from '@/components/ui/Reveal'
import type { Project } from '@/types/portfolio'

function formatStack(tags: string): string {
  return tags
    .split('/')
    .map((tag) => tag.trim())
    .filter(Boolean)
    .join(' · ')
}

export default function IndependentProjectCard({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, '0')
  const stack = formatStack(project.tags)
  const headingId = `independent-project-${index}`

  return (
    <Reveal as="li" delay={index * 60} className="min-w-0">
      <article
        aria-labelledby={headingId}
        className="flex h-full flex-col gap-4 rounded-[10px] border border-rule p-5 transition-colors duration-200 hover:border-accent/60 focus-within:border-accent/60 lg:p-6"
      >
        <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1.5 border-b border-rule pb-3">
          <p className="flex min-w-0 items-baseline gap-2.5 font-plex text-[10px] leading-4 tracking-[1.1px] text-muted uppercase">
            <span aria-hidden="true" className="text-[12px] font-medium tracking-[0.8px] text-accent">
              {number}
            </span>
            <span aria-hidden="true" className="h-2.5 w-px shrink-0 bg-rule" />
            <span className="[overflow-wrap:anywhere]">{project.category}</span>
          </p>
          {project.status && (
            <span className="inline-flex shrink-0 items-center gap-1.5 font-plex text-[10px] leading-4 tracking-[1.1px] text-accent uppercase">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {project.status}
            </span>
          )}
        </header>

        <div className="grid gap-2.5">
          <h4
            id={headingId}
            className="font-manrope text-[clamp(24px,2.2vw,28px)] leading-[1.15] font-semibold tracking-[-0.03em] text-ink"
          >
            {project.name}
          </h4>
          <p className="font-newsreader text-[16px] leading-[1.6] text-muted">{project.description}</p>
        </div>

        <footer className="mt-auto grid gap-1.5 border-t border-rule pt-3">
          <p
            className="font-plex text-[11px] leading-[1.7] text-muted [overflow-wrap:anywhere]"
            aria-label={`Technology stack: ${stack}`}
          >
            {stack}
          </p>
          <ProjectLinks project={project} />
        </footer>
      </article>
    </Reveal>
  )
}
