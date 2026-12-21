---
highlights:
  - value: '4'
    label: formatos de descarga
  - value: Voces
    label: separadas por persona
  - value: '0'
    label: audios guardados en el servidor
---

Transcriptor convierte una grabación en un texto que indica quién habla y en qué momento. Está pensado para entrevistas, reuniones y grupos focales: se sube el audio, se corrige el resultado y se descarga listo para usar. Hoy lo usa un equipo de investigación.

## Qué incluye

- **Transcripción con identificación de voces**: el texto se separa por persona y con marcas de tiempo.
- **Nombres para cada voz** y edición del texto mientras se escucha el audio.
- **Costo visible antes de empezar**, calculado con la duración del audio, y un acumulado del gasto.
- **Descarga en Word, PDF, texto plano o subtítulos.**
- **Historial en el navegador**: las transcripciones se guardan solo en el equipo de quien las hizo.
- **Ayuda paso a paso** dentro de la aplicación.

## Mi rol

Soy el autor: producto, interfaz, servidor, pruebas y despliegue.

## Decisiones técnicas

- **Servidor pequeño en Hono** que envía el audio al modelo de transcripción a través del AI SDK y no lo guarda.
- **Interfaz en React** con componentes de shadcn/ui y Tailwind, en claro y oscuro.
- **Exportación en el navegador**: los documentos de Word y PDF se generan del lado del cliente.
- **Modo de prueba sin costo** con respuestas grabadas, pruebas con Vitest y Playwright, y despliegue con Docker.
