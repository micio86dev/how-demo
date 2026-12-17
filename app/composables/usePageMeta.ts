import { LOCALE_META } from '~/domain/locale'

export function usePageMeta(title: () => string | undefined) {
  const { t } = useI18n()
  const { current } = useAppLocale()
  useHead({ htmlAttrs: { lang: () => LOCALE_META[current.value].language, dir: 'ltr' } })
  useSeoMeta({
    title: () => (title() ? `${title()} · HOW` : t('meta.title')),
    description: () => t('home.videos.text'),
    ogTitle: () => title() ?? t('meta.title'),
    ogLocale: () => LOCALE_META[current.value].language.replace('-', '_'),
  })
}
