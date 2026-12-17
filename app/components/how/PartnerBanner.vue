<script setup lang="ts">
import type { Partner } from '~/domain/content'

defineProps<{ partner: Partner, tall?: boolean }>()
const { localePath } = useAppLocale()
</script>

<template>
  <aside class="banner" :class="{ tall }" :aria-label="partner.label">
    <p class="label">{{ partner.label }}</p>
    <div class="body">
      <p class="name">{{ partner.name }}</p>
      <NuxtLink class="cta" :to="localePath(partner.destination)">{{ partner.cta }}</NuxtLink>
    </div>
    <p class="info">{{ partner.info }}</p>
  </aside>
</template>

<style scoped>
.banner {
  position: relative;
  min-height: 107px;
  padding: 19px 14px 14px;
  background: var(--how-color-bg-subtle);
  border-radius: var(--how-radius-banner);
  overflow: hidden;
}
.banner.tall { min-height: 176px; }
.banner::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 5px;
  background: var(--how-color-text-accent);
}
.label {
  font-size: 11px;
  line-height: 15px;
  font-weight: 700;
  color: var(--how-color-text-accent);
  text-transform: uppercase;
}
.body { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 36px; margin-top: 3px; }
.name { font-size: 15px; line-height: 20px; font-weight: 600; min-width: 0; }
.cta {
  position: relative;
  flex: none;
  display: flex;
  align-items: center;
  min-width: 67px;
  min-height: 36px;
  padding: 8px 14px;
  justify-content: center;
  background: var(--how-color-bg-accent);
  border-radius: var(--how-radius-pill);
  color: #fff;
  font-size: 12px;
  line-height: 16px;
  font-weight: 700;
}
/* Invisible extension to reach a 48px touch target without changing the Figma size. */
.cta::after { content: ''; position: absolute; inset: -7px -6px; }
.info { margin-top: 2px; font-size: 13px; line-height: 18px; color: var(--how-color-text-muted); }
</style>
