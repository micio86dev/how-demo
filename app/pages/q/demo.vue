<script setup lang="ts">
import { resolveDemoQr } from '~/domain/qr'

// Locale-less entry point: the URL a printed vehicle QR code would carry.
const { preferredLocale } = useAppLocale()
onMounted(() => navigateTo(`/${preferredLocale()}${resolveDemoQr('').target}`, { replace: true }))
</script>

<template>
  <main class="screen" />
</template>
