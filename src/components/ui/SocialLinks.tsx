import PendingLink from '@/components/ui/PendingLink'
import SocialIcon from '@/components/ui/SocialIcon'
import { profile } from '@/data/portfolio'
import { inlineLink } from '@/lib/styles'

interface SocialLinksProps {
  className?: string
  showIcons?: boolean
}

export default function SocialLinks({ className = '', showIcons = false }: SocialLinksProps) {
  return (
    <div className={`flex items-center ${className}`}>
      <PendingLink href={profile.github} label="GitHub" className={`${inlineLink} gap-2`}>
        {showIcons && <SocialIcon name="github" />}
        GitHub
      </PendingLink>
      <PendingLink href={profile.linkedin} label="LinkedIn" className={`${inlineLink} gap-2`}>
        {showIcons && <SocialIcon name="linkedin" />}
        LinkedIn
      </PendingLink>
    </div>
  )
}
