import { CheckIcon, GlobeIcon } from 'lucide-react'
import { Link, useLocation } from 'react-router'

import { Button } from '~/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '~/components/ui/dropdown-menu'
import { localeNames, locales } from '~/i18n/config'
import { pageFromPath, pathFor } from '~/i18n/paths'
import { useI18n } from '~/i18n/use-i18n'

/** Icône qui ouvre la liste des langues. Garde la page courante. */
export function LanguageSwitcher() {
  const { locale, t } = useI18n()
  const page = pageFromPath(useLocation().pathname) ?? 'home'

  return (
    // `modal={false}` : la page reste défilable et ne se décale pas.
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`${t.common.language}: ${localeNames[locale]}`}
        >
          <GlobeIcon className="size-7" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {locales.map((code) => (
          <DropdownMenuItem key={code} asChild>
            <Link
              to={pathFor(page, code)}
              viewTransition
              lang={code}
              hrefLang={code}
              aria-current={code === locale ? 'true' : undefined}
              className="font-condensed text-lg font-bold"
            >
              {localeNames[code]}
              {code === locale && (
                <CheckIcon className="size-5" aria-hidden="true" />
              )}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
