# HOW Help On Wheels — static demo

Mobile-first static demo of HOW: vehicle video tutorials and driving information sheets for rental customers, in Italian, English, Spanish, French, German and Portuguese. No backend, no database, no third-party requests at runtime.

## Commands

| What | Command |
|---|---|
| Install | `pnpm install` |
| Development | `pnpm dev` → http://localhost:3000 |
| Static build | `pnpm generate` → `.output/public` |
| Preview the build | `pnpm preview` → http://localhost:47817 |
| Lint / typecheck / unit tests | `pnpm lint` · `pnpm typecheck` · `pnpm test` |
| E2E (builds first) | `pnpm test:e2e` |
| E2E against Docker | `BASE_URL=http://127.0.0.1:8080 pnpm exec playwright test` |
| Docker | `docker compose up --build -d` → http://localhost:8080 |
| Stop Docker | `docker compose down` |

First e2e run only: `pnpm exec playwright install chromium firefox webkit`. Set `HOW_DEMO_PORT` to publish Docker on another port.

## Routes

| Screen | Route |
|---|---|
| Entry (detects the language) | `/` |
| Language selection | `/{locale}` |
| Disclaimer | `/{locale}/welcome` |
| Home | `/{locale}/home` |
| Videos | `/{locale}/videos`, `/{locale}/videos/{slug}` |
| Information sheets | `/{locale}/guides`, `/{locale}/guides/{slug}` |
| Partner space | `/{locale}/partner` |
| QR scanner | `/{locale}/scan` |
| Direct QR arrival, no camera | `/q/demo` or `/{locale}/q/demo` |

`locale` is one of `it en es fr de pt`.

**Reset the demo:** Partner space → *Restart the demo* (or remove `how-demo:locale` from localStorage).

## Presenting

- The camera only works in a secure context: `https://` or `http://localhost`. Opening the demo from a phone over plain `http://<lan-ip>` shows the scanner fallback; use **Open demo** or `/q/demo`.
- Any QR code opens the same BYD ATTO 2 experience. Payloads are not read, stored or sent anywhere.
- If a file in `public/media/videos/` is missing or cannot play, that screen falls back to a simulated player on the poster.

## Architecture

```text
app/domain/         types and pure logic (locale, player, QR). No Vue.
app/repositories/   implementations of ContentRepository
app/data/demo/      static fixtures and per-locale editorial content
app/plugins/        the one place where the content adapter is chosen
app/composables/    locale, content, player and scanner state
app/components/     ui/ primitives, how/ product components
app/pages/          screens under the [locale] route segment
i18n/locales/       interface strings
public/             icons, posters, photos, videos
tests/              Vitest unit tests, Playwright journeys
design/             Figma reference material (not shipped)
```

## Connecting the backend later

1. Implement `ContentRepository` (`app/domain/content.ts`) against the API and provide it in `app/plugins/content.ts`. Pages and components do not change.
2. Replace `resolveDemoQr` in `app/domain/qr.ts` with a resolver that calls the backend with the scanned code.
3. Return Cloudflare Stream URLs from the adapter as `VideoItem.src` (HLS needs a player adapter in `app/composables/usePlayer.ts` for browsers without native HLS).
4. Move from prerendering to SSR or client rendering for tenant- and vehicle-specific routes; the slug unions in `app/domain/slugs.ts` become plain strings.
