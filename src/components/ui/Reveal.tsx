import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li'
}

/**
 * One-shot scroll-triggered reveal wrapper using IntersectionObserver.
 * Falls back to immediately visible when IntersectionObserver is unavailable
 * or when the user prefers reduced motion.
 */
export default function Reveal({ children, className = '', delay = 0, as = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    if (typeof IntersectionObserver === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (visible) return
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -32px 0px',
      },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  const style: CSSProperties | undefined = delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined
  const setRef = (node: HTMLElement | null) => {
    ref.current = node
  }

  if (as === 'li') {
    return (
      <li ref={setRef} data-visible={visible ? 'true' : 'false'} style={style} className={`reveal ${className}`}>
        {children}
      </li>
    )
  }

  return (
    <div ref={setRef} data-visible={visible ? 'true' : 'false'} style={style} className={`reveal ${className}`}>
      {children}
    </div>
  )
}
