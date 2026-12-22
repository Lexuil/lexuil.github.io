---
highlights:
  - value: Live
    label: result as you type
  - value: Auto
    label: variable detection
  - value: Open source
    label: MIT
---

The message templates of the chatbots I work on are written with doT.js. Testing them was slow: you had to deploy or write test data by hand. doT.js Editor is the tool I built to write and test them in the browser.

## What's included

- **Editor with doT syntax highlighting**, based on VS Code's editor.
- **Automatic variable detection**: it reads the template and finds expressions such as `it.name` or `it.city`.
- **A generated form** with those variables to try different values.
- **Live result** of the template as you type.
- **Light and dark themes.**

## My role

I'm the author: design, development and deployment.

## Technical decisions

- **Vue 3 and TypeScript** with Nuxt UI components.
- **Monaco** as the editor and **Shiki** for highlighting, with a grammar for doT.
- **Vite+** as the toolchain.
