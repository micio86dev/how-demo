<script setup lang="ts">
const route = useRoute()
const slug = String(route.params.slug)
const vehicle = await useContent('vehicle', repo => repo.getVehicle())
const video = await useContent(`video:${slug}`, (repo, locale) => repo.getVideo(slug, locale))
const partner = await useContent('partner', (repo, locale) => repo.getPartner(locale))
if (!video.value) throw createError({ statusCode: 404, fatal: true })
usePageMeta(() => video.value?.title)
</script>

<template>
  <div class="page">
  <HowAppHeader back="/videos" language-menu />
  <main v-if="video" class="screen">
    <p class="eyebrow lead">{{ vehicle?.displayName }}</p>
    <h1>{{ video.title }}</h1>
    <HowVideoPlayer :key="video.slug" class="player" :video="video" />
    <HowPartnerBanner v-if="partner" class="partner" :partner="partner" />
  </main>
  </div>
</template>

<style scoped>
.lead { margin-top: 25px; }
h1 { margin-top: 10px; font-size: 26px; line-height: 36px; font-weight: 700; }
.player { margin-top: 19px; }
.partner { margin-top: 24px; }
</style>
