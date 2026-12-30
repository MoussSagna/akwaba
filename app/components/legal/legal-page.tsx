import { Link } from 'react-router'

import { useActiveSection } from '~/components/layout/use-active-section'
import type { LegalSections } from '~/content/legal/types'
import { defaultLocale, type Locale } from '~/i18n/config'
import { pathFor, type Page } from '~/i18n/paths'
import { useI18n } from '~/i18n/use-i18n'
import { formatDate } from '~/lib/format'

import { LegalText } from './legal-text'

/** Page d'un texte juridique : titre, date, sommaire et articles numérotés. */
export function LegalPage({
  page,
  title,
  text,
  updatedOn,
  sections,
}: {
  page: Page
  title: string
  text?: string
  updatedOn: string
  sections: Record<Locale, LegalSections>
}) {
  const { locale, t } = useI18n()
  const articles = Object.entries(sections[locale])
  const current = useActiveSection(articles.map(([id]) => id))

  const contents = (
    <ol className="font-condensed text-lg leading-tight font-bold">
      {articles.map(([id, article], index) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={id === current ? 'location' : undefined}
            className="flex min-h-11 items-center gap-3 border-l-4 border-transparent py-1.5 pl-3 hover:underline aria-[current]:border-flame"
          >
            <span className="w-4 shrink-0 text-flame">{index + 1}</span>
            {article.title}
          </a>
        </li>
      ))}
    </ol>
  )

  return (
    <>
      <div className="gutter pt-7 pb-11">
        {/* « Confidentialité » déborde d'un téléphone à la taille habituelle. */}
        <h1 className="rise title-display max-sm:text-[2.125rem]">{title}</h1>
        <div style={{ '--step': 1 }} className="rise mt-5 space-y-1">
          {text && <p className="text-[1.1875rem]">{text}</p>}
          <p>
            {t.legal.updated}{' '}
            <time dateTime={updatedOn}>{formatDate(updatedOn, locale)}</time>
          </p>
          {locale !== defaultLocale && (
            <p>
              {t.legal.translation}{' '}
              <Link
                to={pathFor(page, defaultLocale)}
                hrefLang={defaultLocale}
                className="font-bold underline underline-offset-4 hover:decoration-2"
              >
                {t.legal.original}
              </Link>
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-x-16 gutter pb-16 lg:grid-cols-[17rem_minmax(0,46rem)]">
        <details className="rounded-lg bg-sand p-4 lg:hidden">
          <summary className="cursor-pointer font-condensed text-xl font-bold">
            {t.legal.contents}
          </summary>
          <nav aria-label={t.legal.contents} className="mt-2">
            {contents}
          </nav>
        </details>
        <nav
          aria-label={t.legal.contents}
          className="sticky top-24 hidden self-start lg:block"
        >
          {contents}
        </nav>

        <div>
          {articles.map(([id, article], index) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-title`}
              className="space-y-4 border-border py-9 not-first:border-t lg:first:pt-0"
            >
              <h2
                id={`${id}-title`}
                className="font-condensed text-[2.125rem] leading-none font-bold text-balance uppercase"
              >
                <span className="text-flame">{index + 1}.</span> {article.title}
              </h2>
              <LegalText blocks={article.blocks} />
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
