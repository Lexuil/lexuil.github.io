---
highlights:
  - value: '3'
    label: roles, de recepción a mecánico
  - value: PDF
    label: orden de servicio firmada por el cliente
  - value: CI
    label: pruebas de la API por rol en cada cambio
---

KTECH Motor Agency es un taller en Bogotá especializado en electrónica automotriz: diagnóstico con escáner, reparación de computadoras (ECU) y módulos, sensores y sistemas eléctricos, además de la mecánica general. El proyecto reúne su sitio web y el CRM con el que el taller lleva cada carro desde que llega hasta que se entrega.

## Qué incluye

- **Sitio web** con los servicios, el proceso de trabajo, preguntas frecuentes y contacto por WhatsApp, con animaciones propias: una computadora del carro cuyas pistas se dibujan y llevan señales, y la señal de un sensor en un osciloscopio.
- **Citas desde la página**: el cliente pide su cita y la solicitud llega al CRM para confirmarla.
- **Órdenes de servicio** con la recepción del vehículo (lista de chequeo, combustible, kilometraje y fotos), autorizaciones, firma del cliente, trabajos, repuestos y pagos, que se generan como PDF en tamaño carta.
- **Cotizaciones** que se convierten en orden de servicio al aprobarse.
- **Clientes y vehículos**, **agenda** de citas y un **tablero** de inicio.
- **Roles**: administración, recepción y mecánicos. Un mecánico solo ve las órdenes asignadas y nunca los valores.

## Mi rol

Soy el desarrollador del proyecto: diseño del sitio y del CRM, modelo de datos, API, pruebas y despliegue.

## Arquitectura

- **Nuxt 4 con Nuxt UI y Tailwind 4**: el sitio se prerenderiza y el CRM corre en la misma aplicación.
- **PostgreSQL con Drizzle** para los datos y un **bucket compatible con S3** para las fotos, los adjuntos y los PDF.
- **Validación con Zod** compartida entre el cliente y el servidor, y **permisos por rol** que se aplican en la API y en la interfaz.
- **Inicio de sesión con Google** (Better Auth) solo para correos invitados.
- **PDF con Puppeteer**, que renderiza la misma hoja que se ve en pantalla.
- **Pruebas con Vitest**: unitarias, y de la API contra la versión de producción con una base de datos desechable, que revisan los permisos de cada rol. Se ejecutan en CI en cada cambio.
- **Despliegue en Vercel.**
