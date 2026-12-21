---
highlights:
  - value: 1 escaneo
    label: para ver la ficha completa
  - value: '2'
    label: roles, administración y personal
  - value: $0
    label: de infraestructura (Cloudflare)
---

Medical QR está pensado para un centro de cuidado de adultos mayores. Cada residente tiene una ficha de identificación que el personal consulta escaneando un código QR impreso: foto, documento, EPS, diagnóstico, medicamentos y contactos de emergencia, a un escaneo de distancia.

## Qué incluye

- **Ficha del residente** con foto, documento, edad, habitación, EPS y diagnóstico.
- **Medicamentos por comida**: desayuno, almuerzo y cena, con su dosis.
- **Contactos de emergencia** médica y familiar que se llaman con un toque.
- **Observaciones especiales** destacadas, como alergias u oxígeno nocturno.
- **Código QR imprimible** por residente y **escáner** desde la cámara del celular.
- **Roles**: el personal solo consulta y la administración edita.

## Mi rol

Soy el autor: diseño, frontend, backend, base de datos y despliegue.

## Arquitectura

- **Un Worker de Cloudflare** sirve a la vez la API en Elysia y la SPA, con la base de datos en D1 y Drizzle ORM.
- **React 19** con TanStack Router y Query, y Tailwind 4, diseñado primero para el celular.
- **Better Auth** para la autenticación y **contextos delimitados (DDD)** en el backend.
- Corre en el **plan gratuito de Cloudflare**. Las capturas usan datos ficticios.
