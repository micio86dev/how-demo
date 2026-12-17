<script setup lang="ts">
const route = useRoute()
const slug = String(route.params.slug)
const sheet = await useContent(`sheet:${slug}`, (repo, locale) => repo.getSheet(slug, locale))
if (!sheet.value) throw createError({ statusCode: 404, fatal: true })
usePageMeta(() => sheet.value?.title)
</script>

<template>
  <div class="page">
  <HowAppHeader back="/guides" language-menu />
  <main v-if="sheet" class="screen">
    <h1>{{ sheet.title }}</h1>
    <p class="summary">{{ sheet.summary }}</p>
    <img
      class="hero"
      :src="sheet.hero.src"
      :style="{ objectPosition: sheet.hero.position }"
      alt=""
      width="358"
      height="208"
      fetchpriority="high"
    >
    <HowSheetBlocks :sheet="sheet" />
  </main>
  </div>
</template>

<style scoped>
h1 { margin-top: 23px; font-size: 28px; line-height: 34px; font-weight: 600; }
.summary { margin-top: 17px; font-size: 16px; line-height: 24px; color: var(--how-color-text-muted); }
.hero {
  width: 100%;
  height: 208px;
  margin-top: 24px;
  object-fit: cover;
  border-radius: var(--how-radius-md);
}
</style>
