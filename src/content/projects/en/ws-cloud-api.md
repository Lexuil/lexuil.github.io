---
highlights:
  - value: '1'
    label: single dependency
  - value: 100%
    label: typed, from requests to webhooks
  - value: MIT
    label: open source on npm
---

Ws Cloud API is a TypeScript library to use Meta's WhatsApp Cloud API without fighting its documentation. Everything is typed: requests, responses, errors and webhook events. It grew out of the chatbots I build and is now published on npm with documentation and a playground.

## What's included

- **Messages**: text, media, location, contacts and reactions, plus interactive ones: buttons, lists, carousels, products, templates and Flows.
- **Account management**: templates, Flows, phone numbers, business profile, QR codes, blocked users and webhook subscriptions.
- **Webhooks** with signature verification and a typed list of events, from messages to account alerts.
- **Errors you can act on**: methods return a `Result` instead of throwing, with a code and a category (for example, the 24-hour window being closed).
- Full **documentation**, an in-browser **playground** and an **AI agent skill** that ships with the package.

## My role

I've been the author and maintainer since 2024: public API design, implementation, tests, documentation and releases.

## Technical decisions

- **A single dependency** (`neverthrow`) and native `fetch`, so it runs on Node.js 22+, Bun and the browser.
- **Optional schema validation**: if the data doesn't match, nothing is sent to Meta.
- **Token as a function** to rotate it, `fromEnv()` to configure it from the environment and `request()` to call endpoints the library doesn't cover yet.
- **Turborepo monorepo**: the library (bundled with Rollup and tested with Vitest), the docs and the playground.
