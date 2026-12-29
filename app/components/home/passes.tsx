import { SectionTitle } from '~/components/section-title'
import { passes, singlePrices } from '~/content/passes'
import { photos } from '~/content/photos'
import { useI18n } from '~/i18n/use-i18n'
import { formatPrice, formatPriceChoice } from '~/lib/format'

/** Une photo d'ambiance par pass, dans l'ordre de `passes`. */
const images = [photos.gym, photos['yellow-hat'], photos.crew]

export function Passes() {
  const { locale, t } = useI18n()

  return (
    <section
      id="pass"
      aria-labelledby="pass-title"
      className="bg-sand gutter py-12"
    >
      <div className="mb-7 grid items-center gap-x-12 gap-y-4 lg:grid-cols-[1fr_2fr]">
        <SectionTitle id="pass-title" number="05">
          {t.passes.title}
        </SectionTitle>
        <p data-reveal className="max-w-[34em] text-lg">
          {t.passes.text}
        </p>
      </div>
      <ul data-reveal="list" className="grid gap-4 md:grid-cols-3">
        {passes.map((pass, index) => (
          <li
            key={pass.id}
            className="group flex flex-col gap-1.5 overflow-hidden rounded-lg bg-card p-6 first:bg-plum first:text-cream"
          >
            <div className="-mx-6 -mt-6 mb-4 h-48 overflow-hidden">
              <img
                src={images[index]?.src}
                alt=""
                loading="lazy"
                className="size-full object-cover object-[50%_35%] transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
              />
            </div>
            <h3 className="font-condensed text-2xl font-bold uppercase">
              {pass.name[locale]}
            </h3>
            <p className="text-[3.25rem] leading-none font-black tracking-tight">
              {formatPrice(pass.price, locale)}
            </p>
            <p className="font-bold">{pass.days[locale]}</p>
            <p>{pass.details[locale]}</p>
          </li>
        ))}
      </ul>
      <dl data-reveal className="mt-6 grid gap-x-10 md:grid-cols-3">
        {singlePrices.map((item) => (
          <div
            key={item.id}
            className="flex justify-between gap-4 border-t border-input py-3.5"
          >
            <dt>{item.name[locale]}</dt>
            <dd className="text-right font-bold">
              {formatPriceChoice(item.prices, locale)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
