import { describe, expect, it } from 'vitest'
import { formatTime, initialPlayer, playerReducer } from '~/domain/player'

describe('formatTime', () => {
  it.each([[0, '00:00'], [7.9, '00:07'], [65, '01:05'], [600, '10:00'], [NaN, '00:00'], [-3, '00:00']])('%s -> %s', (s, out) => {
    expect(formatTime(s)).toBe(out)
  })
})

describe('playerReducer', () => {
  const ready = { ...initialPlayer, duration: 30 }

  it('plays and pauses', () => {
    const playing = playerReducer(ready, { type: 'play' })
    expect(playing.status).toBe('playing')
    expect(playerReducer(playing, { type: 'pause' }).status).toBe('paused')
  })

  it('clamps seeking to the duration', () => {
    expect(playerReducer(ready, { type: 'seek', time: 99 }).time).toBe(30)
    expect(playerReducer(ready, { type: 'seek', time: -5 }).time).toBe(0)
  })

  it('ends at the duration when ticking past it', () => {
    const s = playerReducer({ ...ready, status: 'playing', time: 29.5 }, { type: 'tick', delta: 2 })
    expect(s).toMatchObject({ status: 'ended', time: 30 })
  })

  it('does not advance while paused', () => {
    expect(playerReducer(ready, { type: 'tick', delta: 2 }).time).toBe(0)
  })

  it('restarts from zero when playing after the end', () => {
    expect(playerReducer({ ...ready, status: 'ended', time: 30 }, { type: 'play' })).toMatchObject({ status: 'playing', time: 0 })
  })
})
