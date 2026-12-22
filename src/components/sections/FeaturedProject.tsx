import ProjectLinks from '@/components/sections/ProjectLinks'
import { mono } from '@/lib/styles'
import type { Project } from '@/types/portfolio'

function EngineeringHighlights({ project }: { project: Project }) {
  return (
    <ul className="grid list-none gap-3 p-0">
      {project.highlights?.map((highlight) => (
        <li key={highlight.title} className="border-l border-accent/40 pl-3 font-manrope text-sm leading-[1.6]">
          <h5 className="inline font-semibold text-ink">{highlight.title}.</h5>{' '}
          <p className="inline text-muted">{highlight.description}</p>
        </li>
      ))}
    </ul>
  )
}

export default function FeaturedProject({ project, index }: { project: Project; index: number }) {
  return (
    <li className="rounded-[9px] border border-rule p-5 transition-colors duration-200 hover:border-accent/60 focus-within:border-accent/60 md:p-6 lg:px-7 lg:py-11">
      <article aria-labelledby={`project-${index}`} className="grid min-w-0 items-center gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-x-8 lg:gap-y-4">
        <div className="grid min-w-0 gap-3.5 lg:gap-4">
          <p className={`${mono} text-accent`}><span aria-hidden="true">{String(index + 1).padStart(2, '0')} / </span>{project.category}</p>
          <div>
            <h4 id={`project-${index}`} className="font-manrope text-[clamp(26px,2.8vw,32px)] leading-[1.15] font-semibold tracking-[-0.035em] text-ink">{project.name}</h4>
            <p className="mt-2 font-manrope text-xs leading-5 font-medium text-accent">{project.context}</p>
          </div>
          <p className="max-w-[64ch] font-newsreader text-[17px] leading-[1.6] text-muted">{project.description}</p>
          {project.note && <p className="border-l-2 border-accent pl-3 font-manrope text-sm leading-[1.6] text-ink">{project.note}</p>}
          {project.image && <EngineeringHighlights project={project} />}
        </div>
        {project.image ? (
          <figure className="mx-auto w-full min-w-0 max-w-[440px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[400px]">
            <a href={project.image.src} target="_blank" rel="noopener noreferrer" aria-label={`View full screenshot of ${project.name} (opens in a new tab)`} className="group block border border-rule p-2 transition-colors hover:border-accent focus-visible:border-accent">
              <span className="block overflow-hidden">
                <img src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} loading="lazy" decoding="async" className="project-image-zoom h-auto w-full" />
              </span>
            </a>
            <figcaption className="mt-2 flex flex-wrap justify-between gap-x-2 font-plex text-[10px] leading-5 text-muted">
              <span>{project.image.caption}</span><span>Open image ↗</span>
            </figcaption>
          </figure>
        ) : (
          <div className="grid gap-4 border-t border-rule pt-5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
            <p className={`${mono} text-muted`}>ENGINEERING NOTES</p>
            <EngineeringHighlights project={project} />
          </div>
        )}
        <div className="grid min-w-0 gap-1 border-t border-rule pt-3 lg:col-start-1 lg:row-start-2">
          <p className="font-plex text-[11px] leading-5 text-muted [overflow-wrap:anywhere]" aria-label={`Technology stack: ${project.tags}`}>{project.tags}</p>
          <ProjectLinks project={project} />
        </div>
      </article>
    </li>
  )
}
