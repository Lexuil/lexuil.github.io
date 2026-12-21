import type { Locales } from '@/types/locales'
import type { ProjectCategory, ProjectStatus } from '@/types/project'

type NavItem = {
  label: string
  href: string
}

type SectionTexts = {
  hero: {
    greeting: string
    downloadCv: string
    socialAriaLabels: {
      downloadCv: string
      github: string
      linkedin: string
      email: string
    }
  }
  navigation: {
    items: NavItem[]
    toggleMenuAriaLabel: string
  }
  themeToggle: {
    toLight: string
    toDark: string
  }
  sectionHeadings: {
    experience: string
    projects: string
    skills: string
  }
  experienceItem: {
    present: string
    activeStatus: string
  }
  projectCard: {
    viewProject: string
    details: string
    viewDetails: (title: string) => string
    featuredProject: string
    moreProjects: string
    all: string
    filterAriaLabel: string
    privateCode: string
    categories: Record<ProjectCategory, string>
    status: Record<ProjectStatus, string>
    links: {
      code: string
      live: string
      docs: string
      npm: string
      whatsapp: string
    }
    screenshotAlt: (title: string) => string
    mobileScreenshotAlt: (title: string) => string
    linkAriaLabel: (link: string, title: string) => string
  }
  projectPage: {
    backToProjects: string
    stack: string
    role: string
    period: string
    links: string
    gallery: string
    mobileView: string
    previous: string
    next: string
    openImage: (caption: string) => string
    closeGallery: string
    previousImage: string
    nextImage: string
    imageCount: (current: number | string, total: number | string) => string
    metaTitle: (title: string) => string
  }
  footer: {
    title: string
    description: string
    builtWithAstro: string
  }
}

export const sectionTexts: Record<Locales, SectionTexts> = {
  en: {
    hero: {
      greeting: 'Hi, I am',
      downloadCv: 'Download CV',
      socialAriaLabels: {
        downloadCv: 'Download CV (PDF)',
        github: 'GitHub',
        linkedin: 'LinkedIn',
        email: 'Email'
      }
    },
    navigation: {
      items: [
        { label: 'About', href: '#about' },
        { label: 'Experience', href: '#experience' },
        { label: 'Projects', href: '#projects' },
        { label: 'Skills', href: '#skills' }
      ],
      toggleMenuAriaLabel: 'Toggle menu'
    },
    themeToggle: {
      toLight: 'Switch to light theme',
      toDark: 'Switch to dark theme'
    },
    sectionHeadings: {
      experience: 'Experience',
      projects: 'Selected Work',
      skills: 'Technologies'
    },
    experienceItem: {
      present: 'Present',
      activeStatus: 'Active'
    },
    projectCard: {
      viewProject: 'View Project',
      details: 'Details',
      viewDetails: (title) => `View ${title} details`,
      featuredProject: 'FEATURED PROJECT',
      moreProjects: 'More projects',
      all: 'All',
      filterAriaLabel: 'Filter projects by category',
      privateCode: 'Private code',
      categories: {
        'open-source': 'Open source',
        personal: 'Personal',
        client: 'Client',
        institutional: 'Institutional'
      },
      status: {
        live: 'Active',
        'in-development': 'In development',
        offline: 'Offline'
      },
      links: {
        code: 'Code',
        live: 'Live',
        docs: 'Docs',
        npm: 'npm',
        whatsapp: 'WhatsApp'
      },
      screenshotAlt: (title) => `${title} screenshot`,
      mobileScreenshotAlt: (title) => `${title} mobile screenshot`,
      linkAriaLabel: (link, title) => `${link}: ${title}`
    },
    projectPage: {
      backToProjects: 'All projects',
      stack: 'Stack',
      role: 'Role',
      period: 'Period',
      links: 'Links',
      gallery: 'Gallery',
      mobileView: 'Mobile view',
      previous: 'Previous project',
      next: 'Next project',
      openImage: (caption) => `Open image: ${caption}`,
      closeGallery: 'Close gallery',
      previousImage: 'Previous image',
      nextImage: 'Next image',
      imageCount: (current, total) => `${current} of ${total}`,
      metaTitle: (title) => `${title} | Oscar Umaña`
    },
    footer: {
      title: "Let's work together",
      description:
        "I'm currently open to new opportunities. Whether you have a project in mind or just want to connect, feel free to reach out.",
      builtWithAstro: 'Built with Astro 🚀'
    }
  },
  es: {
    hero: {
      greeting: 'Hola, soy',
      downloadCv: 'Descargar CV',
      socialAriaLabels: {
        downloadCv: 'Descargar CV (PDF)',
        github: 'GitHub',
        linkedin: 'LinkedIn',
        email: 'Correo'
      }
    },
    navigation: {
      items: [
        { label: 'Acerca', href: '#about' },
        { label: 'Experiencia', href: '#experience' },
        { label: 'Proyectos', href: '#projects' },
        { label: 'Habilidades', href: '#skills' }
      ],
      toggleMenuAriaLabel: 'Alternar menú'
    },
    themeToggle: {
      toLight: 'Cambiar a tema claro',
      toDark: 'Cambiar a tema oscuro'
    },
    sectionHeadings: {
      experience: 'Experiencia',
      projects: 'Proyectos destacados',
      skills: 'Tecnologías'
    },
    experienceItem: {
      present: 'Actualidad',
      activeStatus: 'Activo'
    },
    projectCard: {
      viewProject: 'Ver proyecto',
      details: 'Ver detalles',
      viewDetails: (title) => `Ver detalles de ${title}`,
      featuredProject: 'PROYECTO DESTACADO',
      moreProjects: 'Más proyectos',
      all: 'Todos',
      filterAriaLabel: 'Filtrar proyectos por categoría',
      privateCode: 'Código privado',
      categories: {
        'open-source': 'Open source',
        personal: 'Personal',
        client: 'Cliente',
        institutional: 'Institucional'
      },
      status: {
        live: 'Activo',
        'in-development': 'En desarrollo',
        offline: 'Fuera de línea'
      },
      links: {
        code: 'Código',
        live: 'Demo',
        docs: 'Docs',
        npm: 'npm',
        whatsapp: 'WhatsApp'
      },
      screenshotAlt: (title) => `captura de ${title}`,
      mobileScreenshotAlt: (title) => `captura móvil de ${title}`,
      linkAriaLabel: (link, title) => `${link}: ${title}`
    },
    projectPage: {
      backToProjects: 'Todos los proyectos',
      stack: 'Stack',
      role: 'Rol',
      period: 'Periodo',
      links: 'Enlaces',
      gallery: 'Galería',
      mobileView: 'Vista móvil',
      previous: 'Proyecto anterior',
      next: 'Proyecto siguiente',
      openImage: (caption) => `Abrir imagen: ${caption}`,
      closeGallery: 'Cerrar galería',
      previousImage: 'Imagen anterior',
      nextImage: 'Imagen siguiente',
      imageCount: (current, total) => `${current} de ${total}`,
      metaTitle: (title) => `${title} | Oscar Umaña`
    },
    footer: {
      title: 'Trabajemos juntos',
      description:
        'Ahora mismo estoy abierto a nuevas oportunidades. Si tienes un proyecto en mente o simplemente quieres conectar, escríbeme con confianza.',
      builtWithAstro: 'Hecho con Astro 🚀'
    }
  }
}
