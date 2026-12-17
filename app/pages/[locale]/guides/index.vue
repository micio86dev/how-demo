<script setup lang="ts">
const { t } = useI18n()
usePageMeta(() => t('guides.title'))
const { localePath } = useAppLocale()
const sheets = await useContent('sheets', (repo, locale) => repo.listSheets(locale))
</script>

<template>
  <div class="page">
  <HowAppHeader back="/home" language-menu />
  <main class="screen">
    <p class="eyebrow lead">{{ $t('guides.eyebrow') }}</p>
    <h1>{{ $t('guides.title') }}</h1>
    <p class="subtitle">{{ $t('guides.subtitle') }}</p>
    <ul class="list">
      <li v-for="sheet in sheets" :key="sheet.slug">
        <HowListRow :to="localePath(`/guides/${sheet.slug}`)" :icon="sheet.icon" :title="sheet.listTitle" />
      </li>
    </ul>
    <aside class="note">
      <p class="label">{{ $t('guides.noteLabel') }}</p>
      <p>{{ $t('guides.noteText') }}</p>
    </aside>
  </main>
  </div>
</template>

<style scoped>
.lead { margin-top: 25px; font-size: 14px; line-height: 20px; font-weight: 600; letter-spacing: 0; }
h1 { margin-top: 8px; font-size: 28px; line-height: 34px; font-weight: 600; }
.subtitle { margin-top: 16px; font-size: 16px; line-height: 22px; color: var(--how-color-text-secondary); }
.list { display: grid; gap: 24px; margin: 25px 0 0; padding: 0; list-style: none; }
.note {
  margin-top: 24px;
  padding: 16px;
  background: var(--how-color-bg-subtle);
  border-radius: var(--how-radius-banner);
  font-size: 16px;
  line-height: 24px;
}
.label {
  margin-bottom: 8px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  color: var(--how-color-text-accent);
  text-transform: uppercase;
}
</style>
