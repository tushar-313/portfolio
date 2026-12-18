import type { DetailSectionData, ExperienceItem, Profile, Project } from '@/types/portfolio'

export const profile: Profile = {
  name: '[Your Name]',
  // Add your real destinations here to enable the portfolio links.
  resume: '',
  github: '',
  linkedin: '',
  email: '',
}

export const projects: readonly Project[] = [
  {
    name: 'Startup Street',
    description: 'Real-time event economy and transaction platform.',
    tags: 'REAL-TIME SYSTEMS  /  TRANSACTIONS',
    address: 'startupstreet / transactions',
    category: 'EVENT ECONOMY',
    tab: 'Events',
    screen: 'Transactions',
    columns: ['Transaction', 'Event', 'Amount'],
    backing: 'bg-rule/60',
    github: '',
    demo: '',
  },
  {
    name: 'CommerceOS',
    description: 'SaaS storefront and order management platform.',
    tags: 'SAAS  /  STOREFRONT SYSTEMS',
    address: 'commerceos / orders',
    category: 'STORE MANAGEMENT',
    tab: 'Storefront',
    screen: 'Orders',
    columns: ['Order', 'Customer', 'Total'],
    backing: 'bg-accent/16',
    github: '',
    demo: '',
  },
]

export const experience: readonly ExperienceItem[] = [
  ['Open Source Lead', 'Elevate Club'],
  ['Web Development Lead', 'IOTICS Club'],
]

export const detailSections: readonly DetailSectionData[] = [
  {
    title: 'Technical skills',
    label: '03 / TECHNICAL SKILLS',
    rows: [
      ['Languages', '[Add languages]'],
      ['Backend', '[Add backend technologies]'],
      ['Frontend', '[Add frontend technologies]'],
      ['Databases', '[Add databases]'],
      ['Tools and Infrastructure', '[Add tools and infrastructure]'],
    ],
  },
  {
    title: 'Achievements',
    label: '04 / ACHIEVEMENTS',
    rows: [
      ['Open-source contributions', '[Add verified contributions]'],
      ['Competitions', '[Add verified results]'],
      ['Recognitions', '[Add verified recognitions]'],
    ],
  },
  {
    title: 'Education',
    label: '05 / EDUCATION',
    rows: [
      ['Degree', '[Add degree]'],
      ['University', '[Add university]'],
      ['Expected graduation', '[Add year]'],
    ],
  },
]
