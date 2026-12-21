---
highlights:
  - value: 1 scan
    label: to open the full record
  - value: '2'
    label: roles, admin and staff
  - value: $0
    label: infrastructure (Cloudflare)
---

Medical QR is built for an elderly care center. Each resident has an identification record that staff open by scanning a printed QR code: photo, ID, health insurer, diagnosis, medication and emergency contacts, one scan away.

## What's included

- **Resident record** with photo, ID, age, room, health insurer and diagnosis.
- **Medication by meal**: breakfast, lunch and dinner, with the dose.
- **Medical and family emergency contacts** you call with one tap.
- **Special notes** highlighted, such as allergies or oxygen at night.
- **Printable QR code** for each resident and a **scanner** using the phone's camera.
- **Roles**: staff can only read and admins edit.

## My role

I'm the author: design, frontend, backend, database and deployment.

## Architecture

- **One Cloudflare Worker** serves both the Elysia API and the SPA, with the database on D1 and Drizzle ORM.
- **React 19** with TanStack Router and Query, and Tailwind 4, designed phone-first.
- **Better Auth** for authentication and **bounded contexts (DDD)** in the backend.
- Runs on **Cloudflare's free plan**. The screenshots use fictional data.
