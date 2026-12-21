---
highlights:
  - value: '3'
    label: roles, from reception to mechanic
  - value: PDF
    label: service order signed by the customer
  - value: CI
    label: API tests per role on every change
---

KTECH Motor Agency is a workshop in Bogotá that specializes in automotive electronics: scanner diagnostics, repair of engine computers (ECU) and modules, sensors and electrical systems, plus general mechanics. The project brings together its website and the CRM the workshop uses to track every car from arrival to delivery.

## What's included

- **Website** with the services, the work process, FAQ and WhatsApp contact, with custom animations: a car computer whose traces draw and carry signals, and a sensor signal on an oscilloscope.
- **Booking from the website**: customers request an appointment and the request lands in the CRM to be confirmed.
- **Service orders** with the vehicle check-in (checklist, fuel, mileage and photos), authorizations, the customer's signature, work, parts and payments, generated as Letter-size PDFs.
- **Quotes** that become service orders once approved.
- **Customers and vehicles**, an appointments **calendar** and a home **dashboard**.
- **Roles**: admin, reception and mechanics. A mechanic only sees the orders assigned to them and never the amounts.

## My role

I'm the project's developer: website and CRM design, data model, API, tests and deployment.

## Architecture

- **Nuxt 4 with Nuxt UI and Tailwind 4**: the website is prerendered and the CRM runs in the same app.
- **PostgreSQL with Drizzle** for data and an **S3-compatible bucket** for photos, attachments and PDFs.
- **Zod validation** shared by client and server, and **role permissions** enforced in the API and the interface.
- **Google sign-in** (Better Auth), only for invited emails.
- **PDFs with Puppeteer**, rendering the same sheet shown on screen.
- **Vitest tests**: unit tests, and API tests against the production build with a throwaway database that check each role's permissions. They run in CI on every change.
- **Deployed on Vercel.**
