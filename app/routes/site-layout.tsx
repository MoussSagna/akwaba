import { Outlet, useLocation } from 'react-router'

import { SiteFooter } from '~/components/layout/site-footer'
import { SiteHeader } from '~/components/layout/site-header'
import { pageFromPath } from '~/i18n/paths'
import { useI18n } from '~/i18n/use-i18n'

export default function SiteLayout() {
  const { t } = useI18n()
  const isHome = pageFromPath(useLocation().pathname) === 'home'

  return (
    <div className="relative overflow-x-clip">
      <a
        href="#content"
        className="sr-only z-20 rounded-md bg-cream p-3 font-bold text-plum focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        {t.common.skipToContent}
      </a>
      <SiteHeader overlay={isHome} />
      <main id="content" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
