import wasmUrl from 'zxing-wasm/reader/zxing_reader.wasm?url'

export type ScannerState
  = 'idle' | 'starting' | 'scanning' | 'denied' | 'noCamera' | 'insecure' | 'unsupported' | 'failed'

interface Detector {
  detect: (source: HTMLVideoElement) => Promise<{ rawValue: string }[]>
}
type DetectorCtor = (new (options: { formats: string[] }) => Detector) & {
  getSupportedFormats?: () => Promise<string[]>
}

async function createDetector(): Promise<Detector> {
  const Native = (globalThis as { BarcodeDetector?: DetectorCtor }).BarcodeDetector
  if (Native) {
    const formats = await Native.getSupportedFormats?.().catch((): string[] => ['qr_code'])
    if (!formats || formats.includes('qr_code')) return new Native({ formats: ['qr_code'] })
  }
  const { BarcodeDetector, prepareZXingModule } = await import('barcode-detector/ponyfill')
  prepareZXingModule({ overrides: { locateFile: () => wasmUrl } })
  return new BarcodeDetector({ formats: ['qr_code'] }) as Detector
}

function stateForError(error: unknown): ScannerState {
  const name = error instanceof DOMException ? error.name : ''
  if (name === 'NotAllowedError' || name === 'SecurityError') return 'denied'
  if (name === 'NotFoundError' || name === 'OverconstrainedError') return 'noCamera'
  return 'failed'
}

export function useQrScanner(video: Ref<HTMLVideoElement | null>, onDetected: (payload: string) => void) {
  const state = ref<ScannerState>('idle')
  let stream: MediaStream | null = null
  let timer: ReturnType<typeof setTimeout> | undefined
  // Invalidates in-flight work when the scanner is stopped or restarted.
  let session = 0

  function stop() {
    session++
    clearTimeout(timer)
    stream?.getTracks().forEach(track => track.stop())
    stream = null
    if (video.value) video.value.srcObject = null
  }

  async function start() {
    stop()
    const mine = session
    if (!window.isSecureContext) return void (state.value = 'insecure')
    if (!navigator.mediaDevices?.getUserMedia) return void (state.value = 'unsupported')

    state.value = 'starting'
    try {
      const acquired = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: 'environment' } },
      })
      if (mine !== session) return acquired.getTracks().forEach(track => track.stop())
      stream = acquired
      const element = video.value
      if (!element) throw new Error('Missing video element')
      element.srcObject = acquired
      await element.play()
      const detector = await createDetector()
      if (mine !== session) return
      state.value = 'scanning'

      let failures = 0
      const scan = async () => {
        if (mine !== session) return
        try {
          const codes = element.readyState >= 2 ? await detector.detect(element) : []
          if (mine !== session) return
          failures = 0
          const hit = codes[0]
          if (hit) {
            stop()
            return onDetected(hit.rawValue)
          }
        }
        catch {
          // A detector that keeps throwing (e.g. wasm failed to load) is a real failure.
          if (++failures > 20) {
            stop()
            return void (state.value = 'failed')
          }
        }
        timer = setTimeout(scan, 180)
      }
      scan()
    }
    catch (error) {
      if (mine !== session) return
      stop()
      state.value = stateForError(error)
    }
  }

  onBeforeUnmount(stop)
  return { state, start, stop }
}
