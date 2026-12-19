import type { ReactNode } from 'react'

interface PendingLinkProps {
  href: string
  label: string
  children?: ReactNode
  className: string
}

export default function PendingLink({ href, label, children, className }: PendingLinkProps) {
  return href ? (
    <a
  href={href}
  target="_blank"
  rel="noopener noreferrer"
  className={className}
  aria-label={label}
>
      {children ?? label}
    </a>
  ) : (
    <span role="link" aria-disabled="true" aria-label={`${label} (link not configured)`} title="Link not configured" className={className}>
      {children ?? label}
    </span>
  )
}
