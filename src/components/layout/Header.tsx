import { useEffect, useRef, useState } from 'react'
import Art from '@/components/ui/Art'
import { profile } from '@/data/portfolio'
import { frame } from '@/lib/styles'

const navItemClass =
  'nav-link inline-flex min-h-11 items-center font-inter-medium font-medium text-ink transition-colors duration-200 hover:text-accent focus-visible:text-accent data-[active=true]:text-accent'

const moreItems = [
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'education', label: 'Education', href: '#education' },
] as const

const trackedSectionIds = ['work', 'experience', 'skills', 'achievements', 'education', 'contact'] as const
const moreSectionIds = new Set<string>(moreItems.map((item) => item.id))

export default function Header() {
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('')
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id)
          } else {
            visible.delete(entry.target.id)
          }
        }
        const current = trackedSectionIds.find((id) => visible.has(id)) ?? ''
        setActiveId((prev) => (current ? current : prev && visible.size === 0 ? '' : prev))
      },
      {
        rootMargin: '-76px 0px -55% 0px',
        threshold: 0,
      },
    )

    for (const id of trackedSectionIds) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const isMoreActive = moreSectionIds.has(activeId)

  return (
    <header className="sticky top-0 z-40 w-full bg-paper">
      <div className={frame}>
        <div className="flex flex-wrap items-center justify-between gap-x-4 border-b border-rule py-2.5 sm:py-3">
        <a href="#top" className="flex min-h-11 items-center gap-2.5 font-inter-bold text-[17px] leading-[21px] font-bold tracking-[-0.45px]">
          <Art name="monogram" />
          {profile.name}
        </a>
        <nav aria-label="Main navigation" className="flex items-center gap-3.5 text-sm leading-[18px] sm:gap-[33px]">
          <a href="#work" data-active={activeId === 'work'} aria-current={activeId === 'work' ? 'location' : undefined} className={navItemClass}>
            Work
          </a>
          <a href="#experience" data-active={activeId === 'experience'} aria-current={activeId === 'experience' ? 'location' : undefined} className={navItemClass}>
            Experience
          </a>
          <a href="#contact" data-active={activeId === 'contact'} aria-current={activeId === 'contact' ? 'location' : undefined} className={navItemClass}>
            Contact
          </a>
          <div ref={menuRef} className="relative">
            <button
              ref={triggerRef}
              type="button"
              aria-expanded={open}
              aria-controls="more-nav-menu"
              data-active={isMoreActive}
              onClick={() => setOpen((prev) => !prev)}
              className={`${navItemClass} cursor-pointer gap-1.5`}
            >
              More
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                aria-hidden="true"
                focusable="false"
                className={`shrink-0 transition-transform duration-200 ease-out ${open ? 'rotate-180' : ''}`}
              >
                <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {open && (
              <ul
                id="more-nav-menu"
                aria-label="More sections"
                className="absolute top-full right-0 z-30 mt-1 min-w-[160px] rounded-md border border-rule bg-paper py-1.5 shadow-[0_8px_24px_-12px_rgba(33,31,28,0.16)]"
              >
                {moreItems.map(({ id, label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      aria-current={activeId === id ? 'location' : undefined}
                      onClick={() => setOpen(false)}
                      className={`block px-4 py-2 font-inter-medium text-sm leading-5 font-medium transition-colors duration-150 hover:text-accent focus-visible:text-accent ${activeId === id ? 'text-accent' : 'text-ink'}`}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </nav>
      </div>
      </div>
    </header>
  )
}
