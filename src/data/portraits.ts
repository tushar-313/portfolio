import type { PortraitOption } from '@/components/ui/PortraitSwitcher'

// Paths follow the supplied filenames; labels describe the actual images.
export const portraits = [
  {
    src: '/images/portrait-photo.png',
    alt: 'Illustrated portrait of Tushar in a blue shirt',
    label: 'Illustration',
    position: '50% 0%',
    zoom: 2.05,
    offsetX: 10,
  },
  {
    src: '/images/portrait-illustraed.png',
    alt: 'Realistic illustrated portrait of Tushar in a blue shirt',
    label: 'Portrait',
    position: '50% -5%',
    zoom: 2.15,
    offsetX: 12,
  },
] as const satisfies readonly [PortraitOption, PortraitOption]
