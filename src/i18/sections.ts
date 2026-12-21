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
    available: string
    contactCta: string
    seeProjects: string
    stats: { value: string; label: string }[]
    socialAriaLabels: {
      downloadCv: string
      github: string
      linkedin: string
      email: string
    }
  }
  navigation: {
    items: NavItem[]
    contact: string
    toggleMenuAriaLabel: string
  }
  languageSwitcher: {
    switchTo: Record<Locales, string>
  }
  themeToggle: {
    toLight: string
    toDark: string
  }
  pageEffects: {
    backToTop: string
    consoleGreeting: string
  }
  sectionHeadings: {
    experience: string
    projects: string
    services: string
    skills: string
  }
  services: {
    intro: string
    proof: string
  }
  skillsSection: {
    intro: string
    coreStack: string
    usedIn: (tech: string) => string
    noProjects: string
    showProjects: (tech: string) => string
  }
  experienceItem: {
    present: string
    activeStatus: string
    intro: string
    overviewLabel: string
    projects: string
    education: string
    graduated: string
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
    emailMe: string
    copyEmail: string
    copied: string
    downloadCv: string
    location: string
    builtWithAstro: string
  }
  notFound: {
    title: string
    description: string
    backHome: string
    seeProjects: string
  }
}

export const sectionTexts: Record<Locales, SectionTexts> = {
  en: {
    hero: {
      greeting: 'Hi, I am',
      downloadCv: 'Download CV',
      available: 'Available for new projects',
      contactCta: "Let's talk",
      seeProjects: 'See projects',
      stats: [
        { value: '3+', label: 'years building production software' },
        { value: '16k+', label: 'chatbot conversations a month' },
        { value: '1', label: 'open source library on npm' }
      ],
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
        { label: 'Projects', href: '#projects' },
        { label: 'Experience', href: '#experience' },
        { label: 'Services', href: '#services' },
        { label: 'Technologies', href: '#skills' }
      ],
      contact: 'Contact',
      toggleMenuAriaLabel: 'Toggle menu'
    },
    languageSwitcher: {
      switchTo: { en: 'Read in English', es: 'Leer en español' }
    },
    themeToggle: {
      toLight: 'Switch to light theme',
      toDark: 'Switch to dark theme'
    },
    pageEffects: {
      backToTop: 'Back to top',
      consoleGreeting:
        "Hi! If you're reading this, we probably speak the same language. Let's talk:"
    },
    sectionHeadings: {
      experience: 'Experience',
      projects: 'Selected Work',
      services: 'How I can help',
      skills: 'Technologies'
    },
    skillsSection: {
      intro:
        'The tools I work with every day. Pick one to see which projects in this portfolio use it.',
      coreStack: 'Core stack',
      usedIn: (tech) => `${tech} in`,
      noProjects: 'Part of my daily work; not in the public projects listed here.',
      showProjects: (tech) => `Show projects that use ${tech}`
    },
    services: {
      intro:
        'From the first idea to production: I design the architecture, build the product and keep it running. These are the kinds of projects where I add the most value.',
      proof: 'See it in'
    },
    experienceItem: {
      present: 'Present',
      activeStatus: 'Current',
      intro:
        'Companies and teams I have worked with. What I built for each one has its own page in the projects above.',
      overviewLabel: 'Experience by year',
      projects: 'Projects',
      education: 'Education',
      graduated: 'Graduated'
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
        "I'm currently open to new opportunities, full time or freelance. Tell me about your project or your team and I'll get back to you.",
      emailMe: 'Email me',
      copyEmail: 'Copy email address',
      copied: 'Copied',
      downloadCv: 'Download CV',
      location: 'Bogotá, Colombia · UTC−5 · Remote',
      builtWithAstro: 'Built with Astro 🚀'
    },
    notFound: {
      title: 'Page not found',
      description: "This page doesn't exist or was moved. The projects are still here.",
      backHome: 'Back home',
      seeProjects: 'See projects'
    }
  },
  es: {
    hero: {
      greeting: 'Hola, soy',
      downloadCv: 'Descargar CV',
      available: 'Disponible para nuevos proyectos',
      contactCta: 'Hablemos',
      seeProjects: 'Ver proyectos',
      stats: [
        { value: '3+', label: 'años construyendo software en producción' },
        { value: '16k+', label: 'conversaciones de chatbot al mes' },
        { value: '1', label: 'librería open source en npm' }
      ],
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
        { label: 'Proyectos', href: '#projects' },
        { label: 'Experiencia', href: '#experience' },
        { label: 'Servicios', href: '#services' },
        { label: 'Tecnologías', href: '#skills' }
      ],
      contact: 'Contacto',
      toggleMenuAriaLabel: 'Alternar menú'
    },
    languageSwitcher: {
      switchTo: { en: 'Read in English', es: 'Leer en español' }
    },
    pageEffects: {
      backToTop: 'Volver arriba',
      consoleGreeting: '¡Hola! Si estás leyendo esto, seguro hablamos el mismo idioma. Escríbeme:'
    },
    themeToggle: {
      toLight: 'Cambiar a tema claro',
      toDark: 'Cambiar a tema oscuro'
    },
    sectionHeadings: {
      experience: 'Experiencia',
      projects: 'Proyectos destacados',
      services: 'Cómo puedo ayudarte',
      skills: 'Tecnologías'
    },
    skillsSection: {
      intro:
        'Las herramientas con las que trabajo a diario. Elige una para ver qué proyectos de este portafolio la usan.',
      coreStack: 'Stack principal',
      usedIn: (tech) => `${tech} en`,
      noProjects: 'Parte de mi trabajo diario; no aparece en los proyectos públicos de aquí.',
      showProjects: (tech) => `Ver proyectos que usan ${tech}`
    },
    services: {
      intro:
        'De la idea a producción: diseño la arquitectura, construyo el producto y lo mantengo funcionando. Estos son los proyectos en los que más valor aporto.',
      proof: 'Míralo en'
    },
    experienceItem: {
      present: 'Hoy',
      activeStatus: 'Actual',
      intro:
        'Empresas y equipos con los que he trabajado. Lo que construí para cada uno tiene su propia página en los proyectos de arriba.',
      overviewLabel: 'Experiencia por año',
      projects: 'Proyectos',
      education: 'Educación',
      graduated: 'Graduado'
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
        'Estoy abierto a nuevas oportunidades, de tiempo completo o freelance. Cuéntame de tu proyecto o de tu equipo y te respondo.',
      emailMe: 'Escríbeme',
      copyEmail: 'Copiar correo',
      copied: 'Copiado',
      downloadCv: 'Descargar CV',
      location: 'Bogotá, Colombia · UTC−5 · Remoto',
      builtWithAstro: 'Hecho con Astro 🚀'
    },
    notFound: {
      title: 'Página no encontrada',
      description: 'Esta página no existe o cambió de lugar. Los proyectos siguen aquí.',
      backHome: 'Volver al inicio',
      seeProjects: 'Ver proyectos'
    }
  }
}
