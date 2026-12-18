import { useState } from 'react'

import { assets } from '@/data/assets'
import type { AssetName } from '@/types/portfolio'

interface ArtProps {
  name: AssetName
}

export default function Art({ name }: ArtProps) {
  const [failed, setFailed] = useState(false)
  const { src, width, height, fallback } = assets[name]

  return failed ? (
    <span aria-hidden="true" className="inline-grid shrink-0 place-items-center text-sm leading-none" style={{ width, height }}>
      {fallback}
    </span>
  ) : (
    <img alt="" src={src} width={width} height={height} className="block max-w-none shrink-0" onError={() => setFailed(true)} />
  )
}
