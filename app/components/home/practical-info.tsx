import { SectionTitle } from '~/components/section-title'
import { photos } from '~/content/photos'
import { site } from '~/content/site'
import { useI18n } from '~/i18n/use-i18n'

export function PracticalInfo() {
  const { locale, t } = useI18n()

  return (
    <section
      id="info"
      aria-labelledby="info-title"
      className="grid items-center gap-x-12 gap-y-7 bg-sand gutter py-12 lg:grid-cols-[1fr_1.5fr] xl:grid-cols-[1fr_1.4fr_1fr]"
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
      <img
        data-reveal
        src={photos['t-shirt'].src}
        alt={photos['t-shirt'].alt[locale]}
        width={photos['t-shirt'].width}
        height={photos['t-shirt'].height}
        loading="lazy"
        className="aspect-3/2 h-auto w-full rounded-lg object-cover object-[50%_20%] lg:col-span-full lg:aspect-3/1 xl:col-span-1 xl:aspect-3/2"
      />
    </section>
  )
}
