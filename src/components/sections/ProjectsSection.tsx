import FeaturedProject from '@/components/sections/FeaturedProject'
import ProjectCard from '@/components/sections/ProjectCard'
import Reveal from '@/components/ui/Reveal'
import { projects } from '@/data/portfolio'
import { mono } from '@/lib/styles'

const independentProjects = projects.filter((project) => project.collection === 'independent')
const collaborativeProjects = projects.filter((project) => project.collection === 'collaborative')

export default function ProjectsSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="grid gap-10 border-t border-rule py-12 md:gap-12 md:py-16 lg:py-20">
      <Reveal className="grid gap-3">
        <p className={`${mono} heading-label text-accent`}>SELECTED WORK</p>
        <h2 id="work-title" className="heading-title font-manrope text-[clamp(38px,4.8vw,50px)] leading-[1.15] font-bold tracking-[-0.04em]">
          Things I’ve built.
        </h2>
      </Reveal>
      <section aria-labelledby="independent-title">
        <div className="mb-6 grid gap-2">
          <h3 id="independent-title" className="font-manrope text-xl leading-7 font-semibold tracking-[-0.02em]">Independently Built</h3>
          <p className="font-newsreader text-lg leading-7 text-muted">From personal tools to software used at live events.</p>
        </div>
        <ol className="m-0 list-none p-0">
          {independentProjects.map((project, index) => (
            <FeaturedProject key={project.name} project={project} index={index} />
          ))}
        </ol>
      </section>
      <section aria-labelledby="collaborative-title" className="grid gap-7">
        <div className="grid gap-2">
          <h3 id="collaborative-title" className="font-manrope text-xl leading-7 font-semibold tracking-[-0.02em]">Collaborative &amp; Hackathon Work</h3>
          <p className="font-newsreader text-lg leading-7 text-muted">Shared projects, with my contribution in context.</p>
        </div>
        <ul className="m-0 grid list-none gap-x-8 gap-y-4 p-0 md:grid-cols-2 lg:auto-rows-fr lg:grid-cols-3">
          {collaborativeProjects.map((project) => <ProjectCard key={project.name} project={project} />)}
        </ul>
      </section>
    </section>
  )
}
