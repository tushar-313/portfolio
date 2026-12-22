import PendingLink from '@/components/ui/PendingLink'
import type { Project } from '@/types/portfolio'

const linkClass =
  'editorial-link group inline-flex min-h-11 items-center gap-2 font-manrope text-sm font-semibold text-ink transition-colors duration-200 hover:text-accent focus-visible:text-accent'

export default function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { href: project.github, label: 'GitHub' },
    { href: project.release, label: 'Download Latest Release' },
    { href: project.demo, label: project.demoLabel ?? 'Visit site' },
    { href: project.credits, label: 'Developer credits' },
  ].filter((link) => link.href)

  if (!links.length) return null

  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1">
      {links.map((link) => (
        <PendingLink key={link.label} href={link.href!} label={`${project.name}: ${link.label} (opens in a new tab)`} className={linkClass}>
          {link.label}{' '}
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-focus-visible:translate-x-[3px] group-focus-visible:-translate-y-[3px]"
          >
            ↗
          </span>
        </PendingLink>
      ))}
    </div>
  )
}
