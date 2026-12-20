import { useState } from 'react'

export interface PortraitOption {
  src: string
  srcSet?: string
  width?: number
  height?: number
  alt: string
  label: string
  position?: string
  zoom?: number
  offsetX?: number
}

interface PortraitSwitcherProps {
  portraits: readonly [PortraitOption, PortraitOption]
  className?: string
}

function PortraitImage({ portrait, priority }: { portrait: PortraitOption; priority: boolean }) {
  const [failed, setFailed] = useState(false)

  if (failed || !portrait.src) {
    return (
      <span role="img" aria-label={`${portrait.label} unavailable`} className="grid h-full place-items-center px-16 text-center font-plex text-xs text-muted">
        Portrait unavailable
      </span>
    )
  }

  return (
    <img
      src={portrait.src}
      srcSet={portrait.srcSet}
      sizes={portrait.srcSet ? '(min-width: 1024px) 328px, (min-width: 768px) 250px, 280px' : undefined}
      width={portrait.width}
      height={portrait.height}
      alt={portrait.alt}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
      style={{
        objectPosition: portrait.position ?? '50% 0%',
        transform: `translateX(${portrait.offsetX ?? 0}%) scale(${portrait.zoom ?? 1})`,
        transformOrigin: '50% 0%',
      }}
      draggable={false}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  )
}

export default function PortraitSwitcher({ portraits, className = '' }: PortraitSwitcherProps) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [toggled, setToggled] = useState(false)
  const selected = hovered || focused || toggled ? 1 : 0

  return (
    <figure className={`w-[min(280px,100%)] shrink-0 md:w-[250px] lg:w-[328px] ${className}`}>
      <button
        type="button"
        aria-label="Show alternate portrait"
        aria-pressed={selected === 1}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') setHovered(true)
        }}
        onPointerLeave={() => setHovered(false)}
        onFocus={(event) => setFocused(event.currentTarget.matches(':focus-visible'))}
        onBlur={() => { setFocused(false); setToggled(false) }}
        onClick={() => {
          setFocused(false)
          setToggled((value) => !value)
        }}
        className="relative isolate block aspect-square w-full cursor-pointer rounded-[44px] focus-visible:outline-accent"
      >
        <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 size-[78%] -translate-x-1/2 -translate-y-1/2 rotate-[37deg] rounded-[48px] border border-rule" />
        <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100" fill="none" className="pointer-events-none absolute top-1/2 left-1/2 size-[72%] -translate-x-1/2 -translate-y-1/2 rotate-[37deg] text-accent/65">
          <path pathLength="100" d="M1 27V19A18 18 0 0 1 19 1H27 M73 1H81A18 18 0 0 1 99 19V27 M99 73V81A18 18 0 0 1 81 99H73 M27 99H19A18 18 0 0 1 1 81V73" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeLinecap="round" className="portrait-accent-draw" />
        </svg>
        <span className="absolute top-1/2 left-1/2 size-[66%] -translate-x-1/2 -translate-y-1/2 rotate-[37deg] overflow-hidden rounded-[36px] border border-rule bg-[#f8f7f2]">
          <span className="absolute top-1/2 left-1/2 size-[142%] -translate-x-1/2 -translate-y-1/2 -rotate-[37deg]">
            {portraits.map((portrait, index) => (
              <span
                key={`${index}-${portrait.src}`}
                aria-hidden={selected !== index}
                className={`pointer-events-none absolute inset-0 motion-safe:transition-[opacity,transform] motion-safe:duration-300 motion-safe:ease-out ${selected === index ? 'z-10 scale-100 opacity-100' : 'z-0 opacity-0 motion-safe:scale-[0.98]'}`}
              >
                <PortraitImage portrait={portrait} priority={index === 0} />
              </span>
            ))}
          </span>
        </span>
      </button>
    </figure>
  )
}
