import { Link, type MetaFunction } from 'react-router'

import { PageHeader } from '~/components/page-header'
import { PhotoGrid } from '~/components/photo-grid'
import { SectionTitle } from '~/components/section-title'
import { festivalPhotos, thirdEdition } from '~/content/editions'
import { press } from '~/content/press'
import { pageMeta } from '~/i18n/page-meta'
import { useI18n } from '~/i18n/use-i18n'

export const meta: MetaFunction = ({ location }) =>
  pageMeta('editions', location.pathname)

export default function Editions() {
  const { locale, t, to } = useI18n()

  return (
    <>
      <PageHeader title={t.editions.title} text={t.editions.text} />

      <section aria-labelledby="third-title" className="gutter pb-12">
        <SectionTitle id="third-title">{t.editions.third}</SectionTitle>
        <dl className="my-7 grid gap-x-10 gap-y-5 md:grid-cols-3">
          {thirdEdition.stats.map((stat) => (
            <div key={stat.value} className="flex flex-col-reverse justify-end">
              <dt className="text-lg">{stat.label[locale]}</dt>
              <dd className="text-[clamp(2.75rem,5vw,4.25rem)] leading-none font-black tracking-tight text-flame">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
        <PhotoGrid photos={thirdEdition.photos} />
      </section>

      <section
        aria-labelledby="guests-title"
        className="bg-plum gutter py-12 text-cream"
      >
        <SectionTitle id="guests-title">{t.editions.guests}</SectionTitle>
        <ul
          data-reveal="list"
          className="mt-6 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-5"
        >
          {thirdEdition.guests.map((guest) => (
            <li key={guest.name} className="border-t border-plum-line py-4">
              <h3 className="font-condensed text-2xl leading-tight font-bold">
                {guest.name}
              </h3>
              <p>{guest.style[locale]}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-lg">{t.editions.winner}</p>
      </section>

      <section aria-labelledby="photos-title" className="gutter py-12">
        <SectionTitle id="photos-title" className="mb-7">
          {t.editions.photos}
        </SectionTitle>
        <PhotoGrid photos={festivalPhotos} />
      </section>

      <section aria-labelledby="press-title" className="bg-sand gutter py-12">
        <SectionTitle id="press-title">{t.editions.press}</SectionTitle>
        <ul data-reveal="list" className="mt-6">
          {press.map((article) => (
            <li key={article.id} className="border-t-2 border-plum py-4">
              <Link
                to={`${to('press')}#${article.id}`}
                className="text-xl leading-snug font-bold underline"
              >
                {article.title[locale]}
              </Link>
              <p className="mt-1">{article.date[locale]}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
