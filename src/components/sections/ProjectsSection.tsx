import ProjectCard from '@/components/sections/ProjectCard'
import Reveal from '@/components/ui/Reveal'
import { projects } from '@/data/portfolio'
import { mono } from '@/lib/styles'

export default function ProjectsSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="grid gap-8 border-t border-rule py-12 md:gap-10 md:py-16 lg:py-20">
      <Reveal className="grid gap-3">
        <p className={`${mono} heading-label text-accent`}>SELECTED WORK</p>
        <h2 id="work-title" className="heading-title font-inter-bold text-[clamp(39px,5vw,51px)] leading-[1.1765] font-bold tracking-[-2.8px]">
          Things I’ve built.
        </h2>
      </Reveal>
      <Reveal delay={80}>
        <ol className="m-0 list-none p-0">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </ol>
      </Reveal>
    </section>
  )
}
