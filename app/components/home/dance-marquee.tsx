import { styles } from '~/content/teachers'
import { useI18n } from '~/i18n/use-i18n'

const names = [
  styles.azonto,
  styles.coupeDecale,
  styles.kuduro,
  styles.amapiano,
  styles.afrofusion,
  styles.mbokalisation,
]

/**
 * Bandeau de danses qui avance avec le défilement, et s'arrête avec lui.
 * Décoratif : ces danses sont listées sur la page Line-up.
 */
export function DanceMarquee() {
  const { locale } = useI18n()

  return (
    <div aria-hidden="true" className="overflow-clip bg-flame py-4 text-cream">
      <div className="marquee flex w-max">
        {[0, 1, 2].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {names.map((name) => (
              <span
                key={name.it}
                className="flex items-center font-condensed text-3xl leading-none font-bold whitespace-nowrap uppercase md:text-4xl"
              >
                {name[locale]}
                <span className="mx-6 size-2.5 rounded-full bg-peach" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
