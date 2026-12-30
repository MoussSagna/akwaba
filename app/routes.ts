import { layout, route, type RouteConfig } from '@react-router/dev/routes'

import { locales } from './i18n/config'
import { pages, pathFor, type Page } from './i18n/paths'

const files: Record<Page, string> = {
  home: 'routes/home.tsx',
  identity: 'routes/identity.tsx',
  editions: 'routes/editions.tsx',
  lineUp: 'routes/line-up.tsx',
  contacts: 'routes/contacts.tsx',
  partners: 'routes/partners.tsx',
  press: 'routes/press.tsx',
  feedback: 'routes/feedback.tsx',
  privacy: 'routes/privacy.tsx',
  cookies: 'routes/cookies.tsx',
  terms: 'routes/terms.tsx',
}

export default [
  layout('routes/site-layout.tsx', [
    ...locales.flatMap((locale) =>
      pages.map((page) =>
        route(pathFor(page, locale), files[page], { id: `${page}-${locale}` }),
      ),
    ),
    route('*', 'routes/not-found.tsx'),
  ]),
] satisfies RouteConfig
