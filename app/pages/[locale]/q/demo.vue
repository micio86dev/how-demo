<script setup lang="ts">
import { resolveDemoQr } from '~/domain/qr'

usePageMeta(() => undefined)
const { localePath } = useAppLocale()
onMounted(() => navigateTo(localePath(resolveDemoQr('').target), { replace: true }))
</script>

<template>
  <main class="screen">
    <p class="visually-hidden" role="status">{{ $t('qr.opening') }}</p>
  </main>
</template>
