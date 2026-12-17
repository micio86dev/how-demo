<script setup lang="ts">
withDefaults(defineProps<{ to?: string, variant?: 'primary' | 'secondary' }>(), {
  to: undefined,
  variant: 'primary',
})
</script>

<template>
  <NuxtLink v-if="to" :to="to" class="button" :class="variant"><slot /></NuxtLink>
  <button v-else type="button" class="button" :class="variant"><slot /></button>
</template>

<style scoped>
.button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 48px;
  padding: 12px 16px;
  border: 1px solid var(--how-color-bg-accent);
  border-radius: var(--how-radius-sm);
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
  text-align: center;
  cursor: pointer;
}
.primary { background: var(--how-color-bg-accent); color: #fff; }
.secondary { background: var(--how-color-bg-default); color: var(--how-color-text-accent); }
</style>
