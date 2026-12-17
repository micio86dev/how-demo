<script setup lang="ts">
const { t } = useI18n()
usePageMeta(() => t('videos.title'))
const { localePath } = useAppLocale()
const vehicle = await useContent('vehicle', repo => repo.getVehicle())
const videos = await useContent('videos', (repo, locale) => repo.listVideos(locale))
</script>

<template>
  <div class="page">
  <HowAppHeader back="/home" language-menu />
  <main class="screen">
    <p class="eyebrow lead">{{ vehicle?.displayName }}</p>
    <h1>{{ $t('videos.title') }}</h1>
    <p class="subtitle">{{ $t('videos.subtitle') }}</p>
    <ul class="list">
      <li v-for="video in videos" :key="video.slug">
        <HowListRow :to="localePath(`/videos/${video.slug}`)" :icon="video.icon" :title="video.listTitle" />
      </li>
    </ul>
  </main>
  </div>
</template>

<style scoped>
.lead { margin-top: 25px; }
h1 { margin-top: 17px; font-size: 26px; line-height: 32px; font-weight: 700; }
.subtitle { margin-top: 16px; font-size: 14px; line-height: 20px; color: var(--how-color-text-secondary); }
.list { display: grid; gap: 24px; margin: 23px 0 0; padding: 0; list-style: none; }
</style>
