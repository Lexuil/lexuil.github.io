import type { Locales } from '@/types/locales'

export interface SkillCategory {
  icon: string
  skills: string[]
  locales: Record<Locales, { name: string }>
}
