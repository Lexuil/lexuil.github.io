---
highlights:
  - value: '2022'
    label: in production since
  - value: '2'
    label: countries, Colombia and Peru
  - value: Full stack
    label: product, backend and infrastructure
---

Mangalianza is a Spanish-language manga distributor in Colombia and Peru. Its online store is a custom e-commerce engine: it doesn't depend on Shopify or WooCommerce, so the catalog, pre-orders and payment methods fit exactly how the distributor works.

## What's included

- **Catalog by editions and volumes**: each series can have several editions (by publisher, country or format) and each edition its volumes, with availability, reservations and pre-orders.
- **Instant search** with Typesense, plus filters by availability, format (manga, manhwa, novel, artbook…), demographic and publisher.
- **Franchises and authors**: pages that group the main series with its sequels and spin-offs, and every work by each author.
- **Cart and payments** with several gateways, including paying in installments.
- **Admin panel** to manage the catalog, prices, stock and orders.
- **Light and dark themes**, and seasonal looks such as Christmas.

## My role

I've been the only developer since 2022: experience design, backend, frontend, infrastructure and deployment. The first version was a Laravel and Vue.js engine; I rewrote the current one on Laravel 13 with Inertia, Vue 3, Nuxt UI and Tailwind 4.

## Technical decisions

- **Laravel + Inertia** for a monolith that is simple to run, with the feel of a Vue SPA and no separate API to maintain.
- **Typesense** through Laravel Scout so search answers as you type, even with thousands of volumes.
- **Redis**, **S3-compatible storage** for the covers and **Resend** for transactional email.
- **Docker and Coolify** to deploy and orchestrate the servers, with **Cloudflare** in front as CDN and protection.
