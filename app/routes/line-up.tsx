import type { MetaFunction } from 'react-router'

import { TeacherGrid } from '~/components/line-up/teacher-grid'
import { PageHeader } from '~/components/page-header'
import { ProgrammeCalendar } from '~/components/programme/programme-calendar'
import { pageMeta } from '~/i18n/page-meta'
import { useI18n } from '~/i18n/use-i18n'

export const meta: MetaFunction = ({ location }) =>
  pageMeta('lineUp', location.pathname)

export default function LineUp() {
  const { t } = useI18n()

  return (
    <>
      <PageHeader title={t.lineUp.title} text={t.lineUp.text} />
      <section className="gutter pb-14">
        <TeacherGrid />
      </section>
      <ProgrammeCalendar />
    </>
  )
}
