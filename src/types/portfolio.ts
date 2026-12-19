export interface Profile {
  name: string
  tagline: string
  description: string
  about: string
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

export interface ExperienceItem {
  role: string
  organization: string
  dates: string
  contributions: readonly string[]
}

export type DetailRow = readonly [term: string, definition: string]

export interface DetailSectionData {
  title: string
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
