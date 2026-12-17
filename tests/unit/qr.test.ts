import { describe, expect, it } from 'vitest'
import { resolveDemoQr } from '~/domain/qr'

describe('resolveDemoQr', () => {
  it.each(['https://example.com/anything', 'AB123CD', '', 'javascript:alert(1)'])('resolves %j to the same demo vehicle', (payload) => {
    expect(resolveDemoQr(payload)).toEqual({ vehicleId: 'byd-atto-2', target: '/home' })
  })

  it('never echoes the scanned payload', () => {
    expect(JSON.stringify(resolveDemoQr('secret-payload'))).not.toContain('secret-payload')
  })
})
