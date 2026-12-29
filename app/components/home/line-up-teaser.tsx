import { ArrowRightIcon } from 'lucide-react'
import { Link } from 'react-router'

import { SectionTitle } from '~/components/section-title'
import { Button } from '~/components/ui/button'
import { useI18n } from '~/i18n/use-i18n'

export function LineUpTeaser() {
  const { t, to } = useI18n()

  return (
    <section
      aria-labelledby="teaser-title"
      className="grid bg-linear-to-r from-cream from-30% to-mist lg:grid-cols-[1fr_1.9fr]"
    >
      <div className="gutter py-10 lg:pr-5">
        <SectionTitle id="teaser-title" number="03">
          {t.lineUp.title}
        </SectionTitle>
        <p data-reveal className="mt-3.5 mb-5 max-w-[24em] text-lg">
          {t.teaser.text}
        </p>
        <Button asChild size="lg" variant="outline">
          <Link to={to('lineUp')} viewTransition>
            {t.teaser.link}
            <ArrowRightIcon
              aria-hidden="true"
              className="transition-transform group-hover/button:translate-x-1"
            />
          </Link>
        </Button>
      </div>
      <div className="relative min-h-70">
        <img
          src="/images/line-up.jpg"
          alt={t.teaser.imageAlt}
          loading="lazy"
          className="parallax absolute inset-0 size-full object-cover object-[50%_42%] lg:mask-l-from-78%"
        />
      </div>
    </section>
  )
}
