import { Link, type MetaFunction } from 'react-router'

import { PageHeader } from '~/components/page-header'
import { SectionTitle } from '~/components/section-title'
import { Button } from '~/components/ui/button'
import { partners } from '~/content/partners'
import { site } from '~/content/site'
import { pageMeta } from '~/i18n/page-meta'
import { useI18n } from '~/i18n/use-i18n'
import { mailtoHref } from '~/lib/mailto'
import { cn } from '~/lib/utils'

export const meta: MetaFunction = ({ location }) =>
  pageMeta('partners', location.pathname)

export default function Partners() {
  const { locale, t, to } = useI18n()

  return (
    <>
      <PageHeader title={t.partners.title} text={t.partners.text} />

      <div className="gutter pb-12">
        <p data-reveal className="max-w-[34em] text-lg">
          {t.partners.offer}
        </p>
        <ul
          data-reveal="list"
          className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {partners.map(({ id, name, logo }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="flex aspect-4/3 items-center justify-center rounded-lg bg-card p-4 transition-transform motion-safe:hover:scale-[1.03]"
              >
                <img
                  src={logo.src}
                  alt={name}
                  width={logo.width}
                  height={logo.height}
                  className="size-full object-contain"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {partners.map((partner, index) => {
        const onDark = index % 2 === 0
        return (
          <section
            key={partner.id}
            id={partner.id}
            aria-labelledby={`${partner.id}-title`}
            className={cn(
              'gutter py-12',
              onDark ? 'bg-plum text-cream' : 'bg-cream',
            )}
          >
            <div className="grid gap-x-14 gap-y-5 lg:grid-cols-[1fr_2fr]">
              <SectionTitle id={`${partner.id}-title`}>
                {partner.name}
              </SectionTitle>
              <div className="max-w-[44em] space-y-4 text-lg">
                {partner.text.map((paragraph) => (
                  <p key={paragraph.it}>{paragraph[locale]}</p>
                ))}
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="mt-2 text-[1.0625rem]"
                >
                  <a
                    href={mailtoHref(
                      site.email,
                      `${t.partners.subject} ${partner.name}`,
                    )}
                  >
                    {t.partners.contact}
                    <span className="sr-only">: {partner.name}</span>
                  </a>
                </Button>
              </div>
            </div>
            <ul
              data-reveal="list"
              className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3"
            >
              {partner.photos.map((photo) => (
                <li key={photo.src} className="max-md:first:col-span-2">
                  <img
                    src={photo.src}
                    alt={photo.alt[locale]}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    className="aspect-square h-auto w-full rounded-lg object-cover object-[50%_35%]"
                  />
                </li>
              ))}
            </ul>
          </section>
        )
      })}

      <section
        aria-labelledby="join-title"
        className="grid items-center gap-x-14 gap-y-5 bg-sand gutter py-12 lg:grid-cols-2"
      >
        <SectionTitle id="join-title">{t.partners.join}</SectionTitle>
        <div>
          <p className="text-lg">{t.partners.joinText}</p>
          <Button asChild size="lg" className="mt-5">
            <Link to={to('contacts')} viewTransition>
              {t.partners.joinLink}
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
