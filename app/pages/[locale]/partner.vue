<script setup lang="ts">
import { clearStoredLocale } from '~/domain/localePreference'

const { localePath } = useAppLocale()
const partner = await useContent('partner', (repo, locale) => repo.getPartner(locale))
usePageMeta(() => partner.value?.name)

async function reset() {
  clearStoredLocale()
  await navigateTo('/', { replace: true })
}
</script>

<template>
  <div class="page">
  <HowAppHeader back="/home" language-menu />
  <main v-if="partner" class="screen">
    <p class="eyebrow lead">{{ partner.label }}</p>
    <h1>{{ partner.name }}</h1>
    <p class="subtitle">{{ partner.info }}</p>
    <div class="card">
      <p>{{ partner.pageBody }}</p>
    </div>
    <div class="actions">
      <UiAppButton :to="localePath('/home')">{{ $t('partner.backHome') }}</UiAppButton>
      <UiAppButton variant="secondary" @click="reset">{{ $t('partner.reset') }}</UiAppButton>
    </div>
  </main>
  </div>
</template>

<style scoped>
.lead { margin-top: 25px; }
h1 { margin-top: 13px; font-size: 26px; line-height: 32px; font-weight: 700; }
.subtitle { margin-top: 7px; font-size: 16px; line-height: 22px; color: var(--how-color-text-secondary); }
.card {
  position: relative;
  margin-top: 24px;
  padding: 25px 16px 20px;
  background: var(--how-color-bg-subtle);
  border-radius: var(--how-radius-banner);
  overflow: hidden;
  font-size: 16px;
  line-height: 24px;
}
.card::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 5px;
  background: var(--how-color-text-accent);
}
.actions { display: grid; gap: 12px; margin-top: auto; padding-top: 32px; }
</style>
