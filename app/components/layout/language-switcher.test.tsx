import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'

import { LanguageSwitcher } from './language-switcher'

it('garde la page courante en changeant de langue', () => {
  render(
    <MemoryRouter initialEntries={['/fr/line-up']}>
      <LanguageSwitcher />
    </MemoryRouter>,
  )
  expect(screen.getByRole('link', { name: 'Italiano' })).toHaveAttribute(
    'href',
    '/line-up',
  )
  expect(screen.getByRole('link', { name: 'English' })).toHaveAttribute(
    'href',
    '/en/line-up',
  )
  expect(screen.getByRole('link', { name: 'Français' })).toHaveAttribute(
    'aria-current',
    'true',
  )
})

it("renvoie vers l'accueil depuis une adresse inconnue", () => {
  render(
    <MemoryRouter initialEntries={['/fr/inconnue']}>
      <LanguageSwitcher />
    </MemoryRouter>,
  )
  expect(screen.getByRole('link', { name: 'English' })).toHaveAttribute(
    'href',
    '/en',
  )
})
