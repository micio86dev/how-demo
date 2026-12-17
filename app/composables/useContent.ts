import type { ContentRepository } from '~/domain/content'
import type { Locale } from '~/domain/locale'

export async function useContent<T>(
  key: string,
  query: (repository: ContentRepository, locale: Locale) => Promise<T>,
) {
  const { $content } = useNuxtApp()
  const { current } = useAppLocale()
  const { data } = await useAsyncData(
    () => `${key}:${current.value}`,
    () => query($content as ContentRepository, current.value),
    { watch: [current] },
  )
  return data
}
