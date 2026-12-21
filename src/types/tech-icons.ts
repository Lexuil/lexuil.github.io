/**
 * Monochrome brand marks (white/black logos) use the theme foreground so they
 * stay visible in both light and dark mode.
 */
const MONO = 'var(--foreground)'

export const techIcons: Record<string, { icon: string; color: `#${string}` | typeof MONO }> = {
  // Languages
  TypeScript: { icon: 'simple-icons:typescript', color: '#3178C6' },
  JavaScript: { icon: 'simple-icons:javascript', color: '#F7DF1E' },
  Python: { icon: 'simple-icons:python', color: '#3776AB' },
  HTML: { icon: 'simple-icons:html5', color: '#E34F26' },
  CSS: { icon: 'simple-icons:css3', color: '#1572B6' },
  SCSS: { icon: 'simple-icons:sass', color: '#CC6699' },

  // Frameworks & Libraries
  Vite: { icon: 'simple-icons:vite', color: '#646CFF' },
  Rollup: { icon: 'simple-icons:rollupdotjs', color: '#EC4A3F' },
  React: { icon: 'simple-icons:react', color: '#61DAFB' },
  Nuxt: { icon: 'simple-icons:nuxtdotjs', color: '#00DC82' },
  'Nest.js': { icon: 'simple-icons:nestjs', color: '#E0234E' },
  'Next.js': { icon: 'simple-icons:nextdotjs', color: MONO },
  'Node.js': { icon: 'simple-icons:nodedotjs', color: '#339933' },
  Bun: { icon: 'simple-icons:bun', color: MONO },
  Hono: { icon: 'simple-icons:hono', color: '#E36002' },
  Fastify: { icon: 'simple-icons:fastify', color: MONO },
  tRPC: { icon: 'simple-icons:trpc', color: '#2596BE' },
  Zod: { icon: 'simple-icons:zod', color: '#3E67B1' },
  Inertia: { icon: 'simple-icons:inertia', color: '#9553E9' },
  PHP: { icon: 'simple-icons:php', color: '#777BB4' },
  'Better Auth': { icon: 'simple-icons:betterauth', color: MONO },
  'AI SDK': { icon: 'simple-icons:vercel', color: MONO },
  Docusaurus: { icon: 'simple-icons:docusaurus', color: '#3ECC5F' },
  'Vue.js': { icon: 'simple-icons:vuedotjs', color: '#4FC08D' },
  Express: { icon: 'simple-icons:express', color: MONO },
  'Tailwind CSS': { icon: 'simple-icons:tailwindcss', color: '#06B6D4' },
  'D3.js': { icon: 'simple-icons:d3dotjs', color: '#F9A03C' },
  Storybook: { icon: 'simple-icons:storybook', color: '#FF4785' },
  'Radix UI': { icon: 'simple-icons:radixui', color: MONO },
  Laravel: { icon: 'simple-icons:laravel', color: '#FF2D20' },

  // Tools & Platforms
  Git: { icon: 'simple-icons:git', color: '#F05032' },
  Docker: { icon: 'simple-icons:docker', color: '#2496ED' },
  Coolify: { icon: 'simple-icons:coolify', color: '#6B16ED' },
  'IBM Cloud': { icon: 'simple-icons:ibm', color: '#054ADA' },
  Cloudflare: { icon: 'simple-icons:cloudflare', color: '#F38020' },
  AWS: { icon: 'simple-icons:amazonaws', color: '#FF9900' },
  Vercel: { icon: 'simple-icons:vercel', color: MONO },
  Figma: { icon: 'simple-icons:figma', color: '#F24E1E' },
  Webpack: { icon: 'simple-icons:webpack', color: '#8DD6F9' },
  WebSocket: { icon: 'simple-icons:socketdotio', color: MONO },
  'Socket.io': { icon: 'simple-icons:socketdotio', color: MONO },
  'AWS Lambda': { icon: 'simple-icons:awslambda', color: '#FF9900' },
  'Cloudflare Workers': { icon: 'simple-icons:cloudflareworkers', color: '#F38020' },
  PlatformIO: { icon: 'simple-icons:platformio', color: '#F5822A' },
  Arduino: { icon: 'simple-icons:arduino', color: '#00878F' },
  ESP32: { icon: 'simple-icons:espressif', color: '#E7352C' },
  PWA: { icon: 'simple-icons:pwa', color: '#5A0FC8' },
  Turborepo: { icon: 'simple-icons:turborepo', color: '#FF0000' },
  Terraform: { icon: 'simple-icons:terraform', color: '#623CE4' },
  SST: { icon: 'simple-icons:sst', color: '#E27152' },
  Tanstack: { icon: 'simple-icons:tanstack', color: MONO },
  Eslint: { icon: 'simple-icons:eslint', color: '#4B32C3' },
  Prettier: { icon: 'simple-icons:prettier', color: '#F7B93E' },
  Oxc: { icon: 'simple-icons:oxc', color: '#00F7F1' },
  Vitest: { icon: 'simple-icons:vitest', color: '#00FF74' },

  // Databases
  PostgreSQL: { icon: 'simple-icons:postgresql', color: '#4169E1' },
  SQLite: { icon: 'simple-icons:sqlite', color: '#003B57' },
  MySql: { icon: 'simple-icons:mysql', color: '#4479A1' },
  MongoDB: { icon: 'simple-icons:mongodb', color: '#47A248' },
  Redis: { icon: 'simple-icons:redis', color: '#DC382D' },
  Supabase: { icon: 'simple-icons:supabase', color: '#3FCF8E' },
  GraphQL: { icon: 'simple-icons:graphql', color: '#E10098' },
  IndexedDB: { icon: 'simple-icons:databricks', color: '#FF3621' },
  S3: { icon: 'simple-icons:amazons3', color: '#FF9900' },
  Minio: { icon: 'simple-icons:minio', color: '#C72E49' },
  DynamoDB: { icon: 'simple-icons:amazondynamodb', color: '#4053D6' },
  Drizzle: { icon: 'simple-icons:drizzle', color: '#7FA218' },
  Typesense: { icon: 'lucide:search', color: '#D90368' },

  // Other
  Strapi: { icon: 'simple-icons:strapi', color: '#4945FF' },
  Twenty: { icon: 'simple-icons:twenty', color: MONO },
  Wordpress: { icon: 'simple-icons:wordpress', color: '#21759B' },
  Woocommerce: { icon: 'simple-icons:woocommerce', color: '#96588A' },
  Shopify: { icon: 'simple-icons:shopify', color: '#96BF48' },
  WhatsApp: { icon: 'simple-icons:whatsapp', color: '#25D366' },
  Moodle: { icon: 'simple-icons:moodle', color: '#F98012' },
  Resend: { icon: 'simple-icons:resend', color: MONO }
}
