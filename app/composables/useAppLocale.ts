import type { Locale } from '~/domain/locale'
import { detectLocale } from '~/domain/locale'
import { readStoredLocale, writeStoredLocale } from '~/domain/localePreference'

export function useAppLocale() {
  const route = useRoute()
  const router = useRouter()
  const { locale } = useI18n()

  const current = computed(() => locale.value as Locale)
  const localePath = (path = '') => `/${current.value}${path}`

  /** Explicit choice first, then browser detection, then English. Client-side only. */
  const preferredLocale = (): Locale => readStoredLocale() ?? detectLocale(navigator.languages ?? [])

  async function switchLocale(next: Locale) {
    writeStoredLocale(next)
    const rest = route.path.replace(/^\/[^/]+/, '')
    await router.replace({ path: `/${next}${rest}`, query: route.query, state: { ...history.state } })
  }

  return { current, localePath, preferredLocale, switchLocale }
}
