import type { MetaFunction } from 'react-router'

import { PageHeader } from '~/components/page-header'
import { SectionTitle } from '~/components/section-title'
import { press } from '~/content/press'
import { pageMeta } from '~/i18n/page-meta'
import { useI18n } from '~/i18n/use-i18n'
import { cn } from '~/lib/utils'

export const meta: MetaFunction = ({ location }) =>
  pageMeta('press', location.pathname)

export default function Press() {
  const { locale, t } = useI18n()

  return (
    <>
      <PageHeader title={t.press.title} text={t.press.text} />

      {press.map((article, index) => (
        <article
          key={article.id}
          id={article.id}
          aria-labelledby={`${article.id}-title`}
          className={cn(
            'grid items-start gap-x-14 gap-y-7 gutter py-12 lg:grid-cols-[2fr_3fr]',
            index % 2 === 0 ? 'bg-sand' : 'bg-cream',
          )}
        >
          <img
            src={article.photo.src}
            alt={article.photo.alt[locale]}
            width={article.photo.width}
            height={article.photo.height}
            loading={index === 0 ? 'eager' : 'lazy'}
            className="h-auto w-full rounded-lg lg:sticky lg:top-24"
          />
          <div className="max-w-[44em]">
            <p className="mb-3 font-condensed text-lg font-bold text-flame">
              {article.date[locale]}
            </p>
            <SectionTitle id={`${article.id}-title`}>
              {article.title[locale]}
            </SectionTitle>
            {article.sections.map((section) => (
              <div key={section.text.it} className="mt-6">
                {section.title && (
                  <h3 className="mb-2 font-condensed text-2xl leading-tight font-bold">
                    {section.title[locale]}
                  </h3>
                )}
                <p>{section.text[locale]}</p>
              </div>
            ))}
            <p className="mt-6">
              {t.press.related}{' '}
              <a
                href={`#${article.related.id}`}
                className="font-bold underline"
              >
                {article.related.label[locale]}
              </a>
            </p>
          </div>
        </article>
      ))}
    </>
  )
}
