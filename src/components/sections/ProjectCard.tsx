import ProjectLinks from '@/components/sections/ProjectLinks'
import Reveal from '@/components/ui/Reveal'
import { mono } from '@/lib/styles'
import type { Project } from '@/types/portfolio'

export default function ProjectCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  return (
    <Reveal as="li" delay={delay} className="min-w-0">
      <article className="flex h-full flex-col items-start gap-4 rounded-[9px] border border-rule p-5 transition-colors duration-200 hover:border-accent focus-within:border-accent xl:p-6">
        <p className={`${mono} text-[10px] leading-5 text-accent md:min-h-10`}>{project.category}</p>
        <h4 className="font-manrope text-[21px] leading-7 font-semibold tracking-[-0.025em] text-ink md:min-h-14">{project.name}</h4>
        <p className="font-newsreader text-[17px] leading-[1.65] text-muted">{project.description}</p>
        {project.engineeringHighlight && (
          <div className="grid gap-1.5 border-t border-rule/80 pt-3">
            <p className="font-plex text-[10px] leading-4 tracking-[1px] text-accent/80 uppercase">Engineering Note</p>
            <p className="font-manrope text-[13.5px] leading-[1.6] text-ink/80">{project.engineeringHighlight}</p>
          </div>
        )}
        <div className="mt-auto grid gap-2 pt-2">
          <p className="font-plex text-[11px] leading-6 text-muted [overflow-wrap:anywhere]" aria-label={`Technology stack: ${project.tags}`}>{project.tags}</p>
          <ProjectLinks project={project} />
        </div>
      </article>
    </Reveal>
  )
}
