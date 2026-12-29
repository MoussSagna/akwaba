import { Link, useLocation } from 'react-router'

import { localeNames, locales } from '~/i18n/config'
import { pageFromPath, pathFor } from '~/i18n/paths'
import { useI18n } from '~/i18n/use-i18n'
import { cn } from '~/lib/utils'

/** Garde la page courante quand on change de langue. */
export function LanguageSwitcher({
  className,
  onNavigate,
}: {
  className?: string
  onNavigate?: () => void
}) {
  const { locale, t } = useI18n()
  const page = pageFromPath(useLocation().pathname) ?? 'home'

  return (
    <nav
      aria-label={t.common.language}
      className={cn(
        'flex font-condensed text-[1.0625rem] font-bold',
        className,
      )}
    >
      {locales.map((code) => (
        <Link
          key={code}
          to={pathFor(page, code)}
          viewTransition
          onClick={onNavigate}
          lang={code}
          hrefLang={code}
          aria-label={localeNames[code]}
          aria-current={code === locale ? 'true' : undefined}
          className="inline-flex min-h-11 min-w-10 items-center justify-center uppercase decoration-3 underline-offset-6 hover:underline aria-[current]:underline"
        >
          {code}
        </Link>
      ))}
    </nav>
  )
}
