import PendingLink from '@/components/ui/PendingLink'
import type { Project } from '@/types/portfolio'

const linkClass =
  'inline-flex min-h-11 items-center gap-2 font-manrope text-sm font-semibold text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:text-accent'

export default function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { href: project.github, label: 'GitHub' },
    { href: project.demo, label: 'Visit site' },
    { href: project.credits, label: 'Developer credits' },
  ].filter((link) => link.href)

  if (!links.length) return null

  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1">
      {links.map((link) => (
        <PendingLink key={link.label} href={link.href!} label={`${project.name}: ${link.label} (opens in a new tab)`} className={linkClass}>
          {link.label} <span aria-hidden="true">↗</span>
        </PendingLink>
      ))}
    </div>
  )
}
