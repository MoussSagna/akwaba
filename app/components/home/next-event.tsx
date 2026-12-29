import { CalendarIcon } from 'lucide-react'

import { SectionTitle } from '~/components/section-title'
import { Button } from '~/components/ui/button'
import { useI18n } from '~/i18n/use-i18n'

export function NextEvent() {
  const { t } = useI18n()

  return (
    <section
      aria-labelledby="next-event-title"
      className="relative overflow-hidden bg-plum gutter py-12 text-cream"
    >
      <img
        src="/images/fingerprint-arcs.svg"
        alt=""
        className="turn absolute right-0 bottom-0 hidden w-58 origin-bottom-right opacity-50 lg:block"
      />
      <div className="relative grid items-center gap-x-12 gap-y-6 xl:grid-cols-[1.3fr_1.3fr_0.8fr]">
        <SectionTitle id="next-event-title" number="04" onDark>
          {t.nextEvent.title}
        </SectionTitle>
        <div data-reveal>
          <h3 className="mb-2 font-condensed text-3xl leading-tight font-bold tracking-wider uppercase">
            {t.nextEvent.edition}
          </h3>
          <p className="mb-3 max-w-[24em] text-lg">{t.nextEvent.text}</p>
          <p className="flex items-center gap-3 font-bold">
            <CalendarIcon className="size-6" aria-hidden="true" />
            {t.nextEvent.date}
          </p>
        </div>
        <Button
          asChild
          size="lg"
          variant="secondary"
          className="justify-self-start"
        >
          <a href="#contact">{t.nextEvent.notify}</a>
        </Button>
      </div>
    </section>
  )
}
