<script setup lang="ts">
defineProps<{ to: string, icon: string, title: string, text: string }>()
</script>

<template>
  <NuxtLink :to="to" class="card">
    <span class="icon"><img :src="icon" alt=""></span>
    <span class="row">
      <span class="title">{{ title }}</span>
      <img class="chevron" src="/icons/icon-chevron.svg" alt="">
    </span>
    <span class="text">{{ text }}</span>
  </NuxtLink>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  min-height: 164px;
  padding: 23px 22px 24px 32px;
  background: var(--how-color-bg-default);
  border-radius: var(--how-radius-lg);
  box-shadow: var(--how-shadow-card);
  transition: transform 0.12s ease;
}
.card:active { transform: scale(0.99); }
.icon { display: flex; align-items: center; height: 40px; }
.icon img { max-height: 40px; }
.row { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 8px; }
.title { font-size: 18px; line-height: 24px; font-weight: 600; min-width: 0; }
.chevron { flex: none; width: 9.75px; }
.text {
  margin-top: 6px;
  padding-right: 30px;
  font-size: 14px;
  line-height: 20px;
  color: var(--how-color-text-accent);
}
</style>
