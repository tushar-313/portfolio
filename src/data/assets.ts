import type { AssetName, AssetSpec } from '@/types/portfolio'

export const assets: Record<AssetName, AssetSpec> = {
  monogram: {
    src: '/icons/monogram.svg',
    width: 21,
    height: 21,
    fallback: '✳',
  },
  contactArrow: {
    src: '/icons/contact-arrow.svg',
    width: 14,
    height: 14,
    fallback: '↗',
  },
  resumeArrow: {
    src: '/icons/resume-arrow.svg',
    width: 14,
    height: 14,
    fallback: '↗',
  },
  emailArrow: {
    src: '/icons/email-arrow.svg',
    width: 14,
    height: 14,
    fallback: '↗',
  },
  dot: {
    src: '/icons/dot.svg',
    width: 7,
    height: 7,
    fallback: '·',
  },
  portrait: {
    src: '/images/portrait.svg',
    width: 171.25,
    height: 179.25,
    fallback: 'Portrait unavailable',
  },
  window: {
    src: '/icons/window.svg',
    width: 23,
    height: 5,
    fallback: '⋯',
  },
  terminal: {
    src: '/icons/terminal.svg',
    width: 25,
    height: 19,
    fallback: '>_',
  },
}
