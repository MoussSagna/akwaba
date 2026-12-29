import { SectionTitle } from '~/components/section-title'
import { site } from '~/content/site'
import { useI18n } from '~/i18n/use-i18n'

export function PracticalInfo() {
  const { t } = useI18n()

  return (
    <section
      id="info"
      aria-labelledby="info-title"
      className="grid gap-x-12 gap-y-7 bg-sand gutter py-12 lg:grid-cols-[1fr_2fr]"
    >
      <SectionTitle id="info-title" number="07">
        {t.info.title}
      </SectionTitle>
      <dl
        data-reveal="list"
        className="grid gap-6 sm:grid-cols-2 [&_dt]:font-condensed [&_dt]:text-lg [&_dt]:font-bold [&_dt]:uppercase"
      >
        <div>
          <dt>{t.info.levelLabel}</dt>
          <dd>{t.info.level}</dd>
        </div>
        <div>
          <dt>{t.info.outfitLabel}</dt>
          <dd>{t.info.outfit}</dd>
        </div>
        <div>
          <dt>{t.info.placeLabel}</dt>
          <dd>{site.venue}</dd>
        </div>
        <div>
          <dt>{t.info.questionsLabel}</dt>
          <dd>
            <a href={`mailto:${site.email}`} className="underline">
              {site.email}
            </a>
          </dd>
        </div>
      </dl>
    </section>
  )
}
