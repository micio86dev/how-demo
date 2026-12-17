import { isLocale } from '~/domain/locale'

export default defineNuxtRouteMiddleware(async (to) => {
  const param = to.params.locale
  if (param === undefined) return
  if (!isLocale(param)) return abortNavigation(createError({ statusCode: 404 }))

  const { $i18n } = useNuxtApp()
  if ($i18n.locale.value !== param) await $i18n.setLocale(param)
})
