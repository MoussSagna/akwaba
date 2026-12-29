import type { MetaFunction } from 'react-router'

import { TeacherGrid } from '~/components/line-up/teacher-grid'
import { PhotoBand } from '~/components/motion/photo-band'
import { PageHeader } from '~/components/page-header'
import { ProgrammeCalendar } from '~/components/programme/programme-calendar'
import { photos } from '~/content/photos'
import { pageMeta } from '~/i18n/page-meta'
import { useI18n } from '~/i18n/use-i18n'

export const meta: MetaFunction = ({ location }) =>
  pageMeta('lineUp', location.pathname)

const stage = [
  photos['striped-trousers'],
  photos.show,
  photos.solo,
  photos['yellow-shirt'],
  photos['stage-group'],
  photos.handstand,
  photos.flag,
  photos['white-t-shirt'],
]

export default function LineUp() {
  const { t } = useI18n()

  return (
    <>
      <PageHeader title={t.lineUp.title} text={t.lineUp.text} />
      <section className="gutter pb-14">
        <TeacherGrid />
      </section>
      <PhotoBand photos={stage} />
      <ProgrammeCalendar />
    </>
  )
}
