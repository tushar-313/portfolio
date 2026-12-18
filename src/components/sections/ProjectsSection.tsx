import ProjectCard from '@/components/sections/ProjectCard'
import { projects } from '@/data/portfolio'
import { mono } from '@/lib/styles'

export default function ProjectsSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="grid gap-[27px] border-t border-rule pt-[27px] pb-12 lg:pb-[77px]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <div className="grid gap-1">
          <p className={`${mono} text-accent`}>01 / PORTFOLIO</p>
          <h2 id="work-title" className="font-inter-bold text-[clamp(39px,5vw,51px)] leading-[1.1765] font-bold tracking-[-2.8px]">
            Selected work
          </h2>
        </div>
        <p className={`${mono} text-muted`}>SOFTWARE PROJECTS</p>
      </div>
      <div className="grid items-start gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
