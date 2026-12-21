---
highlights:
  - value: '4'
    label: download formats
  - value: Speakers
    label: split by person
  - value: '0'
    label: recordings kept on the server
---

Transcriptor turns a recording into text that shows who speaks and when. It's built for interviews, meetings and focus groups: upload the audio, fix the result and download it ready to use. A research team uses it today.

## What's included

- **Transcription with speaker detection**: the text is split by person, with timestamps.
- **Names for each voice** and text editing while you listen to the audio.
- **Cost shown before starting**, based on the length of the audio, and a running total.
- **Download as Word, PDF, plain text or subtitles.**
- **History in the browser**: transcriptions are only kept on the computer of whoever made them.
- **Step-by-step help** inside the app.

## My role

I'm the author: product, interface, server, tests and deployment.

## Technical decisions

- **A small Hono server** that sends the audio to the transcription model through the AI SDK and doesn't keep it.
- **React interface** with shadcn/ui components and Tailwind, in light and dark.
- **Export in the browser**: Word and PDF documents are generated client-side.
- **Cost-free test mode** with recorded responses, tests with Vitest and Playwright, and Docker deployment.
