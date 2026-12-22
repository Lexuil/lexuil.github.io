import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

/**
 * Long-form content of each project page, one Markdown file per locale:
 * src/content/projects/<locale>/<slug>.md → id '<locale>/<slug>'.
 * Structured data (links, stack, screenshots, gallery) lives in src/assets/data/projects.ts.
 */
const projectDetails = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    /** Key figures shown under the title, e.g. { value: '16k+', label: 'conversations a month' } */
    highlights: z.array(z.object({ value: z.string(), label: z.string() })).default([])
  })
})

export const collections = { projectDetails }
