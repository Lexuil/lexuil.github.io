import type { Education, Experience } from '@/types/experience'

/** Newest first, by start year */
export const experience: Experience[] = [
  {
    id: 'biosuministros',
    company: 'Biosuministros',
    start: 2025,
    end: 2025,
    projects: ['biosuministros'],
    technologies: ['Nuxt', 'Cloudflare', 'Shopify'],
    locales: {
      es: {
        role: 'Desarrollador Full Stack',
        summary: 'Panel interno que conecta la tienda en Shopify con la operación de la empresa.',
        highlights: [
          'Sincronización del inventario de Shopify con el de la empresa.',
          'Generación de los archivos para el sistema de facturación.',
          'Vista de pedidos con la ubicación de cada producto en la bodega.'
        ]
      },
      en: {
        role: 'Full Stack Developer',
        summary:
          "Internal dashboard that connects the Shopify store with the company's operations.",
        highlights: [
          "Shopify stock synced with the company's inventory.",
          'Files generated for the billing system.',
          'Orders view with where each product sits in the warehouse.'
        ]
      }
    }
  },
  {
    id: 'onu-mujeres',
    company: 'ONU Mujeres Colombia',
    companyUrl: 'https://colombia.unwomen.org/es',
    start: 2024,
    end: 2025,
    projects: ['chatbot-onu-mujeres'],
    technologies: ['AWS', 'Next.js', 'DynamoDB', 'Terraform'],
    locales: {
      es: {
        role: 'Desarrollador Full Stack',
        note: 'vía CEINTECCI',
        summary:
          'Chatbot de WhatsApp para consultar los presupuestos para la igualdad de género y los datos abiertos del DNP.',
        highlights: [
          'Chatbot en Node.js con AWS Lex y Lambda.',
          'Imágenes de estadísticas generadas al vuelo dentro de la conversación.',
          'Panel de analítica para seguir el uso y la precisión del bot.'
        ]
      },
      en: {
        role: 'Full Stack Developer',
        note: 'via CEINTECCI',
        summary:
          "WhatsApp chatbot to explore gender-equality budgets and the National Planning Department's open data.",
        highlights: [
          'Node.js chatbot with AWS Lex and Lambda.',
          'Statistics images generated on the fly inside the conversation.',
          'Analytics dashboard to track usage and bot accuracy.'
        ]
      }
    }
  },
  {
    id: 'ecci',
    company: 'Universidad ECCI',
    companyUrl: 'https://ecci.edu.co',
    start: 2023,
    projects: ['chatbot-ecci', 'sat-ecci'],
    technologies: ['AWS', 'Nest.js', 'Next.js', 'Turborepo', 'Terraform', 'PostgreSQL'],
    locales: {
      es: {
        role: 'Desarrollador Full Stack',
        note: 'CEINTECCI',
        summary:
          'Construyo las plataformas de atención y de analítica académica de la universidad, de la arquitectura a la infraestructura.',
        highlights: [
          'Plataforma omnicanal con más de 16k conversaciones automatizadas y 5k con agentes humanos al mes.',
          'Servicio de mensajería masiva para campañas sobre la WhatsApp Cloud API.',
          'Monorepo con Turborepo: UI, tipos y contratos de API compartidos, e infraestructura con Terraform.',
          'Framework propio en AWS Lambda para integrar Lex y modelos de lenguaje con Bedrock.'
        ]
      },
      en: {
        role: 'Full Stack Developer',
        note: 'CEINTECCI',
        summary:
          "I build the university's support and academic analytics platforms, from architecture to infrastructure.",
        highlights: [
          'Omnichannel platform with 16k+ automated and 5k+ human-agent conversations a month.',
          'Bulk messaging service for campaigns on the WhatsApp Cloud API.',
          'Turborepo monorepo: shared UI, types and API contracts, with Terraform infrastructure.',
          'In-house AWS Lambda framework to integrate Lex and language models through Bedrock.'
        ]
      }
    }
  },
  {
    id: 'mangaline',
    company: 'Mangaline',
    companyUrl: 'https://www.mangalinecomics.com',
    start: 2023,
    end: 2023,
    projects: ['mangaline-shop', 'mangaline-landing'],
    technologies: ['Wordpress', 'Woocommerce', 'React', 'Tailwind CSS'],
    locales: {
      es: {
        role: 'Desarrollador Web y Frontend',
        summary: 'La tienda y la página de lanzamiento de una editorial colombiana de manga.',
        highlights: [
          'Tienda en WooCommerce con reservas y promociones.',
          'Landing en React para anunciar las primeras licencias y la preventa.'
        ]
      },
      en: {
        role: 'Web and Frontend Developer',
        summary: 'The store and launch page of a Colombian manga publisher.',
        highlights: [
          'WooCommerce store with pre-orders and promotions.',
          'React landing page to announce the first licenses and the pre-sale.'
        ]
      }
    }
  },
  {
    id: 'mangalianza',
    company: 'Mangalianza',
    companyUrl: 'https://mangalianza.com/',
    start: 2022,
    projects: ['mangalianza'],
    technologies: ['Laravel', 'Vue.js', 'Typesense', 'Docker', 'Coolify'],
    locales: {
      es: {
        role: 'Desarrollador Full Stack',
        note: 'Medio tiempo',
        summary:
          'Único desarrollador de la tienda en línea de una distribuidora de manga en Colombia y Perú.',
        highlights: [
          'Motor de e-commerce a medida en Laravel y Vue con catálogo multirregión.',
          'Servidores orquestados con Coolify, administración de bases de datos y monitoreo.'
        ]
      },
      en: {
        role: 'Full Stack Developer',
        note: 'Part-time',
        summary: 'Sole developer of the online store of a manga distributor in Colombia and Peru.',
        highlights: [
          'Custom Laravel and Vue e-commerce engine with a multi-region catalog.',
          'Servers orchestrated with Coolify, database administration and monitoring.'
        ]
      }
    }
  },
  {
    id: 'tecnokids',
    company: 'Tecnokids',
    start: 2022,
    end: 2022,
    projects: ['tecnokids'],
    technologies: ['PHP', 'Moodle', 'MariaDB'],
    locales: {
      es: {
        role: 'Desarrollador Backend',
        summary: 'Plataforma de cursos de electrónica y programación para niños, sobre Moodle.',
        highlights: [
          'Módulos en PHP para reportes de notas, progreso y reacciones a los videos.',
          'Validación de proyectos, porcentaje de avance y tiempo por actividad.'
        ]
      },
      en: {
        role: 'Backend Developer',
        summary: 'Electronics and programming course platform for kids, built on Moodle.',
        highlights: [
          'PHP modules for grade, progress and video reaction reports.',
          'Project validation, progress percentage and time spent per activity.'
        ]
      }
    }
  }
]

export const education: Education = {
  institution: 'Universidad Nacional de Colombia',
  url: 'https://unal.edu.co',
  year: 2025,
  locales: {
    es: { degree: 'Ingeniería Electrónica' },
    en: { degree: 'B.S. in Electronic Engineering' }
  }
}
