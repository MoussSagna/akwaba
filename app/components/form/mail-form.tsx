import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router'

import { Button } from '~/components/ui/button'
import { site } from '~/content/site'
import { useI18n } from '~/i18n/use-i18n'
import { mailtoHref, openEmail } from '~/lib/mailto'

/**
 * Formulaire sans serveur : il prépare un email au festival, que le visiteur
 * envoie depuis sa propre messagerie. Rien n'est enregistré par le site.
 */
export function MailForm({
  subject,
  submitLabel,
  buildBody,
  children,
}: {
  subject: string
  submitLabel: string
  buildBody: (data: FormData) => string
  children: ReactNode
}) {
  const { t, to } = useI18n()
  const [prepared, setPrepared] = useState<string>()
  const [copied, setCopied] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const body = buildBody(new FormData(event.currentTarget))
    setPrepared(body)
    setCopied(false)
    openEmail(mailtoHref(site.email, subject, body))
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      // Copie refusée par le navigateur : l'adresse reste affichée.
      setCopied(false)
    }
  }

  return (
    <form
      onSubmit={submit}
      // Sans JavaScript, le navigateur prépare lui-même l'email.
      action={`mailto:${site.email}`}
      method="post"
      encType="text/plain"
      className="space-y-6"
    >
      {children}
      <p className="text-[0.9375rem]">
        {t.form.howItWorks}{' '}
        <Link to={to('privacy')} className="font-bold underline">
          {t.form.privacy}
        </Link>
      </p>
      <Button type="submit" size="lg">
        {submitLabel}
      </Button>
      <div role="status">
        {prepared !== undefined && (
          <div className="space-y-3 rounded-lg border-2 border-flame p-4">
            <p>
              {t.form.prepared}{' '}
              <a
                href={`mailto:${site.email}`}
                className="font-bold break-words underline"
              >
                {site.email}
              </a>
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => void copy(prepared)}
            >
              {copied ? t.form.copied : t.form.copy}
            </Button>
          </div>
        )}
      </div>
    </form>
  )
}
