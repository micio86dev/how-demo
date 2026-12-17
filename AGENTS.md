# Code Review Rules

Static Nuxt 4 + Vue 3 + TypeScript app. See `README.md` for architecture and commands.

## Architecture
- `app/domain/` holds types and pure logic and must not import Vue or Nuxt.
- Pages and components get content through the `ContentRepository` interface, never from fixtures.
- The content adapter is chosen only in `app/plugins/content.ts`.

## Vue and TypeScript
- Use `<script setup lang="ts">` with typed props and emits. No `any`.
- Interface strings live in `i18n/locales/`; editorial content in `app/data/demo/editorial/`. Every locale (it, en, es, fr, de, pt) stays complete.
- Design values come from `app/assets/css/tokens.css` where a token exists.

## Product constraints
- No third-party requests at runtime, no trackers.
- The camera starts only after an explicit user action and its tracks are stopped on exit.
- Scanned QR payloads are never stored or transmitted.
