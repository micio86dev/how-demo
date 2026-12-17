import type { Locale } from '~/domain/locale'
import type { Editorial } from './types'
import de from './de'
import en from './en'
import es from './es'
import fr from './fr'
import it from './it'
import pt from './pt'

export const editorial: Partial<Record<Locale, Editorial>> = { it, en, es, fr, de, pt }
export type { Editorial }
