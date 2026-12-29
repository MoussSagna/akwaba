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
