<script setup lang="ts">
import { LOCALES, LOCALE_META, type Locale } from '~/domain/locale'

const { current, switchLocale } = useAppLocale()
const open = ref(false)
const root = useTemplateRef('root')
const trigger = useTemplateRef('trigger')
const listId = useId()

function close(refocus = false) {
  open.value = false
  if (refocus) trigger.value?.focus()
}

async function choose(locale: Locale) {
  close(true)
  await switchLocale(locale)
}

function onPointerDown(event: PointerEvent) {
  if (open.value && !root.value?.contains(event.target as Node)) close()
}

function onFocusOut(event: FocusEvent) {
  const next = event.relatedTarget as Node | null
  if (next && !root.value?.contains(next)) close()
}

onMounted(() => document.addEventListener('pointerdown', onPointerDown))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onPointerDown))
</script>

<template>
  <div ref="root" @keydown.esc="close(true)" @focusout="onFocusOut">
    <button
      ref="trigger"
      type="button"
      class="trigger"
      :aria-label="`${$t('a11y.changeLanguage')} (${current.toUpperCase()})`"
      :aria-expanded="open"
      :aria-controls="listId"
      @click="open = !open"
    >
      {{ current.toUpperCase() }}
      <img src="/icons/icon-caret.svg" alt="" :class="{ flipped: open }">
    </button>
    <ul v-show="open" :id="listId" class="list" :aria-label="$t('a11y.languages')">
      <li v-for="code in LOCALES" :key="code">
        <button
          type="button"
          class="option"
          :lang="LOCALE_META[code].language"
          :aria-current="code === current || undefined"
          @click="choose(code)"
        >
          {{ LOCALE_META[code].name }}
          <span v-if="code === current" class="check" aria-hidden="true">✓</span>
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.trigger {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 55px;
  height: 48px;
  padding: 0;
  border: 0;
  border-radius: var(--how-radius-sm);
  background: var(--how-color-bg-pill);
  color: var(--how-color-text-accent);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.trigger img { width: 10.5px; transition: transform 0.15s ease; }
.trigger img.flipped { transform: rotate(180deg); }
.list {
  position: absolute;
  right: 0;
  top: 56px;
  width: 196px;
  margin: 0;
  padding: 8px;
  list-style: none;
  background: var(--how-color-bg-default);
  border: 1px solid var(--how-color-border-default);
  border-radius: var(--how-radius-md);
  box-shadow: var(--how-shadow-shell);
}
.option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 44px;
  padding: 0 12px;
  border: 0;
  border-radius: var(--how-radius-sm);
  background: transparent;
  text-align: left;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
}
.option:hover { background: var(--how-color-bg-card); }
.option[aria-current] { background: var(--how-color-bg-pill); color: var(--how-color-text-accent); font-weight: 600; }
.check { font-size: 14px; }
</style>
