import type { PortraitOption } from '@/components/ui/PortraitSwitcher'

// Paths follow the supplied filenames; labels describe the actual images.
export const portraits = [
  {
    src: '/images/portrait-photo-1024.webp',
    srcSet: '/images/portrait-photo-512.webp 512w, /images/portrait-photo-1024.webp 1024w',
    width: 1024,
    height: 1536,
    alt: 'Illustrated portrait of Tushar in a blue shirt',
    label: 'Illustration',
    position: '50% 0%',
    zoom: 2.05,
    offsetX: 10,
  },
  {
    src: '/images/portrait-illustraed-1024.webp',
    srcSet: '/images/portrait-illustraed-512.webp 512w, /images/portrait-illustraed-1024.webp 1024w',
    width: 1024,
    height: 1536,
    alt: 'Realistic illustrated portrait of Tushar in a blue shirt',
    label: 'Portrait',
    position: '50% -5%',
    zoom: 2.15,
    offsetX: 12,
  },
] as const satisfies readonly [PortraitOption, PortraitOption]
