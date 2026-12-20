import { useEffect, useRef, useState } from 'react'
import Art from '@/components/ui/Art'
import { profile } from '@/data/portfolio'
import { frame } from '@/lib/styles'

const navItemClass =
  'nav-link inline-flex min-h-11 items-center font-inter-medium font-medium text-ink transition-colors duration-200 hover:text-accent focus-visible:text-accent data-[active=true]:text-accent'

const primaryItems = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const

const moreItems = [
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'education', label: 'Education', href: '#education' },
] as const

const trackedSectionIds = ['work', 'experience', 'skills', 'achievements', 'education', 'contact'] as const
const moreSectionIds = new Set<string>(moreItems.map((item) => item.id))

export default function Header() {
  const [open, setOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('')
  const headerRef = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const mobileTriggerRef = useRef<HTMLButtonElement>(null)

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
    if (!open && !mobileOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (open && menuRef.current && !menuRef.current.contains(target)) {
        setOpen(false)
      }
      if (mobileOpen && headerRef.current && !headerRef.current.contains(target)) {
        setMobileOpen(false)
        setMobileMoreOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (open) {
          setOpen(false)
          triggerRef.current?.focus()
        }
        if (mobileOpen) {
          setMobileOpen(false)
          setMobileMoreOpen(false)
          mobileTriggerRef.current?.focus()
        }
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, mobileOpen])

  const closeMobileMenu = () => {
    setMobileOpen(false)
    setMobileMoreOpen(false)
  }

  const isMoreActive = moreSectionIds.has(activeId)

  return (
    <header ref={headerRef} className="sticky top-0 z-40 w-full bg-paper">
      <div className={frame}>
        <div className="flex items-center justify-between gap-4 border-b border-rule py-2.5 sm:py-3">
          <a href="#top" className="flex min-h-11 shrink-0 items-center gap-2.5 font-inter-bold text-[17px] leading-[21px] font-bold tracking-[-0.45px]">
            <Art name="monogram" />
            {profile.name}
          </a>

          {/* Desktop navigation (unchanged) */}
          <nav aria-label="Main navigation" className="hidden items-center gap-[33px] text-sm leading-[18px] md:flex">
            {primaryItems.map(({ id, label, href }) => (
              <a
                key={id}
                href={href}
                data-active={activeId === id}
                aria-current={activeId === id ? 'location' : undefined}
                className={navItemClass}
              >
                {label}
              </a>
            ))}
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

          {/* Mobile menu toggle */}
          <button
            ref={mobileTriggerRef}
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-sm text-ink transition-colors duration-200 hover:text-accent focus-visible:text-accent md:hidden"
          >
            {mobileOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
                <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
                <path d="M3 6H17M3 10H17M3 14H17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-b border-rule bg-paper md:hidden"
        >
          <div className={`${frame} grid py-2`}>
            {primaryItems.map(({ id, label, href }) => (
              <a
                key={id}
                href={href}
                aria-current={activeId === id ? 'location' : undefined}
                onClick={closeMobileMenu}
                className={`inline-flex min-h-11 items-center border-b border-rule/60 font-inter-medium text-base font-medium transition-colors duration-150 hover:text-accent focus-visible:text-accent ${activeId === id ? 'text-accent' : 'text-ink'}`}
              >
                {label}
              </a>
            ))}
            <div>
              <button
                type="button"
                aria-expanded={mobileMoreOpen}
                aria-controls="mobile-more-menu"
                onClick={() => setMobileMoreOpen((prev) => !prev)}
                className={`inline-flex min-h-11 w-full cursor-pointer items-center justify-between font-inter-medium text-base font-medium transition-colors duration-150 hover:text-accent focus-visible:text-accent ${isMoreActive ? 'text-accent' : 'text-ink'}`}
              >
                More
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 10 10"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                  className={`shrink-0 transition-transform duration-200 ease-out ${mobileMoreOpen ? 'rotate-180' : ''}`}
                >
                  <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {mobileMoreOpen && (
                <ul id="mobile-more-menu" aria-label="More sections" className="grid pb-2 pl-4">
                  {moreItems.map(({ id, label, href }) => (
                    <li key={href}>
                      <a
                        href={href}
                        aria-current={activeId === id ? 'location' : undefined}
                        onClick={closeMobileMenu}
                        className={`inline-flex min-h-11 w-full items-center font-inter-medium text-[15px] font-medium transition-colors duration-150 hover:text-accent focus-visible:text-accent ${activeId === id ? 'text-accent' : 'text-muted'}`}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
