<script setup lang="ts">
import { detectLocale, isLocale } from '~/domain/locale'
import { readStoredLocale } from '~/domain/localePreference'

const { t, setLocale } = useI18n()
onMounted(async () => {
  const fromPath = window.location.pathname.split('/')[1]
  await setLocale(isLocale(fromPath) ? fromPath : (readStoredLocale() ?? detectLocale(navigator.languages ?? [])))
})
const home = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="app-shell">
    <HowAppHeader />
    <main class="screen error">
      <h1>{{ t('error.title') }}</h1>
      <p>{{ t('error.text') }}</p>
      <UiAppButton @click="home">{{ t('error.action') }}</UiAppButton>
    </main>
  </div>
</template>

<style scoped>
.error { gap: 16px; padding-top: 48px; }
h1 { font-size: 28px; line-height: 34px; }
p { color: var(--how-color-text-secondary); margin-bottom: 16px; }
</style>
