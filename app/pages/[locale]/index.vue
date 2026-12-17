<script setup lang="ts">
import { LOCALES, LOCALE_META, detectLocale, type Locale } from '~/domain/locale'
import { readStoredLocale, writeStoredLocale } from '~/domain/localePreference'

usePageMeta(() => undefined)
const { current, localePath } = useAppLocale()

// Highlight the stored or detected language. Before hydration the route locale is the best guess.
const selected = ref<Locale>(current.value)
onMounted(() => {
  selected.value = readStoredLocale() ?? detectLocale(navigator.languages ?? [])
})

async function choose(locale: Locale) {
  writeStoredLocale(locale)
  await navigateTo(`/${locale}/welcome`)
}
</script>

<template>
  <div class="page">
  <HowAppHeader />
  <main class="screen">
    <p class="eyebrow lead">{{ $t('lang.eyebrow') }}</p>
    <h1>{{ $t('lang.title') }}</h1>
    <p class="subtitle">{{ $t('lang.subtitle') }}</p>
    <ul class="grid">
      <li v-for="code in LOCALES" :key="code">
        <button
          type="button"
          class="choice"
          :class="{ selected: code === selected }"
          :lang="LOCALE_META[code].language"
          :aria-current="code === selected || undefined"
          :data-locale="code"
          @click="choose(code)"
        >
          <img :src="`/icons/flag-${code}.${code === 'en' ? 'png' : 'svg'}`" alt="" width="36" height="24">
          <span>{{ LOCALE_META[code].name }}</span>
        </button>
      </li>
    </ul>
    <NuxtLink class="scan" :to="localePath('/scan')">{{ $t('lang.scan') }}</NuxtLink>
  </main>
  </div>
</template>

<style scoped>
.lead { margin-top: 35px; font-size: 12px; }
h1 { margin-top: 48px; font-size: 28px; line-height: 34px; font-weight: 700; }
.subtitle { margin-top: 24px; font-size: 16px; line-height: 22px; color: var(--how-color-text-secondary); }
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  margin: 48px 0 0;
  padding: 0;
  list-style: none;
}
.grid li { display: grid; }
.choice {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 104px;
  padding: 14px 6px;
  background: var(--how-color-bg-default);
  border: 1px solid var(--how-color-border-default);
  border-radius: var(--how-radius-md);
  font-size: 16px;
  line-height: 20px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.12s ease, transform 0.12s ease;
}
.choice:active { transform: scale(0.99); }
.choice.selected { border-color: var(--how-color-text-accent); box-shadow: 0 0 0 1px var(--how-color-text-accent); }
.choice img { width: 36px; height: 24px; border-radius: 3px; }
.scan {
  align-self: center;
  display: flex;
  align-items: center;
  min-height: 48px;
  margin-top: 36px;
  padding: 8px 12px;
  text-align: center;
  font-size: 14px;
  font-weight: 500;
  color: var(--how-color-text-accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
