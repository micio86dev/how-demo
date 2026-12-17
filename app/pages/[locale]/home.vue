<script setup lang="ts">
const { t } = useI18n()
usePageMeta(() => t('home.title'))
const { localePath } = useAppLocale()
const partner = await useContent('partner', (repo, locale) => repo.getPartner(locale))
</script>

<template>
  <div class="page">
  <HowAppHeader back="/welcome" language-menu />
  <main class="screen">
    <h1>{{ $t('home.title') }}</h1>
    <p class="subtitle">{{ $t('home.subtitle') }}</p>
    <nav class="choices">
      <HowChoiceCard :to="localePath('/videos')" icon="/icons/icon-home-video.svg" :title="$t('home.videos.title')" :text="$t('home.videos.text')" />
      <HowChoiceCard :to="localePath('/guides')" icon="/icons/icon-home-guides.svg" :title="$t('home.guides.title')" :text="$t('home.guides.text')" />
    </nav>
    <HowPartnerBanner v-if="partner" class="partner" :partner="partner" tall />
  </main>
  </div>
</template>

<style scoped>
h1 { margin-top: 35px; font-size: 28px; line-height: 34px; font-weight: 700; }
.subtitle { margin-top: 16px; font-size: 15px; line-height: 22px; color: var(--how-color-text-secondary); }
.choices { display: grid; gap: 24px; margin-top: 24px; }
.partner { margin-top: 48px; }
</style>
