import type { Locales } from '@/types/locales'

export interface Service {
  icon: string
  /** Slugs of the projects that show this kind of work */
  projects: string[]
  technologies: string[]
  locales: Record<Locales, { title: string; description: string }>
}
