import { Link, type MetaFunction } from 'react-router'

import { PageHeader } from '~/components/page-header'
import { SectionTitle } from '~/components/section-title'
import { Button } from '~/components/ui/button'
import { founders, values } from '~/content/identity'
import { partners } from '~/content/partners'
import { photos } from '~/content/photos'
import { pageMeta } from '~/i18n/page-meta'
import { useI18n } from '~/i18n/use-i18n'

export const meta: MetaFunction = ({ location }) =>
  pageMeta('identity', location.pathname)

export default function Identity() {
  const { locale, t, to } = useI18n()

  return (
    <>
      <PageHeader title={t.identity.title} text={t.identity.text} />
      <div className="rise gutter pb-12" style={{ '--step': 3 }}>
        <img
          src="/images/crowd.jpg"
          alt={t.identity.crowdAlt}
          className="aspect-3/2 w-full rounded-lg object-cover object-[50%_62%] md:aspect-21/9"
        />
      </div>

      <section
        aria-labelledby="values-title"
        className="bg-plum gutter py-12 text-cream"
      >
        <SectionTitle id="values-title" className="max-w-4xl">
          {t.identity.quote}
        </SectionTitle>
        <ul
          data-reveal="list"
          className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-3"
        >
          {values.map((value) => (
            <li key={value.id}>
              <img
                src={value.photo.src}
                alt={value.photo.alt[locale]}
                width={value.photo.width}
                height={value.photo.height}
                loading="lazy"
                className="mb-5 aspect-3/2 h-auto w-full rounded-lg object-cover object-[50%_35%]"
              />
              <h3 className="mb-2 font-condensed text-[2.125rem] leading-none font-bold text-flame-bright uppercase">
                {value.name[locale]}
              </h3>
              <p className="text-lg">{value.text[locale]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="founders-title"
        className="grid items-center gap-x-14 gap-y-7 gutter py-12 lg:grid-cols-2"
      >
        <div>
          <SectionTitle id="founders-title">{t.identity.founders}</SectionTitle>
          <NameList names={founders} className="sm:grid-cols-2" />
        </div>
        <figure data-reveal>
          <img
            src="/images/team.jpg"
            alt={t.identity.teamAlt}
            loading="lazy"
            className="aspect-3/2 w-full rounded-lg object-cover object-[50%_30%]"
          />
          <figcaption className="mt-2 text-[0.9375rem]">
            {t.identity.teamCaption}
          </figcaption>
        </figure>
      </section>

      <section
        aria-labelledby="partners-title"
        className="grid items-center gap-x-14 gap-y-7 bg-sand gutter py-12 lg:grid-cols-2"
      >
        <img
          data-reveal
          src={photos.crafts.src}
          alt={photos.crafts.alt[locale]}
          width={photos.crafts.width}
          height={photos.crafts.height}
          loading="lazy"
          className="aspect-3/2 h-auto w-full rounded-lg object-cover max-lg:order-last"
        />
        <div>
          <SectionTitle id="partners-title">{t.identity.partners}</SectionTitle>
          <NameList
            names={partners.map(({ name }) => name)}
            className="sm:grid-cols-2"
          />
          <p className="mt-5 text-lg">{t.identity.patronage}</p>
          <Button asChild size="lg" className="mt-6">
            <Link to={to('partners')} viewTransition>
              {t.partners.all}
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}

function NameList({
  names,
  className,
}: {
  names: readonly string[]
  className: string
}) {
  return (
    <ul data-reveal="list" className={`mt-5 grid gap-x-6 ${className}`}>
      {names.map((name) => (
        <li
          key={name}
          className="border-t-2 border-plum py-4 font-condensed text-2xl leading-tight font-bold"
        >
          {name}
        </li>
      ))}
    </ul>
  )
}
