---
highlights:
  - value: '3'
    label: automated processes
  - value: Shopify
    label: store integration
---

Biosuministros sells online with Shopify, but stock, billing and order picking were done by hand. I built an internal dashboard that automates those three processes.

## What's included

- **Stock**: updates Shopify's inventory from the company's own stock.
- **Billing**: generates the files that are loaded into the billing system.
- **Orders**: shows each order with where its products are in the warehouse.

## My role

Full stack developer: I mapped the process with the team, designed the dashboard, and built and deployed it.

## Technical decisions

- **Nuxt** for the dashboard and its server functions, deployed on **Cloudflare**.
- **Shopify API** to read orders and update stock.
