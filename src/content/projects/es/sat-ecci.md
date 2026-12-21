---
highlights:
  - value: IA
    label: agente de intervención por WhatsApp
  - value: DDD
    label: monolito modular
  - value: '2026'
    label: en desarrollo
---

SAT-ECCI es el sistema de alertas tempranas de la Universidad ECCI para prevenir la deserción estudiantil. Identifica a tiempo a estudiantes, cursos y profesores con señales de riesgo y, sobre esas señales, activa intervenciones con trazabilidad completa de cada caso.

## Qué incluye

- **Motor de riesgo** que cruza las notas por corte, la asistencia y la actividad en Moodle con los datos académicos de la universidad.
- **Intervenciones automáticas**: un agente de IA que conversa con el estudiante por WhatsApp y, más adelante, por voz.
- **Intervenciones humanas** por los mismos canales y en citas, con una bandeja compartida.
- **Acompañamiento entre pares**: tutorías y plan padrino.
- **Tableros** por jerarquía institucional, **reglas y playbooks** configurables y **encuestas**.

## Mi rol

Diseño la arquitectura funcional y técnica, el modelo de datos y el plan de entrega, y desarrollo la plataforma.

## Arquitectura

- **Monolito modular con DDD**: un servidor NestJS desplegado en dos roles (API y worker), con un módulo por contexto delimitado y fronteras estrictas.
- **Eventos de dominio con outbox** en la misma transacción, y un CQRS ligero para las consultas de los tableros.
- **Capas anticorrupción** para cada sistema externo: el sistema académico, Moodle, WhatsApp, voz, Google, correo y el modelo de lenguaje.
- **PostgreSQL con un esquema por contexto**, campos sensibles cifrados con AWS KMS y Redis para las colas.
- **Protección de datos**: los datos de los estudiantes están protegidos por la Ley 1581 de 2012, por eso la plataforma solo es accesible para el personal con cuenta institucional.
