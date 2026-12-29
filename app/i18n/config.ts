export const locales = ['it', 'fr', 'en'] as const
export type Locale = (typeof locales)[number]

/** L'italien est la langue du public : il est servi à la racine du site. */
export const defaultLocale: Locale = 'it'

export const localeNames: Record<Locale, string> = {
  it: 'Italiano',
  fr: 'Français',
  en: 'English',
}

/** Un texte de contenu, obligatoirement écrit dans les trois langues. */
export type Localized = Record<Locale, string>
