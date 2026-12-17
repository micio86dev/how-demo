export type PlayerStatus = 'idle' | 'playing' | 'paused' | 'ended'

export interface PlayerState {
  status: PlayerStatus
  time: number
  duration: number
}

export type PlayerAction
  = | { type: 'play' }
    | { type: 'pause' }
    | { type: 'seek', time: number }
    | { type: 'tick', delta: number }
    | { type: 'ended' }

export const initialPlayer: PlayerState = { status: 'idle', time: 0, duration: 0 }

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max)

export function playerReducer(state: PlayerState, action: PlayerAction): PlayerState {
  switch (action.type) {
    case 'play':
      return { ...state, status: 'playing', time: state.status === 'ended' ? 0 : state.time }
    case 'pause':
      return state.status === 'playing' ? { ...state, status: 'paused' } : state
    case 'seek':
      return {
        ...state,
        time: clamp(action.time, state.duration),
        status: state.status === 'ended' ? 'paused' : state.status,
      }
    case 'ended':
      return { ...state, status: 'ended', time: state.duration }
    case 'tick': {
      if (state.status !== 'playing') return state
      const time = clamp(state.time + action.delta, state.duration)
      return { ...state, time, status: time >= state.duration ? 'ended' : 'playing' }
    }
  }
}

export function formatTime(seconds: number): string {
  const safe = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(Math.floor(safe / 60))}:${pad(safe % 60)}`
}
