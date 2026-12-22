import type { SkillCategory } from '@/types/skills'

/** What I reach for first; shown large above the categories */
export const coreStack = [
  'TypeScript',
  'React',
  'Vue.js',
  'Node.js',
  'Nest.js',
  'Laravel',
  'AWS',
  'PostgreSQL'
]

export const skillCategories: SkillCategory[] = [
  {
    icon: 'lucide:code-xml',
    locales: { en: { name: 'Languages' }, es: { name: 'Lenguajes' } },
    skills: ['TypeScript', 'JavaScript', 'PHP', 'Python', 'HTML', 'CSS']
  },
  {
    icon: 'lucide:panels-top-left',
    locales: { en: { name: 'Frontend' }, es: { name: 'Frontend' } },
    skills: [
      'React',
      'Next.js',
      'Vue.js',
      'Nuxt',
      'Inertia',
      'Tailwind CSS',
      'Tanstack',
      'PWA',
      'Vite'
    ]
  },
  {
    icon: 'lucide:server',
    locales: { en: { name: 'Backend' }, es: { name: 'Backend' } },
    skills: [
      'Node.js',
      'Bun',
      'Nest.js',
      'Hono',
      'Fastify',
      'Express',
      'Laravel',
      'tRPC',
      'Zod',
      'Better Auth',
      'Socket.io'
    ]
  },
  {
    icon: 'lucide:database',
    locales: { en: { name: 'Data' }, es: { name: 'Datos' } },
    skills: [
      'PostgreSQL',
      'MySql',
      'MariaDB',
      'Redis',
      'DynamoDB',
      'MongoDB',
      'SQLite',
      'Drizzle',
      'Typesense'
    ]
  },
  {
    icon: 'lucide:cloud',
    locales: { en: { name: 'Cloud & DevOps' }, es: { name: 'Cloud y DevOps' } },
    skills: [
      'AWS',
      'AWS Lambda',
      'SST',
      'Terraform',
      'Docker',
      'Coolify',
      'Cloudflare',
      'Cloudflare Workers',
      'Vercel',
      'Turborepo'
    ]
  },
  {
    icon: 'lucide:sparkles',
    locales: { en: { name: 'AI & integrations' }, es: { name: 'IA e integraciones' } },
    skills: [
      'AI SDK',
      'WhatsApp',
      'Shopify',
      'Moodle',
      'Wordpress',
      'Woocommerce',
      'Strapi',
      'Resend'
    ]
  },
  {
    icon: 'lucide:flask-conical',
    locales: { en: { name: 'Quality & tooling' }, es: { name: 'Calidad y herramientas' } },
    skills: ['Vitest', 'Eslint', 'Prettier', 'Oxc', 'Git']
  },
  {
    icon: 'lucide:cpu',
    locales: { en: { name: 'Hardware' }, es: { name: 'Hardware' } },
    skills: ['ESP32', 'PlatformIO', 'Arduino', 'Raspberry Pi']
  }
]
