export interface Profile {
  name: string
  tagline: string
  description: string
  resume: string
  github: string
  linkedin: string
  email: string
}

export interface Project {
  name: string
  description: string
  tags: string
  address: string
  category: string
  tab: string
  screen: string
  columns: readonly string[]
  backing: string
  github: string
  demo: string
}

export type ExperienceItem = readonly [role: string, organization: string]

export type DetailRow = readonly [term: string, definition: string]

export interface DetailSectionData {
  title: string
  label: string
  rows: readonly DetailRow[]
}

export type AssetName =
  | 'monogram'
  | 'contactArrow'
  | 'resumeArrow'
  | 'emailArrow'
  | 'dot'
  | 'portrait'
  | 'window'
  | 'terminal'

export interface AssetSpec {
  src: string
  width: number
  height: number
  fallback: string
}
