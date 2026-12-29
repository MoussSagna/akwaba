import { useLocation } from 'react-router'

import type { Locale } from './config'
import { messages, type Messages } from './messages'
import { localeFromPath, pathFor, type Page } from './paths'

export function useI18n(): {
  locale: Locale
  t: Messages
  to: (page: Page) => string
} {
  const locale = localeFromPath(useLocation().pathname)
  return {
    locale,
    t: messages[locale],
    to: (page) => pathFor(page, locale),
  }
}
