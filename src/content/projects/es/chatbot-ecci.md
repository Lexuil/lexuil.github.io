---
highlights:
  - value: 16k+
    label: conversaciones al mes
  - value: '3'
    label: generaciones de la plataforma
  - value: 10+
    label: aplicaciones en un monorepo
---

La Universidad ECCI atiende a sus estudiantes y aspirantes por WhatsApp. Esta plataforma omnicanal combina un chatbot con IA, que responde las consultas frecuentes, con un equipo de agentes humanos que toma la conversación cuando hace falta. Hoy gestiona más de 16 mil conversaciones al mes.

## Qué incluye

- **Chatbot en WhatsApp** con AWS Lex, funciones Lambda y modelos de lenguaje a través de AWS Bedrock.
- **Panel de administración** en tiempo real: tickets, transferencias entre agentes y áreas, e historial de cada caso.
- **Aplicación para agentes** y un **CRM** para dar seguimiento a estudiantes y aspirantes.
- **Widget de chat embebible** para los sitios web de la universidad.
- **Formulario de inscripción**, un bot de **apoyo emocional** y un **servidor MCP para Moodle** que da a los agentes de IA acceso al campus virtual.
- **Documentación** técnica y de usuario, y **pruebas de carga**.

## Mi rol

Trabajo en la plataforma desde 2023 como desarrollador full stack y la he llevado por tres generaciones: una primera versión con React, Express y MongoDB sobre IBM Cloud (2023), una segunda con Next.js (2024) y la actual, un monorepo sobre AWS (2025 en adelante).

## Arquitectura

- **Monorepo con Turborepo y Bun**: más de diez aplicaciones y paquetes compartidos de tipos, contratos de API, componentes de UI y plantillas de mensajes.
- **Backend en NestJS 11 con Fastify**, contratos con ts-rest, colas con BullMQ y documentación OpenAPI generada.
- **Panel en Next.js 16 con tRPC 11**, Better Auth y Socket.io para la comunicación en tiempo real.
- **Datos en PostgreSQL** con Drizzle ORM, Redis y DynamoDB.
- **Infraestructura como código** con Terraform y SST: Lambda, ECS, ECR, S3 y Lex.
