---
highlights:
  - value: '2022'
    label: en producción desde
  - value: '2'
    label: países, Colombia y Perú
  - value: Full stack
    label: producto, backend e infraestructura
---

Mangalianza es una distribuidora de manga en español con presencia en Colombia y Perú. Su tienda en línea es un motor de e-commerce hecho a medida: no depende de Shopify ni de WooCommerce, así que el catálogo, las preventas y los medios de pago se adaptan exactamente a cómo trabaja la distribuidora.

## Qué incluye

- **Catálogo por ediciones y tomos**: cada serie puede tener varias ediciones (por editorial, país o formato) y cada edición sus tomos, con disponibilidad, reservas y preventas.
- **Búsqueda instantánea** con Typesense, y filtros por disponibilidad, formato (manga, manhwa, novela, artbook…), demografía y editorial.
- **Franquicias y autores**: páginas que agrupan la serie principal con sus secuelas y spin-offs, y todas las obras de cada autor.
- **Carrito y pagos** con varias pasarelas, incluido pago a cuotas.
- **Panel de administración** para gestionar el catálogo, los precios, el inventario y los pedidos.
- **Tema claro y oscuro**, y temporadas especiales como la de Navidad.

## Mi rol

Soy el único desarrollador del proyecto desde 2022: diseño de la experiencia, backend, frontend, infraestructura y despliegue. La primera versión fue un motor en Laravel y Vue.js; la actual la reescribí sobre Laravel 13 con Inertia, Vue 3, Nuxt UI y Tailwind 4.

## Decisiones técnicas

- **Laravel + Inertia** para tener un monolito sencillo de operar, con la experiencia de una SPA en Vue sin mantener una API aparte.
- **Typesense** mediante Laravel Scout para que la búsqueda responda mientras se escribe, aun con miles de tomos.
- **Redis**, **almacenamiento compatible con S3** para las portadas y **Resend** para los correos transaccionales.
- **Docker y Coolify** para desplegar y orquestar los servidores, con **Cloudflare** delante como CDN y protección.
