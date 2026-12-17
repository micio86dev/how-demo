# Decisions log

- **Figma is authoritative for copy.** Video titles differ between the list and the detail screen (e.g. "Collegare il telefono" / "Connessione smartphone"); both are kept (`listTitle`, `title`).
- **Assets come from the Figma file** (SVG export of the whole section): logo, flags, icons, photos, posters. Nothing was redrawn. The pause and fullscreen glyphs do not exist in Figma and are minimal inline SVG.
- **Locale is a route segment** (`/de/home`) with i18n in `no_prefix` mode and a small middleware. A stored choice wins over browser detection; unsupported browsers get English.
- **Selected language** on the grid uses an accent border. Figma has no selected state.
- **QR entry** is a text link under the language grid, so the Figma homepage stays untouched.
- **Partner CTA** opens an in-app placeholder page, which also hosts the demo reset.
- **Fullscreen button** appears in the control bar only after playback starts, so the idle player matches Figma.
- **No captions yet**: there is no approved transcript. `VideoItem.captions` and the `<track>` rendering are ready.
- **Translations** (en, es, fr, de, pt) were written from the Italian source and have not been reviewed by native-speaking editors.
- **No service worker**: a stale build during a client presentation is worse than no offline support.
- **HTML is served `no-cache`**, hashed assets are immutable, media is cached for one hour.
- **CSP allows inline scripts** (Nuxt hydration payload) and `wasm-unsafe-eval` (self-hosted QR decoder fallback).
- **Font**: Inter Variable, self-hosted (OFL), the family used in Figma.
