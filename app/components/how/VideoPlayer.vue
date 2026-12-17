<script setup lang="ts">
import type { VideoItem } from '~/domain/content'
import { LOCALE_META } from '~/domain/locale'
import { formatTime } from '~/domain/player'

const props = defineProps<{ video: VideoItem }>()

const media = useTemplateRef<HTMLVideoElement>('media')
const frame = useTemplateRef<HTMLElement>('frame')
const { state, simulated, play, pause, seek, fail, mediaEvents } = usePlayer(media, props.video.src, props.video.durationSeconds)

const playing = computed(() => state.value.status === 'playing')
const started = computed(() => state.value.status !== 'idle')
const progress = computed(() => (state.value.duration ? (state.value.time / state.value.duration) * 100 : 0))
const toggle = () => (playing.value ? pause() : play())

const canFullscreen = ref(false)
onMounted(() => {
  canFullscreen.value = document.fullscreenEnabled || !!(media.value as { webkitSupportsFullscreen?: boolean } | null)?.webkitSupportsFullscreen
})
function fullscreen() {
  if (document.fullscreenElement) return void document.exitFullscreen()
  if (frame.value?.requestFullscreen) return void frame.value.requestFullscreen().catch(() => {})
  ;(media.value as { webkitEnterFullscreen?: () => void } | null)?.webkitEnterFullscreen?.()
}
</script>

<template>
  <div
    ref="frame"
    class="player"
    role="group"
    :aria-label="$t('player.label', { title: video.title })"
    :data-status="state.status"
    :data-mode="simulated ? 'simulated' : 'media'"
  >
    <video
      v-if="video.src && !simulated"
      ref="media"
      class="media"
      :src="video.src"
      :poster="video.poster"
      playsinline
      preload="metadata"
      tabindex="-1"
      v-on="mediaEvents"
      @error="fail"
      @click="toggle"
    >
      <track
        v-for="track in video.captions"
        :key="track.locale"
        kind="subtitles"
        :src="track.src"
        :srclang="LOCALE_META[track.locale].language"
        :label="LOCALE_META[track.locale].name"
      >
    </video>
    <template v-else>
      <img class="media" :src="video.poster" alt="" @click="toggle">
      <span v-if="started" class="badge">{{ $t('player.simulated') }}</span>
    </template>

    <button v-if="!playing" type="button" class="big" :aria-label="state.status === 'ended' ? $t('player.replay') : $t('player.play')" @click="play">
      <img src="/icons/player-play.svg" alt="" width="68" height="68">
    </button>

    <p v-if="!playing" class="warning">
      <img src="/icons/icon-warning.svg" alt="" width="22" height="22">
      <span>{{ video.safetyWarning }}</span>
    </p>

    <div class="bar">
      <button type="button" class="control" :aria-label="playing ? $t('player.pause') : $t('player.play')" @click="toggle">
        <svg v-if="playing" width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><path fill="#fff" d="M1.5 1h4.5v16H1.5zM10 1h4.5v16H10z" /></svg>
        <img v-else src="/icons/player-play-bar.svg" alt="" width="16" height="18">
      </button>
      <span class="time" data-testid="player-time">{{ formatTime(state.time) }} / {{ formatTime(state.duration) }}</span>
      <input
        class="seek"
        type="range"
        min="0"
        step="0.1"
        :max="state.duration"
        :value="state.time"
        :style="{ '--progress': `${progress}%` }"
        :aria-label="$t('player.seek')"
        :aria-valuetext="`${formatTime(state.time)} / ${formatTime(state.duration)}`"
        @input="seek(Number(($event.target as HTMLInputElement).value))"
      >
      <button v-if="canFullscreen && started" type="button" class="control" :aria-label="$t('player.fullscreen')" @click="fullscreen">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#fff" stroke-width="1.8" aria-hidden="true"><path d="M1.5 6V1.5H6M12 1.5h4.5V6M16.5 12v4.5H12M6 16.5H1.5V12" /></svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
.player {
  position: relative;
  width: 100%;
  aspect-ratio: 358 / 454;
  background: #000;
  border-radius: var(--how-radius-banner);
  overflow: hidden;
}
.player:fullscreen { aspect-ratio: auto; border-radius: 0; }
.media {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: #000;
}
.big {
  position: absolute;
  left: 50%;
  top: 42.7%;
  width: 68px;
  height: 68px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  transform: translate(-50%, -50%);
  cursor: pointer;
}
.big:focus-visible { outline-color: #fff; }
.warning {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 76px;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  padding: 8px 13px;
  background: var(--how-color-player-warning);
  border-radius: var(--how-radius-md);
  color: #fff;
  font-size: 13px;
  line-height: 16px;
  font-weight: 500;
  pointer-events: none;
}
.warning img { flex: none; }
.badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 6px 10px;
  background: var(--how-color-player-warning);
  border-radius: var(--how-radius-pill);
  color: #fff;
  font-size: 11px;
  font-weight: 500;
}
.bar {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  display: flex;
  align-items: center;
  height: 48px;
  padding-right: 6px;
  background: var(--how-color-player-bar);
  border-radius: var(--how-radius-sm);
}
.control {
  flex: none;
  display: grid;
  place-items: center;
  width: 44px;
  height: 48px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}
.bar .control:focus-visible { outline-color: #fff; outline-offset: -4px; }
.time {
  flex: none;
  min-width: 80px;
  margin: 0 12px 0 6px;
  color: #fff;
  font-size: 12px;
  line-height: 18px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.seek {
  flex: 1;
  min-width: 0;
  height: 44px;
  margin: 0 14px 0 0;
  padding: 0;
  appearance: none;
  background: transparent;
  cursor: pointer;
}
.seek:focus-visible { outline-color: #fff; outline-offset: -4px; }
.seek::-webkit-slider-runnable-track {
  height: 4px;
  background: linear-gradient(to right, var(--how-color-text-accent) var(--progress), var(--how-color-border-default) var(--progress));
}
.seek::-moz-range-track { height: 4px; background: var(--how-color-border-default); }
.seek::-moz-range-progress { height: 4px; background: var(--how-color-text-accent); }
.seek::-webkit-slider-thumb {
  appearance: none;
  width: 12px;
  height: 12px;
  margin-top: -4px;
  border: 0;
  border-radius: 50%;
  background: var(--how-color-text-accent);
  opacity: 0;
}
.seek::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border: 0;
  border-radius: 50%;
  background: var(--how-color-text-accent);
  opacity: 0;
}
.player[data-status='playing'] .seek::-webkit-slider-thumb,
.player[data-status='paused'] .seek::-webkit-slider-thumb { opacity: 1; }
.player[data-status='playing'] .seek::-moz-range-thumb,
.player[data-status='paused'] .seek::-moz-range-thumb { opacity: 1; }
</style>
