import ProjectLinks from '@/components/sections/ProjectLinks'
import { mono } from '@/lib/styles'
import type { Project } from '@/types/portfolio'

function EngineeringHighlights({ project }: { project: Project }) {
  return (
    <ul className="grid list-none gap-5 p-0">
      {project.highlights?.map((highlight) => (
        <li key={highlight.title} className="border-l border-accent/40 pl-4">
          <h5 className="font-manrope text-sm leading-6 font-semibold text-ink">{highlight.title}</h5>
          <p className="mt-1 font-manrope text-sm leading-6 text-muted">{highlight.description}</p>
        </li>
      ))}
    </ul>
  )
}

export default function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const reverse = Boolean(project.image) && index % 2 === 1

  return (
    <li className="border-t border-rule py-10 md:py-14 lg:py-16">
      <article aria-labelledby={`project-${index}`} className="grid min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className={`grid min-w-0 gap-5 ${reverse ? 'lg:col-start-2 lg:row-start-1' : ''}`}>
          <p className={`${mono} text-accent`}><span aria-hidden="true">{String(index + 1).padStart(2, '0')} / </span>{project.category}</p>
          <div>
            <h4 id={`project-${index}`} className="font-manrope text-[clamp(28px,3.3vw,38px)] leading-[1.15] font-semibold tracking-[-0.035em] text-ink">{project.name}</h4>
            <p className="mt-3 font-manrope text-xs leading-5 font-medium text-accent">{project.context}</p>
          </div>
          <p className="max-w-[58ch] font-newsreader text-lg leading-[1.65] text-muted">{project.description}</p>
          {project.note && <p className="border-l-2 border-accent pl-4 font-manrope text-sm leading-6 text-ink">{project.note}</p>}
          {project.image && <EngineeringHighlights project={project} />}
          <p className="font-plex text-[11px] leading-6 text-muted [overflow-wrap:anywhere]" aria-label={`Technology stack: ${project.tags}`}>{project.tags}</p>
          <ProjectLinks project={project} />
        </div>
        {project.image ? (
          <figure className={`min-w-0 ${reverse ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
            <a href={project.image.src} target="_blank" rel="noopener noreferrer" aria-label={`View full screenshot of ${project.name} (opens in a new tab)`} className="block border border-rule p-2 transition-colors hover:border-accent focus-visible:border-accent sm:p-3">
              <img src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} loading="lazy" decoding="async" className="h-auto w-full" />
            </a>
            <figcaption className="mt-3 flex flex-wrap justify-between gap-2 font-plex text-[10px] leading-5 text-muted">
              <span>{project.image.caption}</span><span>Open image ↗</span>
            </figcaption>
          </figure>
        ) : (
          <div className="grid gap-6 border-t border-rule pt-6 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
            <p className={`${mono} text-muted`}>ENGINEERING NOTES</p>
            <EngineeringHighlights project={project} />
          </div>
        )}
      </article>
    </li>
  )
}
