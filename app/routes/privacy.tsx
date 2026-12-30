import type { MetaFunction } from 'react-router'

import { LegalPage } from '~/components/legal/legal-page'
import { privacy } from '~/content/legal/privacy'
import { pageMeta } from '~/i18n/page-meta'
import { useI18n } from '~/i18n/use-i18n'

export const meta: MetaFunction = ({ location }) =>
  pageMeta('privacy', location.pathname)

export default function Privacy() {
  const { t } = useI18n()

  return (
    <LegalPage
      page="privacy"
      title={t.privacy.title}
      text={t.privacy.text}
      {...privacy}
    />
  )
}
