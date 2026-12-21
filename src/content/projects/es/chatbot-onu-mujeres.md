---
highlights:
  - value: Líder
    label: de desarrollo
  - value: AWS
    label: Lex, Lambda y DynamoDB
  - value: CI/CD
    label: ambientes de desarrollo y producción
---

Un chatbot de WhatsApp para ONU Mujeres y el Departamento Nacional de Planeación (DNP) de Colombia, que acerca a la ciudadanía la información de los presupuestos para la igualdad de género. Se desarrolló desde la Universidad ECCI con el apoyo del Gobierno de Canadá.

## Qué incluye

- **Chatbot en WhatsApp** que guía a la persona por la información de los presupuestos y responde sus preguntas.
- **Gráficas de estadísticas generadas al vuelo** y enviadas en la conversación.
- **Plataforma web** con panel de analítica del uso del chatbot, gestión del bot y permisos por rol.
- **Documentación técnica** del sistema.

## Mi rol

Lideré el desarrollo: arquitectura, implementación del bot y de la plataforma, infraestructura y despliegue.

## Arquitectura

- **AWS Lex** para entender las preguntas y **Lambda** para resolverlas, con las respuestas escritas como plantillas doT.
- **Plataforma en Next.js con tRPC**, React Query, tablas con TanStack Table y permisos con CASL.
- **DynamoDB y S3** para los datos y los archivos, e **infraestructura con Terraform**.
- **GitHub Actions** para el lint en cada PR y el despliegue a los ambientes de desarrollo y producción, más **pruebas de carga**.
