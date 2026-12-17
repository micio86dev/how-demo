<script setup lang="ts">
const { preferredLocale } = useAppLocale()
onMounted(() => navigateTo(`/${preferredLocale()}`, { replace: true }))
</script>

<template>
  <main class="screen">
    <noscript><a href="/en">HOW Help On Wheels</a></noscript>
  </main>
</template>
