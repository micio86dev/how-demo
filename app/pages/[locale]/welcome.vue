<script setup lang="ts">
const { t } = useI18n()
usePageMeta(() => t('welcome.title'))
const { localePath } = useAppLocale()
</script>

<template>
  <div class="page">
  <HowAppHeader back="" language-menu />
  <main class="screen">
    <p class="eyebrow lead">{{ $t('lang.eyebrow') }}</p>
    <h1>{{ $t('welcome.title') }}</h1>
    <div class="notice warning">
      <img src="/icons/icon-danger.svg" alt="" width="21" height="19">
      <p><strong>{{ $t('welcome.warningStrong') }}</strong> {{ $t('welcome.warningText') }}</p>
    </div>
    <div class="notice info">
      <img src="/icons/icon-info.svg" alt="" width="21" height="21">
      <p><strong>{{ $t('welcome.infoStrong') }}</strong> {{ $t('welcome.infoText') }}</p>
    </div>
    <div class="actions">
      <UiAppButton :to="localePath('/home')">{{ $t('welcome.continue') }}</UiAppButton>
    </div>
  </main>
  </div>
</template>

<style scoped>
.lead { margin-top: 35px; font-size: 12px; }
h1 { margin-top: 48px; font-size: 28px; line-height: 34px; font-weight: 700; margin-bottom: 48px; }
.notice {
  display: flex;
  gap: 8px;
  padding: 16px 16px 16px 15px;
  border-radius: var(--how-radius-lg);
  box-shadow: var(--how-shadow-card);
  font-size: 16px;
  line-height: 28px;
}
.notice img { flex: none; margin-top: 3px; }
.notice p { min-width: 0; }
.notice strong { font-weight: 700; }
.warning strong { display: block; }
.warning { background: var(--how-color-bg-warning); }
.info { margin-top: 24px; background: var(--how-color-bg-info); }
.actions { margin-top: auto; padding-top: 32px; }
</style>
