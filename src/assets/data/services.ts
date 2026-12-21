import type { Service } from '@/types/service'

export const services: Service[] = [
  {
    icon: 'lucide:message-circle-more',
    projects: ['chatbot-ecci', 'chatbot-onu-mujeres', 'ws-cloud-api'],
    technologies: ['WhatsApp', 'AWS', 'Node.js'],
    locales: {
      es: {
        title: 'Chatbots e IA en WhatsApp',
        description:
          'Atención automatizada con modelos de lenguaje que pasa a un equipo humano cuando hace falta: panel en tiempo real, tickets, campañas y métricas.'
      },
      en: {
        title: 'WhatsApp chatbots and AI',
        description:
          'Automated support with language models that hands over to a human team when needed: real-time dashboard, tickets, campaigns and metrics.'
      }
    }
  },
  {
    icon: 'lucide:layout-dashboard',
    projects: ['sat-ecci', 'medical-qr', 'transcriptor'],
    technologies: ['React', 'Nest.js', 'PostgreSQL'],
    locales: {
      es: {
        title: 'Plataformas web a medida',
        description:
          'Aplicaciones internas y productos SaaS de punta a punta: modelo de datos, API, interfaz, autenticación y roles, pensados para crecer.'
      },
      en: {
        title: 'Custom web platforms',
        description:
          'Internal tools and SaaS products end to end: data model, API, interface, authentication and roles, built to grow.'
      }
    }
  },
  {
    icon: 'lucide:shopping-bag',
    projects: ['mangalianza', 'biosuministros', 'mangaline-shop'],
    technologies: ['Laravel', 'Vue.js', 'Shopify'],
    locales: {
      es: {
        title: 'E-commerce e integraciones',
        description:
          'Tiendas a medida cuando Shopify o WooCommerce se quedan cortos, y automatización de inventario, facturación y pedidos entre sistemas.'
      },
      en: {
        title: 'E-commerce and integrations',
        description:
          'Custom stores when Shopify or WooCommerce fall short, and automation of stock, billing and orders across systems.'
      }
    }
  },
  {
    icon: 'lucide:cloud-cog',
    projects: ['chatbot-ecci', 'sat-ecci', 'led-panels'],
    technologies: ['AWS', 'Terraform', 'Docker'],
    locales: {
      es: {
        title: 'Arquitectura cloud y DevOps',
        description:
          'Infraestructura como código en AWS, monorepos, CI/CD y despliegues con Docker, con costos y operación bajo control.'
      },
      en: {
        title: 'Cloud architecture and DevOps',
        description:
          'Infrastructure as code on AWS, monorepos, CI/CD and Docker deployments, with costs and operations under control.'
      }
    }
  }
]
