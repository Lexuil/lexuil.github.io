import type { ImageMetadata } from 'astro'
import type { GalleryItem, Project } from '@/types/project'

import biosuministros from '@/assets/images/projects/biosuministros.webp'
import biosuministrosMobile from '@/assets/images/projects/biosuministros-mobile.webp'
import dotEditor from '@/assets/images/projects/dot-editor.webp'
import dotEditorLight from '@/assets/images/projects/dot-editor-light.webp'
import dotEditorMobile from '@/assets/images/projects/dot-editor-mobile.webp'
import chatbotEcci from '@/assets/images/projects/chatbot-ecci.webp'
import chatbotEcciLight from '@/assets/images/projects/chatbot-ecci-light.webp'
import chatbotEcciMobile from '@/assets/images/projects/chatbot-ecci-mobile.webp'
import ledPanels from '@/assets/images/projects/led-panels.webp'
import ledPanelsLight from '@/assets/images/projects/led-panels-light.webp'
import ledPanelsMobile from '@/assets/images/projects/led-panels-mobile.webp'
import mangalianza from '@/assets/images/projects/mangalianza.webp'
import mangalianzaLight from '@/assets/images/projects/mangalianza-light.webp'
import mangalianzaMobile from '@/assets/images/projects/mangalianza-mobile.webp'
import mangaline from '@/assets/images/projects/mangaline.webp'
import mangalineMobile from '@/assets/images/projects/mangaline-mobile.webp'
import mangalineShop from '@/assets/images/projects/mangaline-shop.webp'
import mangalineShopMobile from '@/assets/images/projects/mangaline-shop-mobile.webp'
import onu from '@/assets/images/projects/onu.webp'
import onuMobile from '@/assets/images/projects/onu-mobile.webp'
import satEcci from '@/assets/images/projects/sat-ecci.webp'
import satEcciMobile from '@/assets/images/projects/sat-ecci-mobile.webp'
import transcriptor from '@/assets/images/projects/transcriptor.webp'
import transcriptorLight from '@/assets/images/projects/transcriptor-light.webp'
import transcriptorMobile from '@/assets/images/projects/transcriptor-mobile.webp'
import wsCloudApi from '@/assets/images/projects/ws-cloud-api.webp'
import wsCloudApiLight from '@/assets/images/projects/ws-cloud-api-light.webp'
import wsCloudApiMobile from '@/assets/images/projects/ws-cloud-api-mobile.webp'

const galleryImages = import.meta.glob<ImageMetadata>('/src/assets/images/projects/*/*.webp', {
  eager: true,
  import: 'default'
})

/** Gallery image by '<slug>/<name>'. Fails the build if the file is missing. */
const img = (path: string): ImageMetadata => {
  const image = galleryImages[`/src/assets/images/projects/${path}.webp`]
  if (!image) throw new Error(`Missing project gallery image: ${path}`)
  return image
}

/** Gallery item; `light` adds the '<name>-light' variant */
const shot = (path: string, es: string, en: string, light = false): GalleryItem => ({
  image: img(path),
  imageLight: light ? img(`${path}-light`) : undefined,
  caption: { es, en }
})

/**
 * Order matters: featured projects are shown first, in this order, as large cards.
 * The rest are shown in the grid in this order.
 */
