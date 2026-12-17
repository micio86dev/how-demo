import { createStaticContentRepository } from '~/repositories/staticContentRepository'

export default defineNuxtPlugin(() => ({
  // Swap this adapter for an API-backed ContentRepository when the backend exists.
  provide: { content: createStaticContentRepository() },
}))
