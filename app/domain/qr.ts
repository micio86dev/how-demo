export interface QrResolution {
  vehicleId: string
  /** Locale-less path of the screen to open. */
  target: string
}

/**
 * Demo resolver: every code opens the same vehicle. The payload is deliberately
 * ignored, never stored and never transmitted. A backend resolver replaces this.
 */
export function resolveDemoQr(_payload: string): QrResolution {
  return { vehicleId: 'byd-atto-2', target: '/home' }
}
