import { MenuIcon } from 'lucide-react'
import { useRef, useState, useSyncExternalStore } from 'react'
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

const SCROLLED_AT = 40

function subscribeToScroll(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true })
  return () => window.removeEventListener('scroll', onChange)
}

/**
 * En-tête fixé en haut de l'écran. Il se réduit et prend un fond dès qu'on
 * défile. `overlay` le pose, en clair, sur la vidéo de l'accueil.
 */
export function SiteHeader({ overlay }: { overlay: boolean }) {
  const { t, to } = useI18n()
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > SCROLLED_AT,
    () => false,
  )
  const light = overlay && !scrolled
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
      data-scrolled={scrolled}
      className={cn(
        'fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-4 gutter py-1.5 transition-[background-color,color,box-shadow] duration-300 [view-transition-name:header]',
        light ? 'text-cream' : 'text-plum',
        scrolled && 'bg-cream shadow-[0_1px_0_var(--border)]',
      )}
    >
      <Link
        to={to('home')}
        viewTransition
        aria-label={t.common.homeLink}
        className="shrink-0"
      >
        <span
          className={cn(
            'relative block transition-[width] duration-300 ease-out',
            scrolled ? 'w-16' : 'w-34',
          )}
        >
          {/* Les deux logos sont superposés pour passer de l'un à l'autre. */}
          <img
            src="/images/logo.webp"
            alt=""
            width={420}
            height={401}
            className={cn(
              'h-auto w-full transition-opacity duration-300',
              light && 'opacity-0',
            )}
          />
          <img
            src="/images/logo-light.webp"
            alt=""
            width={420}
            height={401}
            className={cn(
              'absolute inset-0 h-auto w-full transition-opacity duration-300',
              !light && 'opacity-0',
            )}
          />
        </span>
      </Link>

      <nav aria-label={t.common.mainNav} className="hidden lg:block">
        <ul className="flex gap-6 font-condensed text-[1.0625rem] font-bold uppercase xl:gap-10">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                viewTransition
                className="inline-flex min-h-11 items-center decoration-2 underline-offset-6 hover:underline"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-1 lg:gap-4">
        <LanguageSwitcher />
        <Button asChild className="hidden lg:inline-flex">
          <a href="#contact">{t.nav.join}</a>
        </Button>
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
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
