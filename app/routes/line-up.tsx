import type { MetaFunction } from 'react-router'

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
      <section className="gutter pt-7 pb-14">
        <div className="mb-11 grid items-end gap-x-14 gap-y-5 lg:grid-cols-2">
          <h1 className="title-display">{t.lineUp.title}</h1>
          <p className="max-w-[30em] text-[1.1875rem]">{t.lineUp.text}</p>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7">
          {teachers.map((teacher) => (
            <li key={teacher.id}>
              <img
                src={teacher.photo}
                alt=""
                loading="lazy"
                className="aspect-4/5 w-full rounded-lg object-cover object-[50%_30%]"
              />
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
