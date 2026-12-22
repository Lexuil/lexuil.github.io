---
highlights:
  - value: 16k+
    label: conversations a month
  - value: '3'
    label: generations of the platform
  - value: 10+
    label: apps in one monorepo
---

ECCI University serves its students and applicants on WhatsApp. This omnichannel platform pairs an AI chatbot, which answers frequent questions, with a team of human agents who take over the conversation when needed. It now handles more than 16,000 conversations a month.

## What's included

- **WhatsApp chatbot** with AWS Lex, Lambda functions and language models through AWS Bedrock.
- **Real-time admin dashboard**: tickets, transfers between agents and areas, and the history of every case.
- **Agent app** and a **CRM** to follow up with students and applicants.
- **Embeddable chat widget** for the university's websites.
- **Enrollment form**, an **emotional support** bot and a **Moodle MCP server** that gives AI agents access to the virtual campus.
- Technical and user **documentation**, and **load tests**.

## My role

I've worked on the platform since 2023 as a full stack developer and taken it through three generations: a first version with React, Express and MongoDB on IBM Cloud (2023), a second one with Next.js (2024) and the current one, a monorepo on AWS (2025 onwards).

## Architecture

- **Turborepo and Bun monorepo**: more than ten apps plus shared packages for types, API contracts, UI components and message templates.
- **NestJS 11 backend on Fastify**, ts-rest contracts, BullMQ queues and generated OpenAPI docs.
- **Next.js 16 dashboard with tRPC 11**, Better Auth and Socket.io for real-time communication.
- **Data in PostgreSQL** with Drizzle ORM, Redis and DynamoDB.
- **Infrastructure as code** with Terraform and SST: Lambda, ECS, ECR, S3 and Lex.
