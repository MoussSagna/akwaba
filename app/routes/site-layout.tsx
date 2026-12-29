import { Outlet, useLocation } from 'react-router'

import { SiteFooter } from '~/components/layout/site-footer'
import { SiteHeader } from '~/components/layout/site-header'
import { ScrollReveal } from '~/components/motion/scroll-reveal'
import { pageFromPath } from '~/i18n/paths'
import { useI18n } from '~/i18n/use-i18n'
import { cn } from '~/lib/utils'

export default function SiteLayout() {
  const { t } = useI18n()
  const isHome = pageFromPath(useLocation().pathname) === 'home'

  return (
    <div className="relative overflow-x-clip">
      <a
        href="#content"
        className="sr-only z-40 rounded-md bg-cream p-3 font-bold text-plum focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.common.skipToContent}
      </a>
      <SiteHeader overlay={isHome} />
      <main
        id="content"
        tabIndex={-1}
        className={cn('outline-none', !isHome && 'pt-34')}
      >
        <Outlet />
      </main>
      <SiteFooter />
      <ScrollReveal />
    </div>
  )
}
