import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'

import { site } from '~/content/site'

import { SiteFooter } from './site-footer'

it.each([
  ['Instagram', site.social.instagram],
  ['YouTube', site.social.youtube],
  ['Facebook', site.social.facebook],
])('relie le logo %s au bon compte', (name, href) => {
  render(
    <MemoryRouter initialEntries={['/fr']}>
      <SiteFooter />
    </MemoryRouter>,
  )
  expect(screen.getByRole('link', { name })).toHaveAttribute('href', href)
})

it.each([
  ['/', 'Privacy', '/privacy-policy'],
  ['/fr', 'Confidentialité', '/fr/confidentialite'],
  ['/en/line-up', 'Privacy', '/en/privacy-policy'],
  ['/', 'Cookie', '/cookie-policy'],
  ['/fr', 'Cookies', '/fr/cookies'],
  ['/', 'Termini', '/termini-e-condizioni'],
  ['/fr', 'Conditions', '/fr/conditions'],
  ['/', 'Contatti', '/contatti'],
  ['/fr', 'Partenaires', '/fr/partenaires'],
  ['/en', 'Press', '/en/press'],
  ['/fr', 'Votre avis', '/fr/avis'],
])('relie depuis %s « %s » à la page du site', (path, name, href) => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <SiteFooter />
    </MemoryRouter>,
  )
  expect(screen.getByRole('link', { name })).toHaveAttribute('href', href)
})
