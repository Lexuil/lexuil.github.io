---
highlights:
  - value: Lead
    label: developer
  - value: AWS
    label: Lex, Lambda and DynamoDB
  - value: CI/CD
    label: development and production environments
---

A WhatsApp chatbot for UN Women and Colombia's National Planning Department (DNP) that brings gender-equality budget information to citizens. It was built at ECCI University with support from the Government of Canada.

## What's included

- **WhatsApp chatbot** that guides people through the budget information and answers their questions.
- **Statistics charts generated on the fly** and sent in the conversation.
- **Web platform** with an analytics dashboard of chatbot usage, bot management and role-based permissions.
- **Technical documentation** of the system.

## My role

I led development: architecture, the bot and platform implementation, infrastructure and deployment.

## Architecture

- **AWS Lex** to understand questions and **Lambda** to resolve them, with answers written as doT templates.
- **Next.js platform with tRPC**, React Query, TanStack Table and CASL permissions.
- **DynamoDB and S3** for data and files, and **infrastructure with Terraform**.
- **GitHub Actions** for linting every PR and deploying to development and production, plus **load tests**.
