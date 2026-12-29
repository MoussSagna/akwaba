import { Link } from 'react-router'

import { Button } from '~/components/ui/button'
import { useI18n } from '~/i18n/use-i18n'

export default function NotFound() {
  const { t, to } = useI18n()
  return (
    <section className="flex flex-col items-start gap-8 gutter py-20">
      <title>{`${t.notFound.title}, Akwaba Festival`}</title>
      <h1 className="title-display">{t.notFound.title}</h1>
      <Button asChild size="lg">
        <Link to={to('home')}>{t.notFound.back}</Link>
      </Button>
    </section>
  )
}
