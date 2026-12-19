export type OrbitTech = 'react' | 'nodejs' | 'typescript' | 'postgresql' | 'python' | 'git' | 'docker'

const iconSrcMap: Record<OrbitTech, string> = {
  react: '/icons/tech/react.svg',
  nodejs: '/icons/tech/nodedotjs.svg',
  typescript: '/icons/tech/typescript.svg',
  postgresql: '/icons/tech/postgresql.svg',
  python: '/icons/tech/python.svg',
  git: '/icons/tech/git.svg',
  docker: '/icons/tech/docker.svg',
}

interface TechOrbitIconProps {
  name: OrbitTech
  className?: string
}

/**
 * Renders unmodified official Simple Icons v15 SVGs from /public/icons/tech/
 * tinted cleanly to the portfolio terracotta accent via CSS mask-image.
 */
export default function TechOrbitIcon({ name, className = 'size-5 sm:size-6' }: TechOrbitIconProps) {
  const src = iconSrcMap[name]

  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        maskImage: `url(${src})`,
        WebkitMaskImage: `url(${src})`,
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
      }}
    />
  )
}
