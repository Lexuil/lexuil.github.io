---
highlights:
  - value: En vivo
    label: resultado mientras se escribe
  - value: Auto
    label: detección de variables
  - value: Open source
    label: MIT
---

Las plantillas de mensajes de los chatbots en los que trabajo están escritas con doT.js. Probarlas era lento: había que desplegar o escribir datos de prueba a mano. doT.js Editor es la herramienta que hice para escribirlas y probarlas en el navegador.

## Qué incluye

- **Editor con resaltado de la sintaxis de doT**, basado en el editor de VS Code.
- **Detección automática de variables**: lee la plantilla y encuentra expresiones como `it.name` o `it.city`.
- **Formulario generado** con esas variables para probar distintos valores.
- **Resultado en vivo** de la plantilla mientras se escribe.
- **Tema claro y oscuro.**

## Mi rol

Soy el autor: diseño, desarrollo y despliegue.

## Decisiones técnicas

- **Vue 3 y TypeScript** con componentes de Nuxt UI.
- **Monaco** como editor y **Shiki** para el resaltado, con una gramática para doT.
- **Vite+** como cadena de herramientas.
