import { MenuIcon } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'

import { Button } from '~/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '~/components/ui/sheet'
import { useI18n } from '~/i18n/use-i18n'
import { cn } from '~/lib/utils'

import { LanguageSwitcher } from './language-switcher'

/** `overlay` pose l'en-tête, en clair, sur la vidéo de l'accueil. */
export function SiteHeader({ overlay }: { overlay: boolean }) {
  const { t, to } = useI18n()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const closeMenu = () => setMenuOpen(false)
  const links = [
    { label: t.nav.identity, to: to('identity') },
    { label: t.nav.lineUp, to: to('lineUp') },
    { label: t.nav.programme, to: `${to('lineUp')}#programme` },
    { label: t.nav.passes, to: `${to('home')}#pass` },
    { label: t.nav.editions, to: to('editions') },
    { label: t.nav.info, to: `${to('home')}#info` },
  ]

  return (
    <header
      className={cn(
        'z-10 flex items-center justify-between gap-4 gutter pt-1.5',
        overlay ? 'absolute inset-x-0 top-0 text-cream' : 'relative',
      )}
    >
      <Link to={to('home')} aria-label={t.common.homeLink} className="shrink-0">
        <img
          src={overlay ? '/images/logo-light.webp' : '/images/logo.webp'}
          alt=""
          width={420}
          height={401}
          className="h-auto w-34"
        />
      </Link>

      <nav aria-label={t.common.mainNav} className="hidden lg:block">
        <ul className="flex gap-6 font-condensed text-[1.0625rem] font-bold uppercase xl:gap-10">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="inline-flex min-h-11 items-center decoration-2 underline-offset-6 hover:underline"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="hidden items-center gap-5 lg:flex">
        <LanguageSwitcher />
        <Button asChild>
          <a href="#contact">{t.nav.join}</a>
        </Button>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetTrigger asChild>
          <Button
            ref={menuButton}
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={t.common.menu}
          >
            <MenuIcon className="size-8" aria-hidden="true" />
          </Button>
        </SheetTrigger>
        <SheetContent
          closeLabel={t.common.closeMenu}
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            // Sans cela, le retour du focus sur le bouton remonte la page
            // et annule le défilement vers une ancre.
            event.preventDefault()
            menuButton.current?.focus({ preventScroll: true })
          }}
        >
          <SheetTitle>{t.common.menu}</SheetTitle>
          <nav aria-label={t.common.mainNav}>
            <ul className="font-condensed text-3xl font-bold uppercase">
              {links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={closeMenu}
                    className="flex min-h-14 items-center hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageSwitcher className="-ml-2" onNavigate={closeMenu} />
        </SheetContent>
      </Sheet>
    </header>
  )
}
