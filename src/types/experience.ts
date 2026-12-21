import type { Locales } from '@/types/locales'

/** A company on the experience timeline. Project details live on the project pages. */
export interface Experience {
  id: string
  company: string
  companyUrl?: string
  /** Year it started */
  start: number
  /** Year it ended; leave it out while it's ongoing */
  end?: number
  /** Project slugs done there, linked from the timeline */
  projects: string[]
  /** Main stack, a few items */
  technologies: string[]
  locales: Record<
    Locales,
    {
      role: string
      /** e.g. 'via CEINTECCI' or 'Part-time' */
      note?: string
      summary: string
      highlights: string[]
    }
  >
}

export interface Education {
  institution: string
  url?: string
  year: number
  locales: Record<Locales, { degree: string }>
}
