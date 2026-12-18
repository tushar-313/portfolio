import PendingLink from '@/components/ui/PendingLink'
import { profile } from '@/data/portfolio'
import { inlineLink } from '@/lib/styles'

interface SocialLinksProps {
  className?: string
}

export default function SocialLinks({ className = '' }: SocialLinksProps) {
  return (
    <div className={`flex items-center ${className}`}>
      <PendingLink href={profile.github} label="GitHub" className={inlineLink} />
      <PendingLink href={profile.linkedin} label="LinkedIn" className={inlineLink} />
    </div>
  )
}
