import type { ImageMetadata } from 'astro'
import type { Locales } from '@/types/locales'

export const projectCategories = ['open-source', 'personal', 'client', 'institutional'] as const
export type ProjectCategory = (typeof projectCategories)[number]

/**
 * - live: running in production / publicly available
 * - in-development: being actively built, not released yet
 * - offline: shipped in the past, no longer online
 */
export type ProjectStatus = 'live' | 'in-development' | 'offline'

export interface ProjectLinks {
  /** Public demo or production site */
  live?: string
  /** Source code. Only for public repositories */
  code?: string
  docs?: string
  npm?: string
  /** Chatbots: open a conversation on WhatsApp */
  whatsapp?: string
}

export interface ProjectScreenshot {
  /** Default screenshot, used in dark mode and when there is no light variant */
  desktop: ImageMetadata
  /** Optional light-theme variant of the desktop screenshot */
  desktopLight?: ImageMetadata
  mobile?: ImageMetadata
}

export interface GalleryItem {
  image: ImageMetadata
  /** Optional light-theme variant, shown instead of `image` in light mode */
  imageLight?: ImageMetadata
  caption: Record<Locales, string>
}

export interface Project {
  /** URL-safe id, used for the project detail page */
  slug: string
  category: ProjectCategory
  status: ProjectStatus
  /** Shown with the large alternating card at the top of the section */
  featured?: boolean
  /** Year or range, e.g. '2023' or '2022 - 2026' */
  period: string
  technologies: string[]
  links: ProjectLinks
  screenshot?: ProjectScreenshot
  /**
   * Extra images for the project page. The main screenshot is shown first and the
   * mobile one last, so they don't need to be repeated here.
   */
  gallery?: GalleryItem[]
  locales: Record<
    Locales,
    {
      title: string
      /** One or two sentences shown on the cards */
      description: string
      /** What I did on the project, e.g. 'Full Stack Developer' or 'Author' */
      role: string
    }
  >
}
