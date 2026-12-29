import { SectionTitle } from '~/components/section-title'
import { useI18n } from '~/i18n/use-i18n'

export function Community() {
  const { t } = useI18n()

  return (
    <section
      aria-labelledby="community-title"
      className="grid items-center gap-x-12 gap-y-7 gutter py-12 xl:grid-cols-[1.5fr_1fr_1fr]"
    >
      <SectionTitle id="community-title" number="06">
        {t.community.title}
      </SectionTitle>
      <p data-reveal className="max-w-[34em] text-lg">
        {t.community.text}
      </p>
      <div data-reveal className="flex items-center gap-7 xl:justify-center">
        <img
          src="/images/africa-fingerprint.svg"
          alt=""
          width={688}
          height={776}
          loading="lazy"
          className="turn h-auto w-30"
        />
        <ul className="border-l border-input pl-7 font-condensed font-semibold tracking-widest uppercase">
          {t.community.places.map((place) => (
            <li key={place}>{place}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
