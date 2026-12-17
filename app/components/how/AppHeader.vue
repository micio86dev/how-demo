<script setup lang="ts">
const props = defineProps<{ back?: string, languageMenu?: boolean }>()
const { localePath } = useAppLocale()
const goBack = useBack(() => localePath(props.back ?? ''))
</script>

<template>
  <header class="header">
    <button v-if="back !== undefined" type="button" class="back" :aria-label="$t('a11y.back')" @click="goBack">
      <img src="/icons/icon-back.svg" alt="" width="30" height="30">
    </button>
    <img class="logo" src="/icons/logo.svg" alt="HOW Help On Wheels" width="112" height="46">
    <HowLanguageMenu v-if="languageMenu" class="menu" />
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  flex: none;
  height: calc(var(--how-header-height) + 1px + env(safe-area-inset-top));
  padding-top: env(safe-area-inset-top);
  background: var(--how-color-bg-default);
  border-bottom: 1px solid var(--how-color-divider);
}
@media (min-width: 600px) {
  .header { border-radius: var(--how-radius-shell) var(--how-radius-shell) 0 0; }
}
.logo {
  position: absolute;
  left: 50%;
  top: calc(26px + env(safe-area-inset-top));
  width: 112.36px;
  height: 46px;
  transform: translateX(-50%);
}
.back {
  position: absolute;
  left: 7px;
  top: calc(25px + env(safe-area-inset-top));
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 0;
  border-radius: var(--how-radius-sm);
  background: transparent;
  cursor: pointer;
}
.menu {
  position: absolute;
  right: 16px;
  top: calc(25px + env(safe-area-inset-top));
}
</style>
