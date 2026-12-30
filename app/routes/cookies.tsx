import type { MetaFunction } from 'react-router'

import { LegalPage } from '~/components/legal/legal-page'
import { cookies } from '~/content/legal/cookies'
import { pageMeta } from '~/i18n/page-meta'
import { useI18n } from '~/i18n/use-i18n'

export const meta: MetaFunction = ({ location }) =>
  pageMeta('cookies', location.pathname)

export default function Cookies() {
  const { t } = useI18n()

  return <LegalPage page="cookies" title={t.cookies.title} {...cookies} />
}
