---
highlights:
  - value: AI
    label: intervention agent on WhatsApp
  - value: DDD
    label: modular monolith
  - value: '2026'
    label: in development
---

SAT-ECCI is ECCI University's early-warning system to prevent student dropout. It spots students, courses and teachers with risk signals in time and, on top of those signals, triggers interventions with full traceability of every case.

## What's included

- **Risk engine** that combines grades per term, attendance and Moodle activity with the university's academic records.
- **Automated interventions**: an AI agent that talks to students on WhatsApp and, later on, by voice.
- **Human interventions** on the same channels and in appointments, with a shared inbox.
- **Peer support**: tutoring and mentoring programs.
- **Dashboards** by institutional hierarchy, configurable **rules and playbooks**, and **surveys**.

## My role

I design the functional and technical architecture, the data model and the delivery plan, and I build the platform.

## Architecture

- **Modular monolith with DDD**: one NestJS server deployed in two roles (API and worker), with a module per bounded context and strict boundaries.
- **Domain events with an outbox** in the same transaction, and lightweight CQRS for dashboard queries.
- **Anti-corruption layers** for every external system: the academic system, Moodle, WhatsApp, voice, Google, email and the language model.
- **PostgreSQL with one schema per context**, sensitive fields encrypted with AWS KMS, and Redis for queues.
- **Data protection**: student data is protected by Colombian law (Ley 1581 of 2012), so the platform is only open to staff with an institutional account.
