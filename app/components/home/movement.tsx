import { CountUp } from '~/components/motion/count-up'
import { SectionTitle } from '~/components/section-title'
import { photos } from '~/content/photos'
import { teachers } from '~/content/teachers'
import { useI18n } from '~/i18n/use-i18n'
import { cn } from '~/lib/utils'

const gallery = [
  { photo: photos['big-class'], className: 'col-span-2' },
  { photo: photos.drums, className: '' },
  { photo: photos.joy, className: '' },
]

export function Movement() {
  const { locale, t } = useI18n()
  const stats = [
    { value: 120, prefix: '+', label: t.movement.participants },
    { value: 400, prefix: '+', label: t.movement.audience },
    { value: teachers.length, label: t.movement.teachers },
  ]

  return (
    <section
      aria-labelledby="movement-title"
      className="grid items-center gap-x-12 gap-y-7 gutter py-12 xl:grid-cols-[1.3fr_1fr_1.3fr]"
    >
      <SectionTitle id="movement-title" number="01">
        {t.movement.title}
      </SectionTitle>
      <p data-reveal className="max-w-[34em] text-lg">
        {t.movement.text}
      </p>
      <div data-reveal>
        <dl className="grid max-w-xl grid-cols-3 divide-x divide-input">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse justify-end gap-2 px-3 font-condensed font-bold first:pl-0 sm:px-5"
            >
              <dt className="text-sm leading-tight uppercase">{stat.label}</dt>
              <dd className="text-4xl leading-none sm:text-[2.75rem]">
                <CountUp value={stat.value} prefix={stat.prefix} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[0.9375rem]">{t.movement.source}</p>
      </div>
      <ul
        data-reveal="list"
        className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:col-span-full"
      >
        {gallery.map(({ photo, className }) => (
          <li
            key={photo.src}
            className={cn(
              'group h-56 overflow-hidden rounded-lg md:h-80',
              className,
            )}
          >
            <img
              src={photo.src}
              alt={photo.alt[locale]}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              className="size-full object-cover object-[50%_30%] transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
