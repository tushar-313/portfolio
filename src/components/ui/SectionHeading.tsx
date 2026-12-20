import type { ReactNode } from 'react'
import { mono } from '@/lib/styles'

interface SectionHeadingProps {
  label: string
  title: string
  id: string
  children?: ReactNode
}

export default function SectionHeading({ label, title, id, children }: SectionHeadingProps) {
  return (
    <div className="grid justify-items-start gap-3">
      <p className={`${mono} heading-label text-accent`}>{label}</p>
      <h2 id={id} className="heading-title font-inter-bold text-[43px] leading-[52px] font-bold tracking-[-2px]">
        {title}
      </h2>
      {children}
    </div>
  )
}
