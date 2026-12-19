import type { ReactNode } from 'react'


interface SectionHeadingProps {
  title: string
  id: string
  children?: ReactNode
}

export default function SectionHeading({ title, id, children }: SectionHeadingProps) {
  return (
    <div className="grid justify-items-start gap-[5px]">
      <h2 id={id} className="font-inter-bold text-[43px] leading-[52px] font-bold tracking-[-2px]">
        {title}
      </h2>
      {children}
    </div>
  )
}
