<script setup lang="ts">
import type { InfoSheet } from '~/domain/content'

defineProps<{ sheet: InfoSheet }>()
</script>

<template>
  <div class="blocks">
    <section v-for="(block, i) in sheet.blocks" :key="i" class="card">
      <img
        v-if="block.image"
        class="photo"
        :src="block.image.src"
        :style="{ objectPosition: block.image.position }"
        alt=""
        width="324"
        height="152"
        loading="lazy"
        decoding="async"
      >
      <h2>{{ block.title }}</h2>
      <HowRichText :text="block.body" />
    </section>
    <aside class="note">
      <p class="label">{{ sheet.note.label }}</p>
      <p class="strong">{{ sheet.note.strong }}</p>
      <p class="text">{{ sheet.note.text }}</p>
    </aside>
  </div>
</template>

<style scoped>
.blocks { display: flex; flex-direction: column; gap: 24px; margin-top: 24px; }
.card {
  padding: 17px 16px 15px;
  background: var(--how-color-bg-card);
  border: 1px solid var(--how-color-border-default);
  border-radius: var(--how-radius-md);
}
.photo {
  width: 100%;
  height: 152px;
  object-fit: cover;
  border-radius: var(--how-radius-sm);
  margin-bottom: 17px;
}
h2 { font-size: 18px; line-height: 24px; font-weight: 600; margin-bottom: 7px; }
.note {
  padding: 16px;
  background: var(--how-color-bg-subtle);
  border-radius: var(--how-radius-banner);
  font-size: 16px;
  line-height: 24px;
}
.label { font-weight: 600; color: var(--how-color-text-accent); }
.strong { font-weight: 600; margin-top: 8px; }
.text { margin-top: 8px; }
</style>
