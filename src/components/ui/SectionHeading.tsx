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
      <h2 id={id} className="heading-title font-manrope text-[40px] leading-[1.15] font-bold tracking-[-0.035em] sm:text-[43px]">
        {title}
      </h2>
      {children}
    </div>
  )
}
