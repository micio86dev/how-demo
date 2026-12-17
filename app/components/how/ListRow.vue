<script setup lang="ts">
defineProps<{ to: string, icon: string, title: string }>()
</script>

<template>
  <NuxtLink :to="to" class="row">
    <span class="icon"><img :src="icon" alt=""></span>
    <span class="title">{{ title }}</span>
  </NuxtLink>
</template>

<style scoped>
.row {
  display: flex;
  align-items: center;
  gap: 23px;
  min-height: 88px;
  padding: 12px 10px 12px 15px;
  background: var(--how-color-bg-default);
  border: 1px solid var(--how-color-border-default);
  border-radius: var(--how-radius-md);
  transition: transform 0.12s ease, border-color 0.12s ease;
}
.row:hover { border-color: var(--how-color-divider); }
.row:active { transform: scale(0.99); }
.icon { flex: none; display: grid; place-items: center; width: 33px; }
.title { font-size: 18px; line-height: 24px; font-weight: 600; min-width: 0; }
</style>
