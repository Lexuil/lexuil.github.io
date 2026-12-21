---
highlights:
  - value: 16×16
    label: LEDs por matriz
  - value: '64'
    label: cuadros por animación
  - value: Tiempo real
    label: dibujo en vivo por WebSockets
---

LED Panels permite mandar luz a otra persona, esté donde esté. Cada quien tiene una matriz de 16×16 LEDs en casa, y desde la web se dibuja, se anima y se envía a la matriz de la otra persona. Es un proyecto de hardware y software de punta a punta.

## Qué incluye

- **Editor de pixel art** con lápiz, borrador, relleno, gotero, simetría en espejo y reemplazo de colores, con una vista que muestra los colores tal como los verá la matriz.
- **Animaciones** de hasta 64 cuadros, con papel cebolla, velocidad configurable y efectos listos para usar.
- **Importar imágenes**, sprite sheets y GIF animados, ajustados a 16×16.
- **Dibujo en vivo**: cada trazo aparece en la matriz de la otra persona mientras se dibuja.
- **Programación**: un diseño puede aparecer más tarde en la zona horaria de la otra persona.
- **Gestión de matrices**: brillo, Wi-Fi, actualizaciones del firmware, y un centro de ayuda en inglés y español.

## Mi rol

Soy el autor: la aplicación web, la API, el firmware de la ESP32 y el montaje del hardware.

## Arquitectura

- **Web en React con Vite**, instalable como PWA, con TanStack Router, Query y Form.
- **API en Bun con Hono** y WebSockets nativos, que conecta a la vez navegadores y matrices.
- **PostgreSQL con Drizzle** para los datos y **Redis** para la difusión entre conexiones y la presencia en línea.
- **Firmware para ESP32** con PlatformIO, FastLED y configuración del Wi-Fi desde el celular.
- **Despliegue en Vercel y Dokploy** detrás de Cloudflare, y acceso por invitación con Google.
