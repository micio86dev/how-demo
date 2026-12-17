import { initialPlayer, playerReducer, type PlayerAction } from '~/domain/player'

/**
 * Drives a <video> element when media is available and a local clock otherwise,
 * so the screen never shows a broken player.
 */
export function usePlayer(media: Ref<HTMLVideoElement | null>, src: string | null, duration: number) {
  const state = ref({ ...initialPlayer, duration })
  const simulated = ref(!src)
  const dispatch = (action: PlayerAction) => {
    state.value = playerReducer(state.value, action)
  }

  let frame = 0
  let last = 0
  const loop = (now: number) => {
    dispatch({ type: 'tick', delta: (now - last) / 1000 })
    last = now
    if (state.value.status === 'playing') frame = requestAnimationFrame(loop)
  }
  const startClock = () => {
    cancelAnimationFrame(frame)
    dispatch({ type: 'play' })
    last = performance.now()
    frame = requestAnimationFrame(loop)
  }

  function fail() {
    if (simulated.value) return
    const wasPlaying = state.value.status === 'playing'
    simulated.value = true
    if (wasPlaying) startClock()
  }

  async function play() {
    if (simulated.value || !media.value) return startClock()
    if (state.value.status === 'ended') media.value.currentTime = 0
    dispatch({ type: 'play' })
    try {
      await media.value.play()
    }
    catch (error) {
      if (error instanceof DOMException && error.name === 'NotSupportedError') fail()
      else dispatch({ type: 'pause' })
    }
  }

  function pause() {
    if (simulated.value) cancelAnimationFrame(frame)
    else media.value?.pause()
    dispatch({ type: 'pause' })
  }

  function seek(time: number) {
    dispatch({ type: 'seek', time })
    if (!simulated.value && media.value) media.value.currentTime = state.value.time
  }

  const mediaEvents = {
    play: () => dispatch({ type: 'play' }),
    pause: () => {
      if (!media.value?.ended) dispatch({ type: 'pause' })
    },
    ended: () => dispatch({ type: 'ended' }),
    timeupdate: () => {
      if (media.value && state.value.status !== 'ended') state.value = { ...state.value, time: media.value.currentTime }
    },
    loadedmetadata: () => {
      if (media.value && Number.isFinite(media.value.duration)) state.value = { ...state.value, duration: media.value.duration }
    },
  }

  onMounted(() => {
    // The error may have fired before hydration attached the listener.
    // Only `error` is conclusive: a freshly inserted element reports NETWORK_NO_SOURCE until resource selection runs.
    if (media.value?.error) fail()
    else if (media.value && media.value.readyState >= 1) mediaEvents.loadedmetadata()
  })
  onBeforeUnmount(() => cancelAnimationFrame(frame))

  return { state, simulated, play, pause, seek, fail, mediaEvents }
}
