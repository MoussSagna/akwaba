import { PlusIcon } from 'lucide-react'
import { Link, type MetaFunction } from 'react-router'

import { Field } from '~/components/form/field'
import { MailForm } from '~/components/form/mail-form'
import { SocialIcon } from '~/components/layout/social-icon'
import { PageHeader } from '~/components/page-header'
import { SectionTitle } from '~/components/section-title'
import { Input, Textarea } from '~/components/ui/input'
import { faqs } from '~/content/faq'
import { site } from '~/content/site'
import { pageMeta } from '~/i18n/page-meta'
import { useI18n } from '~/i18n/use-i18n'
import { formLines } from '~/lib/form-lines'

export const meta: MetaFunction = ({ location }) =>
  pageMeta('contacts', location.pathname)

const social = [
  { network: 'instagram', label: 'Instagram' },
  { network: 'facebook', label: 'Facebook' },
  { network: 'youtube', label: 'YouTube' },
] as const

export default function Contacts() {
  const { locale, t, to } = useI18n()

  return (
    <>
      <PageHeader title={t.contacts.title} text={t.contacts.text} />

      <div className="grid lg:grid-cols-2">
        <section
          aria-labelledby="connect-title"
          className="bg-plum gutter py-12 text-cream"
        >
          <SectionTitle id="connect-title">{t.contacts.connect}</SectionTitle>
          <p className="mt-5 max-w-[30em] text-lg">{t.contacts.connectText}</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-flex min-h-11 items-center font-condensed text-2xl font-bold underline decoration-flame-bright underline-offset-6 sm:text-3xl"
          >
            {site.email}
          </a>
          <ul data-reveal="list" className="mt-6">
            {social.map(({ network, label }) => (
              <li key={network} className="border-t border-plum-line">
                <a
                  href={site.social[network]}
                  className="flex min-h-16 items-center gap-4 font-condensed text-2xl font-bold hover:text-peach"
                >
                  <SocialIcon network={network} className="size-6" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="write-title" className="bg-sand gutter py-12">
          <SectionTitle id="write-title" className="mb-6">
            {t.contacts.write}
          </SectionTitle>
          <MailForm
            subject={t.contacts.subject}
            submitLabel={t.contacts.send}
            buildBody={(data) =>
              formLines(data, [
                ['message', ''],
                ['name', t.form.name],
                ['email', t.form.email],
              ])
            }
          >
            <Field label={t.form.name}>
              <Input name="name" autoComplete="name" required maxLength={100} />
            </Field>
            <Field label={t.form.email}>
              <Input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={150}
              />
            </Field>
            <Field label={t.form.message}>
              <Textarea name="message" required rows={6} maxLength={1200} />
            </Field>
          </MailForm>
        </section>
      </div>

      <section
        id="faq"
        aria-labelledby="faq-title"
        className="grid gap-x-14 gap-y-7 gutter py-12 lg:grid-cols-[1fr_2fr]"
      >
        <SectionTitle id="faq-title">{t.contacts.faq}</SectionTitle>
        <div>
          {faqs.map((faq) => (
            <details key={faq.id} className="group border-t-2 border-plum">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 font-condensed text-2xl leading-tight font-bold [&::-webkit-details-marker]:hidden">
                {faq.question[locale]}
                <PlusIcon
                  aria-hidden="true"
                  className="size-6 shrink-0 text-flame transition-transform group-open:rotate-45"
                />
              </summary>
              <div className="max-w-[40em] space-y-3 pb-6">
                <p>{faq.answer[locale]}</p>
                {faq.link && (
                  <Link
                    to={
                      to(faq.link.page) +
                      (faq.link.section ? `#${faq.link.section}` : '')
                    }
                    viewTransition
                    className="inline-flex min-h-11 items-center font-bold underline"
                  >
                    {faq.link.label[locale]}
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
