import ProjectLinks from '@/components/sections/ProjectLinks'
import { mono } from '@/lib/styles'
import type { Project } from '@/types/portfolio'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="min-w-0 border-t border-rule py-6 transition-colors hover:border-accent focus-within:border-accent">
      <article className="flex h-full flex-col items-start gap-4">
        <p className={`${mono} text-[10px] leading-5 text-accent`}>{project.category}</p>
        <h4 className="font-manrope text-[21px] leading-7 font-semibold tracking-[-0.025em] text-ink">{project.name}</h4>
        <p className="font-newsreader text-[17px] leading-[1.65] text-muted">{project.description}</p>
        <p className="font-manrope text-xs leading-5 text-ink">{project.contribution}</p>
        <div className="mt-auto grid gap-2 pt-2">
          <p className="font-plex text-[11px] leading-6 text-muted [overflow-wrap:anywhere]" aria-label={`Technology stack: ${project.tags}`}>{project.tags}</p>
          <ProjectLinks project={project} />
        </div>
      </article>
    </li>
  )
}
