import DashboardPreview from '@/components/sections/DashboardPreview'
import PendingLink from '@/components/ui/PendingLink'
import { inlineLink, mono } from '@/lib/styles'
import type { Project } from '@/types/portfolio'

interface ProjectCardProps {
  project: Project
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className="grid min-w-0 gap-[14px]">
      <DashboardPreview project={project} />
      <div className="flex items-center justify-between gap-3">
        <div className="grid min-w-0 gap-[3px]">
          <h3 className="font-inter-semi text-[25px] leading-[31px] font-semibold tracking-[-0.7px]">{project.name}</h3>
          <p className="text-sm leading-[18px] text-muted">{project.description}</p>
          <p className="font-plex text-xs leading-5 tracking-[0.4px] whitespace-pre-wrap text-accent [overflow-wrap:anywhere]">{project.tags}</p>
          <div className="flex flex-wrap gap-x-[15px] gap-y-2 pt-1">
            <PendingLink
              href={project.github}
              label={`${project.name} GitHub`}
              className={`${inlineLink} md:min-h-[18px] md:before:absolute md:before:inset-y-[-13px] md:before:inset-x-0`}
            >
              GitHub
            </PendingLink>
            <PendingLink
              href={project.demo}
              label={`${project.name} demo`}
              className={`${inlineLink} md:min-h-[18px] md:before:absolute md:before:inset-y-[-13px] md:before:inset-x-0`}
            >
              Demo
            </PendingLink>
          </div>
        </div>
        <span className={`${mono} shrink-0 text-accent`}>0{index + 1}</span>
      </div>
    </article>
  )
}
