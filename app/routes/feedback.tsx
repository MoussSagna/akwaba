import type { MetaFunction } from 'react-router'

import { Choice, Field, FieldGroup } from '~/components/form/field'
import { MailForm } from '~/components/form/mail-form'
import { StarRating } from '~/components/form/star-rating'
import { PageHeader } from '~/components/page-header'
import { SectionTitle } from '~/components/section-title'
import { Input, NativeSelect, Textarea } from '~/components/ui/input'
import { comeBack, discovery, liked } from '~/content/feedback'
import { photos } from '~/content/photos'
import { pageMeta } from '~/i18n/page-meta'
import { useI18n } from '~/i18n/use-i18n'
import { formLines } from '~/lib/form-lines'

export const meta: MetaFunction = ({ location }) =>
  pageMeta('feedback', location.pathname)

export default function Feedback() {
  const { locale, t } = useI18n()
  const photo = photos.cheering

  return (
    <>
      <PageHeader title={t.feedback.title} text={t.feedback.text} />

      <section
        aria-labelledby="feedback-title"
        className="grid items-start gap-x-14 gap-y-8 bg-sand gutter py-12 lg:grid-cols-[3fr_2fr]"
      >
        <div>
          <SectionTitle id="feedback-title" className="mb-7">
            {t.feedback.formTitle}
          </SectionTitle>
          <MailForm
            subject={t.feedback.subject}
            submitLabel={t.feedback.send}
            buildBody={(data) =>
              formLines(data, [
                ['rating', t.feedback.rating, '/5'],
                ['liked', t.feedback.liked],
                ['discovery', t.feedback.discovery],
                ['comeBack', t.feedback.comeBack],
                ['improve', t.feedback.improve],
                ['comments', t.feedback.comments],
                ['name', t.form.name],
                ['email', t.form.email],
              ])
            }
          >
            <FieldGroup label={t.feedback.rating}>
              <StarRating name="rating" />
            </FieldGroup>
            <FieldGroup label={t.feedback.liked} hint={t.feedback.likedHint}>
              <div className="grid gap-2 sm:grid-cols-2">
                {liked.map((option) => (
                  <Choice
                    key={option.it}
                    type="checkbox"
                    name="liked"
                    value={option[locale]}
                  />
                ))}
              </div>
            </FieldGroup>
            <Field label={t.feedback.discovery}>
              <NativeSelect name="discovery" defaultValue="">
                <option value="">{t.feedback.choose}</option>
                {discovery.map((option) => (
                  <option key={option.it}>{option[locale]}</option>
                ))}
              </NativeSelect>
            </Field>
            <FieldGroup label={t.feedback.comeBack}>
              <div className="grid gap-2 sm:grid-cols-2">
                {comeBack.map((option) => (
                  <Choice
                    key={option.it}
                    type="radio"
                    name="comeBack"
                    value={option[locale]}
                  />
                ))}
              </div>
            </FieldGroup>
            <Field label={t.feedback.improve}>
              <Textarea name="improve" rows={4} maxLength={600} />
            </Field>
            <Field label={t.feedback.comments} hint={t.feedback.commentsHint}>
              <Textarea name="comments" rows={4} maxLength={600} />
            </Field>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label={t.form.name} hint={t.form.optional}>
                <Input name="name" autoComplete="name" maxLength={100} />
              </Field>
              <Field label={t.form.email} hint={t.form.optional}>
                <Input
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={150}
                />
              </Field>
            </div>
          </MailForm>
        </div>
        <img
          data-reveal
          src={photo.src}
          alt={photo.alt[locale]}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          className="h-auto w-full rounded-lg object-cover max-lg:order-first max-lg:aspect-3/2 lg:sticky lg:top-24"
        />
      </section>
    </>
  )
}
