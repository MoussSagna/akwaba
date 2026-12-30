import { Link } from 'react-router'

import { Button } from '~/components/ui/button'
import { site } from '~/content/site'
import { morePages } from '~/i18n/paths'
import { useI18n } from '~/i18n/use-i18n'
import { cn } from '~/lib/utils'

import { SocialIcon } from './social-icon'

const social = [
  { network: 'instagram', label: 'Instagram' },
  { network: 'youtube', label: 'YouTube' },
  { network: 'facebook', label: 'Facebook' },
] as const

export function SiteFooter() {
  const { t, to } = useI18n()
  const legal = [
    { label: t.footer.privacy, page: 'privacy' },
    { label: t.footer.cookies, page: 'cookies' },
    { label: t.footer.terms, page: 'terms' },
  ] as const

  const more = morePages.map((page) => ({ label: t.footer[page], page }))

  return (
    <footer>
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="relative flex flex-wrap items-center gap-x-12 gap-y-5 overflow-hidden bg-plum gutter py-10 text-cream xl:pl-52"
      >
        <img
          src="/images/fingerprint-arcs.svg"
          alt=""
          className="turn absolute bottom-0 left-0 hidden w-45 origin-bottom-left -scale-x-100 xl:block"
        />
        <h2
          id="contact-title"
          className="font-condensed text-4xl leading-none font-bold uppercase"
        >
          {t.contact.title}
        </h2>
        <p className="flex-1 basis-64">{t.contact.text}</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href={site.social.instagram}>{t.contact.follow}</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={`mailto:${site.email}`}>{t.contact.write}</a>
          </Button>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-4 gutter py-7">
        <img
          src="/images/logo.webp"
          alt={site.name}
          width={420}
          height={401}
          loading="lazy"
          className="h-auto w-34"
        />
        <ul className="flex gap-3">
          {social.map(({ network, label }) => (
            <li key={network}>
              <a
                href={site.social[network]}
                aria-label={label}
                className="flex size-12 items-center justify-center rounded-full bg-plum text-cream transition-colors hover:bg-flame"
              >
                <SocialIcon network={network} className="size-6" />
              </a>
            </li>
          ))}
        </ul>
        <nav aria-label={t.common.moreNav}>
          {[
            { id: 'more', links: more, className: 'text-lg font-bold' },
            { id: 'legal', links: legal, className: 'text-[0.9375rem]' },
          ].map(({ id, links, className }) => (
            <ul key={id} className={cn('flex flex-wrap gap-x-6', className)}>
              {links.map(({ label, page }) => (
                <li key={page}>
                  <Link
                    to={to(page)}
                    viewTransition
                    className="inline-flex min-h-11 items-center hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </nav>
      </div>
    </footer>
  )
}
