---
highlights:
  - value: '1'
    label: sola dependencia
  - value: 100%
    label: tipado, de peticiones a webhooks
  - value: MIT
    label: open source en npm
---

Ws Cloud API es una librería de TypeScript para usar la WhatsApp Cloud API de Meta sin pelear con su documentación. Todo está tipado: las peticiones, las respuestas, los errores y los eventos de los webhooks. Nació de los chatbots que construyo y hoy está publicada en npm con documentación y un playground.

## Qué incluye

- **Mensajes** de texto, multimedia, ubicación, contactos y reacciones, e interactivos: botones, listas, carruseles, productos, plantillas y Flows.
- **Administración de la cuenta**: plantillas, Flows, números de teléfono, perfil de empresa, códigos QR, usuarios bloqueados y suscripciones de webhooks.
- **Webhooks** con verificación de la firma y una lista tipada de eventos, desde mensajes hasta alertas de la cuenta.
- **Errores que se pueden manejar**: los métodos devuelven un `Result` en lugar de lanzar excepciones, con un código y una categoría (por ejemplo, la ventana de 24 horas cerrada).
- **Documentación** completa, un **playground** en el navegador y una **skill para agentes de IA** que se instala con el paquete.

## Mi rol

Soy el autor y mantenedor desde 2024: diseño de la API pública, implementación, pruebas, documentación y publicación.

## Decisiones técnicas

- **Una sola dependencia** (`neverthrow`) y `fetch` nativo, así funciona en Node.js 22+, Bun y el navegador.
- **Validación opcional con esquemas**: si los datos no cumplen, no se envía nada a Meta.
- **Token como función** para rotarlo, `fromEnv()` para configurarlo desde el entorno y `request()` para llamar endpoints que la librería aún no cubre.
- **Monorepo con Turborepo**: la librería (empaquetada con Rollup y probada con Vitest), la documentación y el playground.
