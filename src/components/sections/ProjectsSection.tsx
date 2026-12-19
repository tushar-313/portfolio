import ProjectCard from '@/components/sections/ProjectCard'
import { projects } from '@/data/portfolio'
import { mono } from '@/lib/styles'

export default function ProjectsSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="grid gap-10 border-t border-rule py-14 md:gap-12 md:py-20 lg:py-24">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <div className="grid gap-1">
          <h2 id="work-title" className="font-inter-bold text-[clamp(39px,5vw,51px)] leading-[1.1765] font-bold tracking-[-2.8px]">
            Selected work
          </h2>
        </div>
        <p className={`${mono} text-muted`}>SOFTWARE PROJECTS</p>
      </div>
      <div className="grid items-start gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