export const projects: Project[] = [
  {
    slug: 'mangalianza',
    category: 'client',
    status: 'live',
    featured: true,
    period: '2022 - 2026',
    technologies: [
      'Laravel',
      'PHP',
      'Inertia',
      'Vue.js',
      'Tailwind CSS',
      'Typesense',
      'Redis',
      'MySql',
      'S3',
      'Docker',
      'Cloudflare'
    ],
    links: {
      live: 'https://mangalianza.com'
    },
    screenshot: { desktop: mangalianza, desktopLight: mangalianzaLight, mobile: mangalianzaMobile },
    gallery: [
      shot(
        'mangalianza/catalog',
        'Catálogo con filtros por disponibilidad, formato y demografía',
        'Catalog with filters by availability, format and demographic',
        true
      ),
      shot(
        'mangalianza/edition',
        'Página de un tomo con precio, disponibilidad y pago a cuotas',
        'Volume page with price, availability and installment payments',
        true
      ),
      shot(
        'mangalianza/author',
        'Página de autor con todas sus obras',
        'Author page with all their works',
        true
      ),
      shot(
        'mangalianza/franchises',
        'Franquicias: la serie principal con secuelas y spin-offs',
        'Franchises: the main series with sequels and spin-offs',
        true
      )
    ],
    locales: {
      es: {
        title: 'Mangalianza',
        role: 'Desarrollador Full Stack',
        description:
          'Tienda en línea de la distribuidora de manga en español para Colombia y Perú. Motor de e-commerce a medida con catálogo multirregión, búsqueda instantánea, preventas y panel de administración, desplegado con Docker detrás de Cloudflare.'
      },
      en: {
        title: 'Mangalianza',
        role: 'Full Stack Developer',
        description:
          'Online store for a Spanish-language manga distributor in Colombia and Peru. A custom e-commerce engine with a multi-region catalog, instant search, pre-orders and an admin panel, deployed with Docker behind Cloudflare.'
      }
    }
  },
  {
    slug: 'chatbot-ecci',
    category: 'institutional',
    status: 'live',
    featured: true,
    period: '2023 - 2026',
    technologies: [
      'TypeScript',
      'Next.js',
      'Nest.js',
      'React',
      'tRPC',
      'PostgreSQL',
      'Redis',
      'Socket.io',
      'AWS',
      'Terraform',
      'SST',
      'Turborepo',
      'WhatsApp'
    ],
    links: {
      whatsapp: 'https://wa.me/573162862300'
    },
    screenshot: {
      desktop: chatbotEcci,
      desktopLight: chatbotEcciLight,
      mobile: chatbotEcciMobile
    },
    gallery: [
      shot(
        'chatbot-ecci/2023',
        'Primera generación de la plataforma (2023)',
        'First generation of the platform (2023)'
      )
    ],
    locales: {
      es: {
        title: 'Chatbot Universidad ECCI',
        role: 'Desarrollador Full Stack',
        description:
          'Plataforma omnicanal de atención de la Universidad ECCI que gestiona más de 16 mil conversaciones al mes. Combina un chatbot con IA en WhatsApp con un panel en tiempo real para que agentes humanos atiendan, transfieran y den seguimiento a cada caso, además de CRM, widget de chat embebible e integración con Moodle.'
      },
      en: {
        title: 'ECCI University Chatbot',
        role: 'Full Stack Developer',
        description:
          'Omnichannel support platform for ECCI University handling 16k+ conversations a month. It pairs an AI chatbot on WhatsApp with a real-time dashboard where human agents take over, transfer and follow up on every case, plus a CRM, an embeddable chat widget and a Moodle integration.'
      }
    }
  },
  {
    slug: 'ws-cloud-api',
    category: 'open-source',
    status: 'live',
    featured: true,
    period: '2024 - 2026',
    technologies: ['TypeScript', 'Node.js', 'Rollup', 'Turborepo', 'Vitest', 'WhatsApp'],
    links: {
      live: 'https://ws-cloud-api.lexuil.com',
      code: 'https://github.com/Lexuil/ws-cloud-api',
      npm: 'https://www.npmjs.com/package/ws-cloud-api'
    },
    screenshot: { desktop: wsCloudApi, desktopLight: wsCloudApiLight, mobile: wsCloudApiMobile },
    gallery: [
      shot('ws-cloud-api/getting-started', 'Guía de inicio', 'Getting started guide', true),
      shot(
        'ws-cloud-api/messages',
        'Documentación de mensajes con vista previa',
        'Messages docs with a preview',
        true
      ),
      shot(
        'ws-cloud-api/errors',
        'Errores tipados con código y categoría',
        'Typed errors with code and category',
        true
      ),
      shot(
        'ws-cloud-api/agents',
        'Skill para agentes de IA incluida en el paquete',
        'AI agent skill shipped with the package',
        true
      )
    ],
    locales: {
      es: {
        title: 'Ws Cloud API',
        role: 'Autor y mantenedor',
        description:
          'Cliente tipado para la WhatsApp Cloud API publicado en npm. Peticiones, errores y webhooks tipados con una sola dependencia: mensajes interactivos, plantillas, Flows y administración de la cuenta, con documentación completa y un playground en el navegador.'
      },
      en: {
        title: 'Ws Cloud API',
        role: 'Author and maintainer',
        description:
          'Typed client for the WhatsApp Cloud API, published on npm. Typed requests, errors and webhooks with a single dependency: interactive messages, templates, Flows and account management, with full documentation and an in-browser playground.'
      }
    }
  },
  {
    slug: 'ktech',
    category: 'client',
    status: 'in-development',
    period: '2026',
    technologies: [
      'Nuxt',
      'Vue.js',
      'TypeScript',
      'Tailwind CSS',
      'PostgreSQL',
      'Drizzle',
      'Better Auth',
      'Zod',
      'S3',
      'Vitest',
      'Vercel'
    ],
    links: { live: 'https://ktech.agency' },
    screenshot: { desktop: img('ktech/hero'), mobile: img('ktech/mobile') },
    gallery: [
      shot(
        'ktech/electronics',
        'Electrónica automotriz: la especialidad del taller',
        "Automotive electronics: the workshop's specialty"
      ),
      shot(
        'ktech/workshop',
        'Mantenimiento y mecánica general',
        'Maintenance and general mechanics'
      ),
      shot(
        'ktech/process',
        'Cómo trabaja el taller, de la cita a la entrega',
        'How the workshop works, from booking to delivery'
      ),
      shot(
        'ktech/booking',
        'Solicitud de cita desde la página, que llega al CRM',
        'Booking request from the website, which lands in the CRM'
      )
    ],
    locales: {
      es: {
        title: 'KTECH Motor Agency',
        role: 'Desarrollador Full Stack',
        description:
          'Sitio y CRM para un taller especializado en electrónica automotriz en Bogotá: citas desde la página, clientes y vehículos, cotizaciones y órdenes de servicio con firma del cliente que se generan en PDF.'
      },
      en: {
        title: 'KTECH Motor Agency',
        role: 'Full Stack Developer',
        description:
          'Website and CRM for an automotive electronics workshop in Bogotá: online booking, customers and vehicles, quotes, and signed service orders generated as PDFs.'
      }
    }
  },
  {
    slug: 'sat-ecci',
    category: 'institutional',
    status: 'in-development',
    period: '2026',
    technologies: [
      'TypeScript',
      'Nest.js',
      'React',
      'Tanstack',
      'PostgreSQL',
      'Redis',
      'AWS',
      'Moodle',
      'WhatsApp'
    ],
    links: {},
    screenshot: { desktop: satEcci, mobile: satEcciMobile },
    locales: {
      es: {
        title: 'SAT-ECCI',
        role: 'Arquitecto y desarrollador Full Stack',
        description:
          'Sistema de alertas tempranas para prevenir la deserción estudiantil. Cruza datos académicos y de Moodle en un motor de riesgo y activa intervenciones: un agente de IA por WhatsApp, seguimiento humano, tutorías y encuestas, con trazabilidad de cada caso.'
      },
      en: {
        title: 'SAT-ECCI',
        role: 'Architect and Full Stack Developer',
        description:
          'Early-warning system to prevent student dropout. It combines academic and Moodle data in a risk engine and triggers interventions: an AI agent on WhatsApp, human follow-up, tutoring and surveys, with full traceability of every case.'
      }
    }
  },
  {
    slug: 'chatbot-onu-mujeres',
    category: 'institutional',
    status: 'live',
    period: '2024 - 2025',
    technologies: [
      'TypeScript',
      'Next.js',
      'tRPC',
      'AWS Lambda',
      'DynamoDB',
      'S3',
      'Terraform',
      'Docusaurus',
      'WhatsApp'
    ],
    links: {
      whatsapp: 'https://wa.me/573016697206'
    },
    screenshot: { desktop: onu, mobile: onuMobile },
    gallery: [
      shot(
        'chatbot-onu-mujeres/platform',
        'Acceso a la plataforma de estadísticas',
        'Sign-in to the statistics platform'
      )
    ],
    locales: {
      es: {
        title: 'Chatbot Presupuestos para la Igualdad',
        role: 'Líder de desarrollo',
        description:
          'Chatbot para ONU Mujeres y el DNP que acerca la información de los presupuestos para la igualdad de género. Responde en WhatsApp con AWS Lex y Lambda, genera gráficas de estadísticas al vuelo e incluye un panel de analítica.'
      },
      en: {
        title: 'Budgets for Equality Chatbot',
        role: 'Development lead',
        description:
          'Chatbot for UN Women and Colombia’s DNP that makes gender-equality budget information accessible. It answers on WhatsApp with AWS Lex and Lambda, generates statistics charts on the fly and includes an analytics dashboard.'
      }
    }
  },
  {
    slug: 'transcriptor',
    category: 'open-source',
    status: 'live',
    period: '2026',
    technologies: ['TypeScript', 'React', 'Hono', 'AI SDK', 'Tailwind CSS', 'Vitest', 'Docker'],
    links: {
      code: 'https://github.com/Lexuil/transcriptor'
    },
    screenshot: {
      desktop: transcriptor,
      desktopLight: transcriptorLight,
      mobile: transcriptorMobile
    },
    gallery: [
      shot(
        'transcriptor/help',
        'Ayuda paso a paso dentro de la aplicación',
        'Step-by-step help inside the app'
      )
    ],
    locales: {
      es: {
        title: 'Transcriptor',
        role: 'Autor',
        description:
          'Convierte una grabación en texto que indica quién habla y cuándo. Permite nombrar a cada persona, corregir el texto, ver el costo de la transcripción y descargarla en Word, PDF, texto o subtítulos.'
      },
      en: {
        title: 'Transcriptor',
        role: 'Author',
        description:
          'Turns a recording into text that shows who speaks and when. You can name each speaker, fix the text, see what the transcription cost and download it as Word, PDF, plain text or subtitles.'
      }
    }
  },
  {
    slug: 'led-panels',
    category: 'personal',
    status: 'live',
    period: '2026',
    technologies: [
      'TypeScript',
      'React',
      'Bun',
      'Hono',
      'PostgreSQL',
      'Redis',
      'ESP32',
      'PlatformIO',
      'PWA'
    ],
    links: {
      live: 'https://ledpanel.ichi.house',
      docs: 'https://ledpanel.ichi.house/help'
    },
    screenshot: { desktop: ledPanels, desktopLight: ledPanelsLight, mobile: ledPanelsMobile },
    gallery: [
      shot(
        'led-panels/states',
        'Lo que muestra la matriz, dibujado como en los LEDs',
        'What the matrix shows, drawn as on the LEDs',
        true
      ),
      shot('led-panels/editor', 'Herramientas del editor', 'Editor tools', true),
      shot(
        'led-panels/animations',
        'Animaciones cuadro a cuadro',
        'Frame-by-frame animations',
        true
      )
    ],
    locales: {
      es: {
        title: 'LED Panels',
        role: 'Autor',
        description:
          'Envía pixel art, dibujos en vivo y animaciones a la matriz LED 16x16 de otra persona, esté donde esté. Incluye la app web, una API con WebSockets en tiempo real y el firmware para ESP32.'
      },
      en: {
        title: 'LED Panels',
        role: 'Author',
        description:
          'Send pixel art, live drawings and animations to someone else’s 16x16 LED matrix, wherever they live. It includes the web app, a real-time WebSocket API and the ESP32 firmware.'
      }
    }
  },
  {
    slug: 'medical-qr',
    category: 'personal',
    status: 'in-development',
    period: '2026',
    technologies: [
      'TypeScript',
      'React',
      'Tanstack',
      'Cloudflare Workers',
      'Drizzle',
      'Better Auth',
      'Tailwind CSS',
      'Turborepo'
    ],
    links: {},
    screenshot: { desktop: img('medical-qr/resident'), mobile: img('medical-qr/mobile-resident') },
    gallery: [
      shot('medical-qr/login', 'Inicio de sesión', 'Sign-in'),
      shot('medical-qr/list', 'Fichas de los residentes', 'Resident records'),
      shot('medical-qr/print', 'Código QR listo para imprimir', 'QR code ready to print'),
      shot(
        'medical-qr/edit',
        'Edición de la ficha (solo administración)',
        'Editing a record (admins only)'
      ),
      shot('medical-qr/mobile-list', 'Lista en el celular', 'List on the phone')
    ],
    locales: {
      es: {
        title: 'Medical QR',
        role: 'Autor',
        description:
          'Fichas de identificación para los residentes de un centro de cuidado, consultadas al escanear un código QR: datos médicos, medicamentos por comida, contacto familiar y notas de cuidado. Solo los administradores editan.'
      },
      en: {
        title: 'Medical QR',
        role: 'Author',
        description:
          'Identification records for the residents of a care center, opened by scanning a QR code: medical data, medication by meal, family contact and care notes. Only admins can edit.'
      }
    }
  },
  {
    slug: 'dot-editor',
    category: 'open-source',
    status: 'live',
    period: '2024 - 2026',
    technologies: ['TypeScript', 'Vue.js', 'Vite', 'Tailwind CSS'],
    links: {
      live: 'https://dot-editor.lexuil.com',
      code: 'https://github.com/Lexuil/dot-editor'
    },
    screenshot: { desktop: dotEditor, desktopLight: dotEditorLight, mobile: dotEditorMobile },
    gallery: [
      shot(
        'dot-editor/filled',
        'Variables detectadas y resultado en vivo',
        'Detected variables and live result',
        true
      )
    ],
    locales: {
      es: {
        title: 'doT.js Editor',
        role: 'Autor',
        description:
          'Editor en el navegador para escribir y probar plantillas doT.js. Resalta la sintaxis, detecta las variables de la plantilla, genera un formulario para probarlas y muestra el resultado en vivo.'
      },
      en: {
        title: 'doT.js Editor',
        role: 'Author',
        description:
          'Browser editor to write and test doT.js templates. It highlights the syntax, detects the template’s variables, builds a form to try them and renders the result live.'
      }
    }
  },
  {
    slug: 'biosuministros',
    category: 'client',
    status: 'offline',
    period: '2024 - 2025',
    technologies: ['Nuxt', 'Cloudflare', 'Shopify'],
    links: {},
    screenshot: { desktop: biosuministros, mobile: biosuministrosMobile },
    locales: {
      es: {
        title: 'Biosuministros',
        role: 'Desarrollador Full Stack',
        description:
          'Herramientas internas que sincronizan el inventario de Shopify, generan los archivos de facturación y ubican en bodega los productos de cada pedido.'
      },
      en: {
        title: 'Biosuministros',
        role: 'Full Stack Developer',
        description:
          'Internal tools that sync the Shopify inventory, generate billing files and locate each order’s products in the warehouse.'
      }
    }
  },
  {
    slug: 'mangaline-shop',
    category: 'client',
    status: 'offline',
    period: '2023',
    technologies: ['Wordpress', 'Woocommerce'],
    links: {},
    screenshot: { desktop: mangalineShop, mobile: mangalineShopMobile },
    locales: {
      es: {
        title: 'Mangaline Tienda',
        role: 'Desarrollador Web',
        description:
          'Tienda en línea de la editorial colombiana de manga Mangaline, con reservas, promociones y catálogo por autor sobre WooCommerce personalizado.'
      },
      en: {
        title: 'Mangaline Store',
        role: 'Web Developer',
        description:
          'Online store for the Colombian manga publisher Mangaline, with pre-orders, promotions and a catalog by author on a customized WooCommerce.'
      }
    }
  },
  {
    slug: 'mangaline-landing',
    category: 'client',
    status: 'offline',
    period: '2023',
    technologies: ['React', 'Tailwind CSS', 'Vite'],
    links: {},
    screenshot: { desktop: mangaline, mobile: mangalineMobile },
    locales: {
      es: {
        title: 'Mangaline Landing',
        role: 'Desarrollador Frontend',
        description:
          'Página de lanzamiento de la editorial con la presentación de sus primeras licencias oficiales, animaciones propias y una experiencia cuidada en móvil.'
      },
      en: {
        title: 'Mangaline Landing',
        role: 'Frontend Developer',
        description:
          'Launch page for the publisher presenting its first official licenses, with custom animations and a polished mobile experience.'
      }
    }
  },
  {
    slug: 'tecnokids',
    category: 'client',
    status: 'offline',
    period: '2022',
    technologies: ['PHP', 'Moodle', 'MariaDB', 'Next.js', 'React', 'Raspberry Pi'],
    links: {},
    locales: {
      es: {
        title: 'Tecnokids',
        role: 'Desarrollador Backend',
        description:
          'Plataforma de cursos de electrónica y programación para niños, construida sobre Moodle y con servidores sin conexión en Raspberry Pi para escuelas sin internet. Desarrollé en PHP los reportes de notas, progreso y reacciones a los videos, la validación de proyectos y la medición del tiempo en cada actividad.'
      },
      en: {
        title: 'Tecnokids',
        role: 'Backend Developer',
        description:
          'Electronics and programming course platform for kids, built on Moodle with offline Raspberry Pi servers for schools without internet. I built in PHP the reports for grades, progress and video reactions, project validation and time tracking for each activity.'
      }
    }
  }
]

export const featuredProjects = projects.filter((project) => project.featured)
export const otherProjects = projects.filter((project) => !project.featured)
