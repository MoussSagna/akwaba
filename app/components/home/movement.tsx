import { SectionTitle } from '~/components/section-title'
import { teachers } from '~/content/teachers'
import { useI18n } from '~/i18n/use-i18n'

export function Movement() {
  const { t } = useI18n()
  const stats = [
    { value: '+120', label: t.movement.participants },
    { value: '+400', label: t.movement.audience },
    { value: String(teachers.length), label: t.movement.teachers },
  ]

  return (
    <section
      aria-labelledby="movement-title"
      className="grid items-center gap-x-12 gap-y-7 gutter py-12 xl:grid-cols-[1.3fr_1fr_1.3fr]"
    >
      <SectionTitle id="movement-title" number="01">
        {t.movement.title}
      </SectionTitle>
      <p className="max-w-[34em] text-lg">{t.movement.text}</p>
      <div>
        <dl className="grid max-w-xl grid-cols-3 divide-x divide-input">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse justify-end gap-2 px-3 font-condensed font-bold first:pl-0 sm:px-5"
            >
              <dt className="text-sm leading-tight uppercase">{stat.label}</dt>
              <dd className="text-4xl leading-none sm:text-[2.75rem]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[0.9375rem]">{t.movement.source}</p>
      </div>
    </section>
  )
}
