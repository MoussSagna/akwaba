import type { MetaFunction } from 'react-router'

import { LegalPage } from '~/components/legal/legal-page'
import { terms } from '~/content/legal/terms'
import { pageMeta } from '~/i18n/page-meta'
import { useI18n } from '~/i18n/use-i18n'

export const meta: MetaFunction = ({ location }) =>
  pageMeta('terms', location.pathname)

export default function Terms() {
  const { t } = useI18n()

  return <LegalPage page="terms" title={t.terms.title} {...terms} />
}
