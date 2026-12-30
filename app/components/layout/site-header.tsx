import { MenuIcon } from 'lucide-react'
import { useRef, useState, useSyncExternalStore } from 'react'
import { Link, useLocation } from 'react-router'

import { Button } from '~/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '~/components/ui/sheet'
import { morePages, pageFromPath, type Page } from '~/i18n/paths'
import { useI18n } from '~/i18n/use-i18n'
import { cn } from '~/lib/utils'

import { LanguageSwitcher } from './language-switcher'
import { useActiveSection } from './use-active-section'

const SCROLLED_AT = 40
const SECTIONS = ['programme', 'pass', 'info']

/** Trait orange sous le lien de la page ou de la section en cours. */
const activeBar =
  "relative after:absolute after:inset-x-0 after:h-1 after:origin-left after:scale-x-0 after:rounded-full after:bg-flame-bright after:transition-transform after:duration-300 after:content-[''] aria-[current]:after:scale-x-100"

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
  const currentPage = pageFromPath(useLocation().pathname)
  const currentSection = useActiveSection(SECTIONS)
  const entries: { label: string; page: Page; section?: string }[] = [
    { label: t.nav.home, page: 'home' },
    { label: t.nav.identity, page: 'identity' },
    { label: t.nav.lineUp, page: 'lineUp' },
    { label: t.nav.programme, page: 'lineUp', section: 'programme' },
    { label: t.nav.passes, page: 'home', section: 'pass' },
    { label: t.nav.editions, page: 'editions' },
    { label: t.nav.info, page: 'home', section: 'info' },
  ]
  const links = entries.map(({ label, page, section }) => ({
    label,
    to: section ? `${to(page)}#${section}` : to(page),
    // Un seul lien est marqué : la section en cours, sinon la page.
    current:
      page === currentPage && section === currentSection
        ? section
          ? ('location' as const)
          : ('page' as const)
        : undefined,
  }))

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
                aria-current={link.current}
                className={cn(
                  'inline-flex min-h-11 items-center decoration-2 underline-offset-6 after:bottom-1 hover:underline aria-[current]:no-underline',
                  activeBar,
                )}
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
                      aria-current={link.current}
                      className="group flex min-h-14 items-center"
                    >
                      <span
                        className={cn(
                          'group-hover:underline group-aria-[current]:no-underline after:-bottom-1',
                          activeBar,
                          'group-aria-[current]:after:scale-x-100',
                        )}
                      >
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="mt-4 border-t border-plum-line pt-4 font-condensed text-xl font-semibold">
                {morePages.map((page) => (
                  <li key={page}>
                    <Link
                      to={to(page)}
                      onClick={closeMenu}
                      aria-current={page === currentPage ? 'page' : undefined}
                      className="flex min-h-11 items-center decoration-flame-bright decoration-4 underline-offset-6 hover:underline aria-[current]:underline"
                    >
                      {t.footer[page]}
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
