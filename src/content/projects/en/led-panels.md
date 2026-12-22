---
highlights:
  - value: 16×16
    label: LEDs per matrix
  - value: '64'
    label: frames per animation
  - value: Real time
    label: live drawing over WebSockets
---

LED Panels lets you send light to someone else, wherever they live. Each person has a 16×16 LED matrix at home, and from the web you draw, animate and send to the other person's matrix. It's an end-to-end hardware and software project.

## What's included

- **Pixel art editor** with pencil, eraser, fill, eyedropper, mirror symmetry and color replacement, plus a view that shows colors as the matrix will.
- **Animations** of up to 64 frames, with onion skin, adjustable speed and ready-made effects.
- **Import images**, sprite sheets and animated GIFs, fitted to 16×16.
- **Live drawing**: every stroke appears on the other person's matrix as you draw.
- **Scheduling**: a design can appear later, in the other person's time zone.
- **Matrix management**: brightness, Wi-Fi, firmware updates, and a help center in English and Spanish.

## My role

I'm the author: the web app, the API, the ESP32 firmware and the hardware build.

## Architecture

- **React web app with Vite**, installable as a PWA, with TanStack Router, Query and Form.
- **Bun API with Hono** and native WebSockets that connects browsers and matrices at the same time.
- **PostgreSQL with Drizzle** for data and **Redis** for fan-out across connections and online presence.
- **ESP32 firmware** with PlatformIO, FastLED and Wi-Fi setup from the phone.
- **Deployed on Vercel and Dokploy** behind Cloudflare, with invite-only Google sign-in.
