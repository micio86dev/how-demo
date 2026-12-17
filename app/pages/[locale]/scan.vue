<script setup lang="ts">
import { resolveDemoQr } from '~/domain/qr'

const { t } = useI18n()
usePageMeta(() => t('scan.title'))
const { localePath } = useAppLocale()

const video = useTemplateRef<HTMLVideoElement>('video')
const { state, start } = useQrScanner(video, (payload) => {
  navigateTo(localePath(resolveDemoQr(payload).target))
})
const failed = computed(() => ['denied', 'noCamera', 'insecure', 'unsupported', 'failed'].includes(state.value))
</script>

<template>
  <div class="page">
  <HowAppHeader back="" language-menu />
  <main class="screen">
    <h1>{{ $t('scan.title') }}</h1>
    <p class="subtitle">{{ $t('scan.subtitle') }}</p>
    <div class="viewfinder" :class="{ live: state === 'scanning' }">
      <video
        v-show="state === 'starting' || state === 'scanning'"
        ref="video"
        muted
        playsinline
        :aria-label="$t('scan.viewfinder')"
      />
      <span class="frame" aria-hidden="true" />
    </div>
    <div role="status" aria-live="polite" class="status" :class="{ error: failed }">
      <p v-if="state !== 'idle'">{{ $t(`scan.${state}`) }}</p>
    </div>
    <div class="actions">
      <UiAppButton v-if="state === 'idle'" @click="start">{{ $t('scan.start') }}</UiAppButton>
      <UiAppButton v-else-if="failed" @click="start">{{ $t('scan.retry') }}</UiAppButton>
      <UiAppButton variant="secondary" :to="localePath('/home')">{{ $t('scan.openDemo') }}</UiAppButton>
    </div>
  </main>
  </div>
</template>

<style scoped>
h1 { margin-top: 33px; font-size: 28px; line-height: 34px; font-weight: 700; }
.subtitle { margin-top: 8px; font-size: 16px; line-height: 22px; color: var(--how-color-text-secondary); }
.viewfinder {
  position: relative;
  width: 100%;
  max-width: 320px;
  aspect-ratio: 1;
  margin: 24px auto 0;
  background: var(--how-color-player-bar);
  border-radius: var(--how-radius-lg);
  overflow: hidden;
}
.viewfinder video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.frame {
  position: absolute;
  inset: 18%;
  border: 2px solid #ffffffb3;
  border-radius: var(--how-radius-md);
}
.live .frame { border-color: #fff; box-shadow: 0 0 0 999px #00000040; }
.status { margin-top: 16px; min-height: 24px; text-align: center; font-size: 15px; line-height: 22px; }
.status.error p {
  padding: 12px 16px;
  background: var(--how-color-bg-warning);
  border-radius: var(--how-radius-md);
  text-align: left;
}
.actions { display: grid; gap: 12px; margin-top: auto; padding-top: 24px; }
</style>
