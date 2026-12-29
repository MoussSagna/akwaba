import type { MetaFunction } from 'react-router'

import { PageHeader } from '~/components/page-header'
import { ProgrammeCalendar } from '~/components/programme/programme-calendar'
import { teachers } from '~/content/teachers'
import { pageMeta } from '~/i18n/page-meta'
import { useI18n } from '~/i18n/use-i18n'

export const meta: MetaFunction = ({ location }) =>
  pageMeta('lineUp', location.pathname)

export default function LineUp() {
  const { locale, t } = useI18n()

  return (
    <>
      <PageHeader title={t.lineUp.title} text={t.lineUp.text} />
      <section className="gutter pb-14">
        <ul
          data-reveal="list"
          className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7"
        >
          {teachers.map((teacher) => (
            <li key={teacher.id} className="group">
              <div className="aspect-4/5 overflow-hidden rounded-lg">
                <img
                  src={teacher.photo}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover object-[50%_30%] transition-transform duration-700 ease-out motion-safe:group-hover:scale-108"
                />
              </div>
              <h2 className="mt-3 font-condensed text-2xl leading-tight font-bold">
                {teacher.name}
              </h2>
              <p className="text-base">{teacher.style[locale]}</p>
            </li>
          ))}
        </ul>
      </section>
      <ProgrammeCalendar />
    </>
  )
}
