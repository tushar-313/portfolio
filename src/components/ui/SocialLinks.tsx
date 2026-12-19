import PendingLink from '@/components/ui/PendingLink'
import SocialIcon from '@/components/ui/SocialIcon'
import { profile } from '@/data/portfolio'
import { inlineLink } from '@/lib/styles'

interface SocialLinksProps {
  className?: string
  showIcons?: boolean
}

export default function SocialLinks({ className = '', showIcons = false }: SocialLinksProps) {
  const linkClass = `${inlineLink} gap-2 transition-[color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:text-footer-text focus-visible:-translate-y-0.5 focus-visible:text-footer-text`

  return (
    <div className={`flex items-center ${className}`}>
      <PendingLink href={profile.github} label="GitHub" className={linkClass}>
        {showIcons && <SocialIcon name="github" />}
        GitHub
      </PendingLink>
      <PendingLink href={profile.linkedin} label="LinkedIn" className={linkClass}>
        {showIcons && <SocialIcon name="linkedin" />}
        LinkedIn
      </PendingLink>
    </div>
  )
}
