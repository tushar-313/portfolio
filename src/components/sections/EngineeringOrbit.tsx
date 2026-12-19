import TechOrbitIcon, { type OrbitTech } from '@/components/sections/TechOrbitIcon'
import { assets } from '@/data/assets'

interface OrbitNode {
  id: OrbitTech
  label: string
  fullName: string
  left: string
  top: string
  floatDelay: string
  float?: boolean
}

const orbitNodes: readonly OrbitNode[] = [
  { id: 'react', label: 'React', fullName: 'React', left: '50%', top: '13.9%', floatDelay: '0s', float: true },
  { id: 'typescript', label: 'TypeScript', fullName: 'TypeScript', left: '78.2%', top: '27.5%', floatDelay: '-1.4s', float: true },
  { id: 'postgresql', label: 'PostgreSQL', fullName: 'PostgreSQL', left: '85.2%', top: '58%', floatDelay: '-2.6s' },
  { id: 'docker', label: 'Docker', fullName: 'Docker', left: '65.7%', top: '82.5%', floatDelay: '-0.8s', float: true },
  { id: 'git', label: 'Git', fullName: 'Git', left: '34.3%', top: '82.5%', floatDelay: '-3.1s' },
  { id: 'python', label: 'Python', fullName: 'Python', left: '14.8%', top: '58%', floatDelay: '-2.0s', float: true },
  { id: 'nodejs', label: 'Node.js', fullName: 'Node.js', left: '21.8%', top: '27.5%', floatDelay: '-4.0s' },
]

export default function EngineeringOrbit() {
  return (
    <figure className="mx-auto flex w-full max-w-[410px] flex-col items-center lg:max-w-[440px] lg:items-end">
      <div className="relative aspect-square w-full" aria-label="Engineering Orbit showcasing core technologies">
        {/* Decorative orbital backdrop, rings, dots, and curved arcs */}
        <svg
          viewBox="0 0 460 460"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        >
          {/* Soft abstract organic backdrop shape */}
          <path
            d="M326 62c52-24 102 12 96 76-5 54-26 98-40 156-16 68-46 112-116 116-74 4-142-22-186-66-46-46-54-112-22-160 30-46 98-48 158-68 38-12 68-34 110-54Z"
            className="fill-accent/[0.065]"
          />

          {/* Outer counter-rotating dashed orbital ring */}
          <g className="orbit-spin-reverse">
            <circle
              cx="230"
              cy="230"
              r="166"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 6"
              className="text-accent/35"
            />
          </g>

          {/* Inner slowly rotating dashed ring with terracotta dots */}
          <g className="orbit-spin-slow">
            <circle
              cx="230"
              cy="230"
              r="102"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="3 5"
              className="text-accent/45"
            />
            <circle cx="158" cy="158" r="4.2" className="fill-accent" />
            <circle cx="332" cy="230" r="3" className="fill-accent" />
            <circle cx="272" cy="323" r="4" className="fill-accent" />
          </g>

          {/* Subtle outer curved accent arcs */}
          <path
            d="M114 58A206 206 0 0 1 198 26"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            className="text-accent/70"
          />
          <circle cx="198" cy="26" r="4" className="fill-accent" />

          <path
            d="M118 402A206 206 0 0 1 46 318"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            className="text-accent/70"
          />
          <circle cx="46" cy="318" r="4" className="fill-accent" />

          <path
            d="M342 402A206 206 0 0 0 416 312"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            className="text-accent/65"
          />
          <path
            d="M410 315l6.5-5 1.5 8"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-accent/65"
          />

          {/* Soft circular tint behind central monogram */}
          <circle cx="230" cy="230" r="56" className="fill-accent/[0.09]" />
          <circle cx="230" cy="230" r="56" stroke="currentColor" strokeWidth="1" className="text-accent/10" />
        </svg>

        {/* Central portfolio monogram */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center sm:size-20">
          <img
            src={assets.monogram.src}
            alt=""
            width={56}
            height={56}
            className="size-12 select-none sm:size-14"
          />
        </div>

        {/* Floating technology tiles around the orbital path */}
        <ul className="absolute inset-0 m-0 list-none p-0" aria-label="Core stack technologies">
          {orbitNodes.map((node) => (
            <li
              key={node.id}
              className={`absolute ${node.float ? 'orbit-tile-float' : '-translate-x-1/2 -translate-y-1/2'}`}
              style={{
                left: node.left,
                top: node.top,
                animationDelay: node.float ? node.floatDelay : undefined,
              }}
            >
              <div
                title={node.fullName}
                className="flex min-w-[60px] flex-col items-center justify-center gap-1 rounded-2xl border border-rule/80 bg-paper px-2.5 py-2 text-accent shadow-[0_6px_18px_-10px_rgba(33,31,28,0.16)] transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/45 hover:shadow-[0_10px_24px_-10px_rgba(177,61,44,0.24)] sm:min-w-[78px] sm:gap-1.5 sm:px-3 sm:py-2.5"
              >
                <TechOrbitIcon name={node.id} className="size-5 sm:size-6" />
                <span className="font-inter-medium text-[9.5px] leading-tight font-medium whitespace-nowrap text-ink sm:text-[11px]">
                  {node.label}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Editorial caption */}
      <figcaption className="mt-2 max-w-[260px] border-l-2 border-accent pl-3.5 text-left font-lora text-[16px] leading-6 text-accent/90 italic sm:mt-3 lg:mr-6">
        A focused stack for building scalable and reliable systems.
      </figcaption>
    </figure>
  )
}
