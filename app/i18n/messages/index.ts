import type { Locale } from '../config'
import { en } from './en'
import { fr } from './fr'
import { it, type Messages } from './it'

export type { Messages }
export const messages: Record<Locale, Messages> = { it, fr, en }
