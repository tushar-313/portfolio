import PendingLink from '@/components/ui/PendingLink'
import { mono } from '@/lib/styles'
import type { Project } from '@/types/portfolio'

interface ProjectCardProps {
  project: Project
  index: number
}

const projectLinkClass =
  'group/link inline-flex min-h-11 items-center gap-1 font-inter-medium text-sm leading-5 font-medium text-ink underline decoration-rule underline-offset-4 transition-colors duration-200 ease-out hover:text-accent hover:decoration-accent focus-visible:text-accent focus-visible:decoration-accent md:min-h-0'

const linkArrow = (
  <span
    aria-hidden="true"
    className="inline-block no-underline transition-transform duration-200 ease-out group-hover/link:translate-x-[3px] group-focus-visible/link:translate-x-[3px]"
  >
    →
  </span>
)

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const hasLinks = Boolean(project.github || project.demo)

  return (
    <li className="group border-b border-rule py-6 transition-colors duration-[220ms] ease-out first:pt-0 last:border-b-0 last:pb-0 hover:border-accent/55 focus-within:border-accent/55 md:py-7">
      <article className="grid gap-3.5 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:items-start md:gap-7 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-10">
        <div className="flex min-w-0 items-start gap-4">
          <span className={`${mono} shrink-0 pt-[4px] tracking-[1.05px] text-accent`} aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="grid min-w-0 gap-1.5">
            <h3 className="font-inter-semi text-[21px] leading-[27px] font-semibold tracking-[-0.4px] text-ink transition-[color,transform] duration-[220ms] ease-out group-hover:translate-x-[3px] group-hover:text-accent group-focus-within:translate-x-[3px] group-focus-within:text-accent">
              {project.name}
            </h3>
            <p className={`${mono} text-muted`}>{project.category}</p>
            {hasLinks && (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1">
                {project.github && (
                  <PendingLink href={project.github} label={`${project.name} GitHub`} className={projectLinkClass}>
                    GitHub {linkArrow}
                  </PendingLink>
                )}
                {project.demo && (
                  <PendingLink href={project.demo} label={`${project.name} live demo`} className={projectLinkClass}>
                    Live Demo {linkArrow}
                  </PendingLink>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="grid min-w-0 gap-3 pl-[34px] md:pl-0">
          <p className="max-w-[62ch] text-[15px] leading-[24px] text-muted">{project.description}</p>
          <p className="font-plex text-xs leading-5 tracking-[0.4px] text-accent [overflow-wrap:anywhere]">
            {project.tags}
          </p>
        </div>
      </article>
    </li>
  )
}
