import { SectionTitle } from '~/components/section-title'
import { useI18n } from '~/i18n/use-i18n'

const pillars = ['learn', 'move', 'connect', 'perform'] as const

export function Experience() {
  const { t } = useI18n()

  return (
    <section
      aria-labelledby="experience-title"
      className="bg-plum gutter py-12 text-cream"
    >
      <div className="mb-7 grid items-center gap-x-12 gap-y-4 lg:grid-cols-[1fr_2fr]">
        <SectionTitle id="experience-title" number="02" onDark>
          {t.experience.title}
        </SectionTitle>
        <p data-reveal className="max-w-[34em] text-lg">
          {t.experience.text}
        </p>
      </div>
      <ul
        data-reveal="list"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {pillars.map((pillar) => (
          <li
            key={pillar}
            className="group relative flex aspect-[1/1.08] items-end overflow-hidden rounded-lg"
          >
            <img
              src={`/images/${pillar}.jpg`}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-108"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-plum via-plum/70 to-transparent"
            />
            <div className="relative p-5">
              <h3
                lang="en"
                className="font-condensed text-4xl leading-none font-bold uppercase"
              >
                {pillar}
              </h3>
              <p className="mt-2 text-base leading-snug">
                {t.experience[pillar]}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
