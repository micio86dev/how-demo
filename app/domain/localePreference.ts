import { isLocale, type Locale } from './locale'

const KEY = 'how-demo:locale'

type StorageGetter<T> = () => T
const browserStorage = () => window.localStorage

export function readStoredLocale(
  storage: StorageGetter<Pick<Storage, 'getItem'>> = browserStorage,
): Locale | null {
  try {
    const value = storage().getItem(KEY)
    return isLocale(value) ? value : null
  }
  catch {
    return null
  }
}

export function writeStoredLocale(
  locale: Locale,
  storage: StorageGetter<Partial<Pick<Storage, 'setItem'>>> = browserStorage,
): void {
  try {
    storage().setItem?.(KEY, locale)
  }
  catch {
    // Storage can be unavailable (private mode, blocked cookies). The URL still carries the locale.
  }
}

export function clearStoredLocale(): void {
  try {
    browserStorage().removeItem(KEY)
  }
  catch {
    // Nothing to clear.
  }
}
