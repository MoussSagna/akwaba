import type { Locale } from '~/i18n/config'

export function formatPrice(euros: number, locale: Locale): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(euros)
}

export function formatPriceChoice(
  euros: readonly number[],
  locale: Locale,
): string {
  return new Intl.ListFormat(locale, { type: 'disjunction' }).format(
    euros.map((price) => formatPrice(price, locale)),
  )
}

export function formatNames(names: readonly string[], locale: Locale): string {
  return new Intl.ListFormat(locale, { type: 'conjunction' }).format(names)
}

/** « 2026-10-24 » devient « samedi » et « 24 octobre ». */
export function formatDay(date: string, locale: Locale) {
  // Midi UTC : le jour reste le même quel que soit le fuseau du visiteur.
  const day = new Date(`${date}T12:00:00Z`)
  const tag = locale === 'en' ? 'en-GB' : locale
  const format = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(tag, { ...options, timeZone: 'UTC' }).format(day)
  return {
    weekday: format({ weekday: 'long' }),
    date: format({ day: 'numeric', month: 'long' }),
  }
}

/** « 2026-03-11 » devient « 11 mars 2026 ». */
export function formatDate(date: string, locale: Locale): string {
  return `${formatDay(date, locale).date} ${date.slice(0, 4)}`
}
